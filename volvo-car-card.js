function t(t,e,i,s){var n,o=arguments.length,a=o<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(t,e,i,s);else for(var r=t.length-1;r>=0;r--)(n=t[r])&&(a=(o<3?n(a):o>3?n(e,i,a):n(e,i))||a);return o>3&&a&&Object.defineProperty(e,i,a),a}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),n=new WeakMap;let o=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=n.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(e,t))}return t}toString(){return this.cssText}};const a=t=>new o("string"==typeof t?t:t+"",void 0,s),r=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(i,t,s)},l=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return a(e)})(t):t,{is:c,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:p,getOwnPropertySymbols:u,getPrototypeOf:g}=Object,m=globalThis,f=m.trustedTypes,v=f?f.emptyScript:"",b=m.reactiveElementPolyfillSupport,y=(t,e)=>t,x={toAttribute(t,e){switch(e){case Boolean:t=t?v:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},w=(t,e)=>!c(t,e),k={attribute:!0,type:String,converter:x,reflect:!1,useDefault:!1,hasChanged:w};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let _=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=k){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&d(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);n?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??k}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=g(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,e=[...p(t),...u(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(l(t))}else void 0!==t&&e.push(l(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),n=e.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:x).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:x;this._$Em=s;const o=n.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const o=this.constructor;if(!1===s&&(n=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??w)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[y("elementProperties")]=new Map,_[y("finalized")]=new Map,b?.({ReactiveElement:_}),(m.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const S=globalThis,C=t=>t,A=S.trustedTypes,q=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,I="$lit$",U=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+U,M=`<${E}>`,B=document,H=()=>B.createComment(""),z=t=>null===t||"object"!=typeof t&&"function"!=typeof t,V=Array.isArray,P="[ \t\n\f\r]",K=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,T=/-->/g,O=/>/g,R=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),L=/'/g,N=/"/g,Q=/^(?:script|style|textarea|title)$/i,W=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),F=W(1),D=W(2),j=Symbol.for("lit-noChange"),Z=Symbol.for("lit-nothing"),G=new WeakMap,J=B.createTreeWalker(B,129);function Y(t,e){if(!V(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==q?q.createHTML(e):e}const X=(t,e)=>{const i=t.length-1,s=[];let n,o=2===e?"<svg>":3===e?"<math>":"",a=K;for(let e=0;e<i;e++){const i=t[e];let r,l,c=-1,d=0;for(;d<i.length&&(a.lastIndex=d,l=a.exec(i),null!==l);)d=a.lastIndex,a===K?"!--"===l[1]?a=T:void 0!==l[1]?a=O:void 0!==l[2]?(Q.test(l[2])&&(n=RegExp("</"+l[2],"g")),a=R):void 0!==l[3]&&(a=R):a===R?">"===l[0]?(a=n??K,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,r=l[1],a=void 0===l[3]?R:'"'===l[3]?N:L):a===N||a===L?a=R:a===T||a===O?a=K:(a=R,n=void 0);const h=a===R&&t[e+1].startsWith("/>")?" ":"";o+=a===K?i+M:c>=0?(s.push(r),i.slice(0,c)+I+i.slice(c)+U+h):i+U+(-2===c?e:h)}return[Y(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class ${constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,o=0;const a=t.length-1,r=this.parts,[l,c]=X(t,e);if(this.el=$.createElement(l,i),J.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=J.nextNode())&&r.length<a;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(I)){const e=c[o++],i=s.getAttribute(t).split(U),a=/([.?@])?(.*)/.exec(e);r.push({type:1,index:n,name:a[2],strings:i,ctor:"."===a[1]?nt:"?"===a[1]?ot:"@"===a[1]?at:st}),s.removeAttribute(t)}else t.startsWith(U)&&(r.push({type:6,index:n}),s.removeAttribute(t));if(Q.test(s.tagName)){const t=s.textContent.split(U),e=t.length-1;if(e>0){s.textContent=A?A.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],H()),J.nextNode(),r.push({type:2,index:++n});s.append(t[e],H())}}}else if(8===s.nodeType)if(s.data===E)r.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(U,t+1));)r.push({type:7,index:n}),t+=U.length-1}n++}}static createElement(t,e){const i=B.createElement("template");return i.innerHTML=t,i}}function tt(t,e,i=t,s){if(e===j)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const o=z(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=tt(t,n._$AS(t,e.values),n,s)),e}class et{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??B).importNode(e,!0);J.currentNode=s;let n=J.nextNode(),o=0,a=0,r=i[0];for(;void 0!==r;){if(o===r.index){let e;2===r.type?e=new it(n,n.nextSibling,this,t):1===r.type?e=new r.ctor(n,r.name,r.strings,this,t):6===r.type&&(e=new rt(n,this,t)),this._$AV.push(e),r=i[++a]}o!==r?.index&&(n=J.nextNode(),o++)}return J.currentNode=B,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class it{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=Z,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=tt(this,t,e),z(t)?t===Z||null==t||""===t?(this._$AH!==Z&&this._$AR(),this._$AH=Z):t!==this._$AH&&t!==j&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>V(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Z&&z(this._$AH)?this._$AA.nextSibling.data=t:this.T(B.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=$.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new et(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=G.get(t.strings);return void 0===e&&G.set(t.strings,e=new $(t)),e}k(t){V(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new it(this.O(H()),this.O(H()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=C(t).nextSibling;C(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class st{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=Z,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=Z}_$AI(t,e=this,i,s){const n=this.strings;let o=!1;if(void 0===n)t=tt(this,t,e,0),o=!z(t)||t!==this._$AH&&t!==j,o&&(this._$AH=t);else{const s=t;let a,r;for(t=n[0],a=0;a<n.length-1;a++)r=tt(this,s[i+a],e,a),r===j&&(r=this._$AH[a]),o||=!z(r)||r!==this._$AH[a],r===Z?t=Z:t!==Z&&(t+=(r??"")+n[a+1]),this._$AH[a]=r}o&&!s&&this.j(t)}j(t){t===Z?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class nt extends st{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Z?void 0:t}}class ot extends st{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Z)}}class at extends st{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=tt(this,t,e,0)??Z)===j)return;const i=this._$AH,s=t===Z&&i!==Z||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==Z&&(i===Z||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){tt(this,t)}}const lt=S.litHtmlPolyfillSupport;lt?.($,it),(S.litHtmlVersions??=[]).push("3.3.3");const ct=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let dt=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new it(e.insertBefore(H(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}};dt._$litElement$=!0,dt.finalized=!0,ct.litElementHydrateSupport?.({LitElement:dt});const ht=ct.litElementPolyfillSupport;ht?.({LitElement:dt}),(ct.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const pt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ut={attribute:!0,type:String,converter:x,reflect:!1,hasChanged:w},gt=(t=ut,e,i)=>{const{kind:s,metadata:n}=i;let o=globalThis.litPropertyMetadata.get(n);if(void 0===o&&globalThis.litPropertyMetadata.set(n,o=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),o.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const n=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,n,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const n=this[s];e.call(this,i),this.requestUpdate(s,n,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function mt(t){return(e,i)=>"object"==typeof i?gt(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ft(t){return mt({...t,state:!0,attribute:!1})}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const vt=2;class bt{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class yt extends bt{constructor(t){if(super(t),this.it=Z,t.type!==vt)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Z||null==t)return this._t=void 0,this.it=t;if(t===j)return t;if("string"!=typeof t)throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}}yt.directiveName="unsafeHTML",yt.resultType=1;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
class xt extends yt{}xt.directiveName="unsafeSVG",xt.resultType=2;const wt=(t=>(...e)=>({_$litDirective$:t,values:e}))(xt);function kt(t,e){if(e)return t.states[e]?.state}function _t(t,e,i){if(e)return t.states[e]?.attributes?.[i]}function St(t,e,i){if(e){if(void 0!==t.states[e])return _t(t,e,i)||void 0;if(!/^[a-z_]+\.[a-z0-9_]+$/.test(e))return e}}function Ct(t,e){const i=kt(t,e);if(void 0===i)return;const s=parseFloat(i);return Number.isNaN(s)?void 0:s}function At(t){return Math.round(t??0)}function qt(t,e){const i=(kt(t,e.charging_connection_status)||"").toLowerCase();return i.includes("connect")&&!i.includes("disconnect")}const It=/not|discharg|paused|schedul|good_to_go|en_route|won.?t|will|cannot|error|fault/;function Ut(t,e){const i=(kt(t,e.charging_status)||"").toLowerCase();return i.includes("charg")&&!It.test(i)}function Et(t,e){const i=_t(t,e,"unit_of_measurement");return i||("mi"===t.config?.unit_system?.length?"mi":"km")}function Mt(t,e){const i=kt(t,e.location);return!i||"unavailable"===i||"unknown"===i||"home"===i}const Bt={outline:["M17.5 7.5V10h1V7.5C18.5 3.9102 15.5899 1 12 1 8.4102 1 5.5 3.9101 5.5 7.5V10h1V7.5C6.5 4.4624 8.9624 2 12 2s5.5 2.4624 5.5 5.5","M3 12c0-.5523.4477-1 1-1h16c.5523 0 1 .4477 1 1v8c0 1.6569-1.3431 3-3 3H6c-1.6569 0-3-1.3431-3-3zm1 8v-8h16v8c0 1.1046-.8954 2-2 2H6c-1.1046 0-2-.8954-2-2"],filled:["M3 12c0-.5523.4477-1 1-1h16c.5523 0 1 .4477 1 1v8c0 1.6569-1.3431 3-3 3H6c-1.6569 0-3-1.3431-3-3z","M17 10V7.5c0-2.7614-2.2386-5-5-5s-5 2.2386-5 5V10H5.5V7.5C5.5 3.9102 8.4101 1 12 1s6.5 2.9101 6.5 6.5V10z"]},Ht={outline:["M9.626 1.783c2.2366-2.2366 6.1195-1.8609 8.2328.2525 2.0312 2.0311 2.4572 5.6968.5018 7.9644h-1.3952l.4389-.4388c1.7803-1.7803 1.5393-5.0266-.2526-6.8185S12.1135.7097 10.3332 2.49l-2.374 2.374-.707-.7071z","M3 12c0-.5523.4477-1 1-1h16c.5523 0 1 .4477 1 1v8c0 1.6569-1.3431 3-3 3H6c-1.6569 0-3-1.3431-3-3zm1 8v-8h16v8c0 1.1046-.8954 2-2 2H6c-1.1046 0-2-.8954-2-2"],filled:["M9.4493 1.6064c2.3505-2.3506 6.3926-1.9412 8.5863.2525 2.0608 2.0608 2.5469 5.7528.6495 8.1413h-2.0733l.6157-.6157c1.6662-1.6663 1.4589-4.7534-.2526-6.465s-4.7987-1.9188-6.465-.2525l-2.374 2.374-1.0606-1.0607z","M3 12c0-.5523.4477-1 1-1h16c.5523 0 1 .4477 1 1v8c0 1.6569-1.3431 3-3 3H6c-1.6569 0-3-1.3431-3-3z"]},zt={outline:["M13.6544 3.9738c-.7219.8228-1.3652 2.3777-1.5791 5.3026-.033.4507-.2684.8663-.6152 1.105-.3703.2548-.8883.3083-1.3241-.0504C9.1493 9.5188 8.7368 7.9102 9 4.9825c-.0032-.416-.0954-.7108-.2246-.917-.1294-.2068-.3142-.354-.552-.4475-.4942-.1942-1.2294-.1546-2.0406.164C4.5557 4.4214 3 6.0247 3 8.0043c0 .8148.1782 1.6473.9733 2.3451.8222.7218 2.3762 1.3651 5.2992 1.5793.4507.0331.8662.2685 1.1048.6153.2548.3702.3084.8882-.0502 1.3239-.8122.987-2.4208 1.3997-5.3488 1.1365-.416.0031-.7108.0953-.917.2244-.2068.1295-.354.3143-.4475.5521-.1942.4942-.1546 1.2294.164 2.0406.6393 1.6271 2.2426 3.1828 4.2222 3.1828.815 0 1.6477-.1783 2.3456-.9738.7219-.8228 1.3652-2.3778 1.5791-5.3026.033-.4508.2684-.8663.6152-1.105.3703-.2548.8883-.3083 1.3241.0504.9867.8122 1.3992 2.4208 1.1361 5.3484.0031.416.0953.7109.2245.9171.1294.2068.3142.3541.552.4475.4942.1942 1.2294.1546 2.0406-.1641C19.4443 19.5829 21 17.9796 21 16c0-.8148-.1782-1.6473-.9733-2.3452-.8222-.7217-2.3762-1.365-5.2992-1.5792-.4507-.0331-.8662-.2685-1.1048-.6153-.2548-.3702-.3084-.8882.0502-1.3239.8122-.987 2.4208-1.3997 5.3488-1.1365.4159-.003.7108-.0953.917-.2245.2068-.1294.3541-.3142.4475-.552.1942-.4942.1546-1.2294-.1641-2.0406C19.5829 4.5557 17.9796 3 16 3c-.815 0-1.6476.1783-2.3456.9738m-.7517-.6595C13.8595 2.2238 15.0214 2 16 2c2.5204 0 4.4171 1.9443 5.1529 3.8172.3688.9388.4855 1.9536.164 2.7719-.1644.4184-.4429.7806-.8474 1.0339C20.068 9.8744 19.5726 10 19 10h-.0227l-.0226-.002c-2.9236-.2658-4.0464.2108-4.5096.7738-.0292.0354-.0273.0517-.0273.0528-.0001.0064.0021.0303.0286.0688.0582.0846.1909.1729.3542.1848 3.0091.2206 4.8231.8923 5.8858 1.8251C21.7763 13.86 22 15.0216 22 16c0 2.5204-1.9443 4.4171-3.8172 5.1529-.9388.3688-1.9536.4855-2.7719.164-.4184-.1644-.7806-.4429-1.0339-.8474C14.1256 20.068 14 19.5726 14 19v-.0227l.0021-.0226c.2657-2.9233-.2108-4.0461-.7737-4.5095-.0341-.0281-.0505-.0274-.0526-.0273h-.0001c-.0065 0-.0303.0022-.0689.0287-.0845.0582-.1728.1908-.1847.3541-.2203 3.0109-.8919 4.8259-1.8248 5.8892-.9568 1.0905-2.1187 1.3143-3.0973 1.3143-2.5204 0-4.4171-1.9443-5.1529-3.8172-.3688-.9388-.4855-1.9537-.164-2.7719.1644-.4185.4429-.7806.8474-1.0339.4015-.2514.8969-.377 1.4695-.377h.0227l.0226.002c2.9237.2658 4.0464-.2108 4.5096-.7738.0281-.0341.0274-.0505.0274-.0526v-.0002c0-.0064-.0022-.0303-.0287-.0688-.0582-.0846-.1909-.1729-.3542-.1849-3.009-.2205-4.823-.8922-5.8858-1.825C2.2237 10.1442 2 8.9825 2 8.0042 2 5.4837 3.9443 3.587 5.8172 2.8513c.9388-.3688 1.9536-.4855 2.7719-.164.4184.1643.7806.4429 1.0339.8474.2514.4015.377.8969.377 1.4695v.0227l-.002.0225c-.2658 2.9234.2107 4.0462.7736 4.5096.0341.028.0505.0274.0526.0273h.0001c.0065 0 .0303-.0022.0689-.0287.0845-.0582.1728-.1908.1847-.3542.2203-3.0108.8919-4.8258 1.8248-5.889"],filled:["M12.9027 3.3143C13.8595 2.2238 15.0214 2 16 2c2.5204 0 4.4171 1.9443 5.1529 3.8172.3688.9388.4855 1.9536.164 2.7719-.1644.4184-.4429.7806-.8474 1.0339C20.068 9.8744 19.5726 10 19 10h-.0227l-.0226-.002c-2.9236-.2658-4.0464.2108-4.5096.7738-.0292.0354-.0273.0528-.0273.0528-.0001.0064.0021.0303.0286.0688.0582.0846.1909.1729.3542.1848 3.0091.2206 4.8231.8923 5.8858 1.8251C21.7763 13.86 22 15.0216 22 16c0 2.5204-1.9443 4.4171-3.8172 5.1529-.9388.3688-1.9536.4855-2.7719.164-.4184-.1644-.7806-.4429-1.0339-.8474C14.1256 20.068 14 19.5726 14 19v-.0227l.0021-.0226c.2657-2.9233-.2108-4.0461-.7737-4.5095-.0341-.0281-.0505-.0274-.0526-.0273-.0064 0-.0304.0022-.069.0287-.0845.0582-.1728.1908-.1847.3541-.2203 3.0109-.8919 4.8259-1.8248 5.8892-.9568 1.0905-2.1187 1.3143-3.0973 1.3143-2.5204 0-4.4171-1.9443-5.1529-3.8172-.3688-.9388-.4855-1.9537-.164-2.7719.1644-.4185.4429-.7806.8474-1.0339.4015-.2514.8969-.377 1.4695-.377h.0227l.0226.002c2.9237.2658 4.0464-.2108 4.5096-.7738.0281-.0341.0274-.0505.0274-.0526 0-.0064-.0022-.0305-.0287-.069-.0582-.0846-.1909-.1729-.3542-.1849-3.009-.2205-4.823-.8922-5.8858-1.825C2.2237 10.1442 2 8.9825 2 8.0042 2 5.4837 3.9443 3.587 5.8172 2.8513c.9388-.3688 1.9536-.4855 2.7719-.164.4184.1643.7806.4429 1.0339.8474.2514.4015.377.8969.377 1.4695v.0227l-.002.0225c-.2658 2.9234.2107 4.0462.7736 4.5096.0341.028.0505.0274.0526.0273.0064 0 .0304-.0022.069-.0287.0845-.0582.1728-.1908.1847-.3542.2203-3.0108.8919-4.8258 1.8248-5.889"]},Vt={outline:["M13.853 1.0645a1 1 0 0 1 .6318 1.1094l-1.2929 7.3262H17.5a1.0001 1.0001 0 0 1 .8542 1.52l-7 11.5a1 1 0 0 1-1.839-.6938l1.2929-7.3262H6.5a1 1 0 0 1-.8542-1.5199l7-11.5a1 1 0 0 1 1.2072-.4157M12 13.5l-1.5 8.5 7-11.5H12l1.5-8.5-7 11.5z"],filled:["M13.853 1.0645a1 1 0 0 1 .6318 1.1094l-1.2929 7.3262H17.5a1.0001 1.0001 0 0 1 .8542 1.52l-7 11.5a1 1 0 0 1-1.839-.6938l1.2929-7.3262H6.5a1 1 0 0 1-.8542-1.5199l7-11.5a1 1 0 0 1 1.2072-.4157"]},Pt={unlocked:"Unlocked",locked:"Locked",scheduled:"Scheduled",charging:"Charging",lock:"Lock",unlock:"Unlock",climate:"Climate",electric:"electric",fuel:"fuel",fuel_level:"Fuel",time_left:"left",start_car:"Start car",stop_car:"Stop car",more:"More",flash:"Flash",honk:"Honk",honk_flash:"Honk & flash",confirm:"Tap again to confirm",charge:"Charge",charge_done_at:"Done at",charge_plugged_in:"Plugged in",charge_not_plugged_in:"Unplugged",climate_running:"Running",climate_not_running:"Not running",purifying:"Purifying",climate_starting:"Starting…",climate_stopping:"Stopping…",climate_failed:"Didn't start",climate_failed_warning:"Climate didn't start",ready_to_use:"Ready to use",in_use:"In use",power:"Power",charging_done:"Charging done",cooling_to:"Cooling to",heating_to:"Heating to",initializing:"Initializing",exterior:"Exterior",location:"Location",limit:"limit",doors_closed:"Doors closed",all_windows:"All windows",parked_since:"Parked since",set_limits:"Set charge and amp. limit",schedule:"Schedule",start:"Start",stop:"Stop",back:"Back",open_map:"Open map",location_off:"Location off",location_off_help:"The car's location entities are off or missing in Home Assistant.",lock_reduced:"Lock with reduced alarm",windows:"Windows",unlock_boot_text:"This unlocks the boot only, while the doors stay locked.",cancel:"Cancel",air_quality_tab:"Air quality",pm25:"PM2.5",aq_good:"Good",aq_moderate:"Moderate",aq_sensitive:"Unhealthy for sensitive groups",aq_unhealthy:"Unhealthy",aq_very_unhealthy:"Very unhealthy",aq_hazardous:"Hazardous",at:"at",lights_and_horn:"Lights and horn",horn:"Horn",more_options:"More options",statistics:"Statistics",last_trip:"Last trip",since_reset:"Since reset",distance:"Distance",average_speed:"Average speed",average_consumption:"Average consumption",car_status:"Car status",car_health:"Car health",no_issues:"No issues",issues:"issues",service:"Service",lights:"Lights",fluids:"Fluids",brake_fluid:"Brake fluid",washer_fluid:"Washer fluid",coolant:"Coolant",specifications:"Specifications",drivetrain:"Drivetrain",battery_capacity:"Battery",model_year:"Year model",software:"Software",lights_brake:"Brake lights",lights_fog:"Fog lights",lights_position:"Position lights",lights_high_beam:"High beam lights",lights_low_beam:"Low beam lights",lights_drl:"Daytime running lights",lights_turn:"Turn indicator lights",lights_plate:"Registration plate",lights_side_marker:"Side marker lights",parked_today:"Last parked today at",parked_yesterday:"Last parked yesterday at",parked_on:"Last parked",target_soc:"Charge limit",charge_current_limit:"Charge current",done:"Done",unlock_boot:"Unlock boot",purify_air:"Purify air",start_charging:"Start charging",stop_charging:"Stop charging",override_schedule:"Override charge schedule",charge_schedule:"Charge schedule",sending:"Sending",sent:"Sent",not_sent:"Didn't send",command_done:"Done",start_climate:"Start climate",stop_climate:"Stop climate",stop_purifying:"Stop purifying",on:"on",off:"off",starts_at:"Starts",warnings:"warnings",door_fl:"Front left door",door_fr:"Front right door",door_rl:"Rear left door",door_rr:"Rear right door",window_fl:"Front left window",window_fr:"Front right window",window_rl:"Rear left window",window_rr:"Rear right window",sunroof:"Sunroof",tailgate:"Boot",hood:"Bonnet",fuel_flap:"Fuel flap",charge_port:"Charge port",open:"open",tyre_fl:"Front left",tyre_fr:"Front right",tyre_rl:"Rear left",tyre_rr:"Rear right",tyre_low:"low",tyre_very_low:"very low",tyre_high:"high",days:"days",due_now:"due now",maintenance_overdue:"Maintenance overdue",maintenance_due:"Maintenance due",dismiss:"Dismiss",charging_error:"Charging change failed",offline:"Car offline",last_seen:"seen",ago:"ago",open_windows:"Open windows",close_windows:"Close windows",open_boot:"Open boot",close_boot:"Close boot",open_sunroof:"Open sunroof",close_sunroof:"Close sunroof",air_quality:"Air"};function Kt(t,e){return t?.[e]??Pt[e]}function Tt(t,e,i){const s=t?.minutes;if(!s)return"min";if("string"==typeof s)return s;let n="other";try{n=new Intl.PluralRules(i).select(e)}catch(t){}return s[n]??s.other??s.many??Object.values(s)[0]??"min"}const Ot={cable_bottom:"64px",cable_width:"54%",pulse_left:"56%",pulse_top:"48%"},Rt={p2:"polestar2",xc40recharge:"xc40",ex40:"xc40"};function Lt(t){return t.toLowerCase().replace(/[^a-z0-9]/g,"")}const Nt=Object.fromEntries(Object.entries({v60:{cable_bottom:"22px",cable_width:"58%",pulse_left:"60%",pulse_top:"59%"},xc90:{cable_bottom:"44px",cable_width:"58%",pulse_left:"58%",pulse_top:"55%"},xc40:{cable_bottom:"13.2%",cable_width:"60%",pulse_left:"61%",pulse_top:"49%"},"polestar 2":{cable_bottom:"26.7%",cable_width:"49%",pulse_left:"50.5%",pulse_top:"44.5%"}}).map(([t,e])=>[Lt(t),e]));function Qt(t,e){const i=function(t){if(!t)return;const e=Lt(t);return Nt[Rt[e]??e]}(t)||{};return{...Ot,...i,...e}}const Wt="#fb6608";const Ft={exterior_studio_front:[.334,.308,.67,.817],exterior_studio_three_quarters_front_left:[.153,.303,.83,.811],exterior_studio_three_quarters_rear_left:[.195,.286,.839,.814],exterior_front:[.255,.185,.744,.825],exterior_front_transparent:[.255,.185,.744,.825],exterior_front_three_quarters:[.194,.216,.831,.81],exterior_front_three_quarters_transparent:[.194,.216,.831,.81],exterior_rear_three_quarters:[.225,.217,.824,.848],exterior_rear_three_quarters_transparent:[.225,.217,.824,.848]};const Dt=["volvo_au","polestar","volvo"],jt={device:"Car",name:"Name",layout:"Layout",header:"Header",appHeaderStat:"Big number",controls:"Button bar and tiles",show_actions:"Tap the picture for actions",locale:"Language for plurals (e.g. en-GB)",background_mode:"Card background",background_light:"Light mode colour",background_dark:"Dark mode colour",accent_mode:"Accent colour",accentColor:"Accent (CSS colour)",fontFamily:"Font (CSS font-family)",view_parked:"Parked",view_plugged_in:"Plugged in",view_driving:"Driving",view_climate:"Climate running",show_openings:"Show open doors and windows on the overhead view",fallback:"Fallback picture URL"},Zt={layout:"Polestar app: big charge and range, the car from above, and four tiles that each open a page.",background_mode:"Paint colour works it out from the car's paint (Volvo C3 only).",accent_mode:"Automatic is the Volvo app's orange, or Polestar orange on a Polestar. Paint colour needs Volvo C3.",view_climate:'"app" plays the Volvo app\'s heating and cooling animation (Volvo C3 only).',show_openings:"Volvo C3 builds it from the car's own layers; on a Polestar 2 the card draws what's open in orange. Off keeps the usual picture.",fallback:"Shown when the car's own pictures can't be loaded."};let Gt=class extends dt{setConfig(t){this.config=t}deviceId(t){if(t)return t.includes(".")?this.hass?.entities?.[t]?.device_id??void 0:t}pictureNames(t){if(!t||!this.hass)return[];const e=Object.values(this.hass.entities??{}).find(e=>e.device_id===t&&"car_images"===e.translation_key&&e.entity_id.startsWith("sensor.")),i=e?this.hass.states[e.entity_id]?.attributes??{}:{};return Object.entries(i).filter(([t,e])=>"string"==typeof e&&/^https?:\/\//.test(e)&&!t.startsWith("top_view_component_")).map(([t])=>t).sort()}toForm(t){const e=t.background,i=t.images?.views??{};return{device:this.deviceId(t.device),name:t.name,layout:"polestar"===t.layout?"polestar":"default",header:t.header??"classic",appHeaderStat:t.appHeaderStat??"battery",controls:t.controls??!1,show_actions:t.show_actions??!0,locale:t.locale,background_mode:e?"car"===e?"car":"custom":"theme",background_light:"object"==typeof e?e.light:"string"==typeof e&&"car"!==e?e:void 0,background_dark:"object"==typeof e?e.dark:"string"==typeof e&&"car"!==e?e:void 0,accent_mode:t.accentColor?"car"===t.accentColor?"car":"custom":"auto",accentColor:t.accentColor&&"car"!==t.accentColor?t.accentColor:void 0,fontFamily:t.fontFamily,view_parked:i.parked,view_plugged_in:i.plugged_in,view_driving:i.driving,view_climate:i.climate,show_openings:t.images?.show_openings??!0,fallback:t.images?.fallback}}toConfig(t){const e=this.config??{type:"custom:volvo-car-card"},i={...e},s=(t,e)=>{void 0===e||""===e?delete i[t]:i[t]=e};s("device",t.device&&t.device===this.deviceId(e.device)?e.device:t.device),s("name",t.name),s("layout","polestar"===t.layout?"polestar":void 0),s("header","classic"===t.header?void 0:t.header),s("appHeaderStat","app"===t.header&&"range"===t.appHeaderStat?"range":void 0),s("controls",!!t.controls||void 0),s("show_actions",!1!==t.show_actions&&void 0),s("locale",t.locale),s("background","car"===t.background_mode?"car":"custom"===t.background_mode&&(t.background_light||t.background_dark)?{...t.background_dark?{dark:t.background_dark}:{},...t.background_light?{light:t.background_light}:{}}:void 0),s("accentColor","custom"===t.accent_mode?t.accentColor:"car"===t.accent_mode?"car":void 0),s("fontFamily",t.fontFamily);const n={...e.images??{}},o={...n.views??{}};for(const[e,i]of[["parked",t.view_parked],["plugged_in",t.view_plugged_in],["driving",t.view_driving],["climate",t.view_climate]])i?o[e]=i:delete o[e];return Object.keys(o).length?n.views=o:delete n.views,!1===t.show_openings?n.show_openings=!1:delete n.show_openings,t.fallback?n.fallback=t.fallback:delete n.fallback,Object.keys(n).length?i.images=n:delete i.images,i}schema(t){const e=this.pictureNames(t.device),i=(t=[])=>({select:{mode:"dropdown",custom_value:!0,options:[...t,...e.map(t=>({value:t,label:t}))]}}),s=t=>({select:{mode:"dropdown",options:t.map(([t,e])=>({value:t,label:e}))}});return[{name:"device",required:!0,selector:{device:{filter:Dt.map(t=>({integration:t}))}}},{name:"name",selector:{text:{}}},{name:"layout",selector:s([["default","Volvo app"],["polestar","Polestar app"]])},..."polestar"===t.layout?[]:[{type:"grid",name:"",schema:[{name:"header",selector:s([["app","App"],["classic","Classic"]])},..."app"===t.header?[{name:"appHeaderStat",selector:s([["battery","Battery %"],["range","Range"]])}]:[]]},{type:"grid",name:"",schema:[{name:"controls",selector:{boolean:{}}},{name:"show_actions",selector:{boolean:{}}}]}],{type:"expandable",name:"",title:"Look",icon:"mdi:palette",schema:[{name:"background_mode",selector:s([["theme","Theme default"],["car","Paint colour"],["custom","Custom"]])},..."custom"===t.background_mode?[{type:"grid",name:"",schema:[{name:"background_light",selector:{text:{}}},{name:"background_dark",selector:{text:{}}}]}]:[],{name:"accent_mode",selector:s([["auto","Automatic"],["car","Paint colour"],["custom","Custom"]])},..."custom"===t.accent_mode?[{name:"accentColor",selector:{text:{}}}]:[],{name:"fontFamily",selector:{text:{}}},{name:"locale",selector:{text:{}}}]},{type:"expandable",name:"",title:"Pictures",icon:"mdi:car-side",schema:[{name:"view_parked",selector:i()},{name:"view_plugged_in",selector:i()},{name:"view_driving",selector:i()},{name:"view_climate",selector:i([{value:"app",label:"app (Volvo app animation)"}])},{name:"show_openings",selector:{boolean:{}}},{name:"fallback",selector:{text:{}}}]}]}changed(t){t.stopPropagation();const e=this.toConfig(t.detail.value);this.config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this.config)return Z;const t=this.toForm(this.config);return F`<ha-form
      .hass=${this.hass}
      .data=${t}
      .schema=${this.schema(t)}
      .computeLabel=${t=>jt[t.name]??t.name}
      .computeHelper=${t=>Zt[t.name]}
      @value-changed=${this.changed}
    ></ha-form>`}};t([mt({attribute:!1})],Gt.prototype,"hass",void 0),t([ft()],Gt.prototype,"config",void 0),Gt=t([pt("volvo-car-card-editor")],Gt);const Jt=r`
  ha-card.ps {
    --ps-tile: var(--volvo-ps-tile, #2a2a2a);
    --ps-text: var(--primary-text-color, #fff);
    --ps-sub: var(--secondary-text-color, #9b9b9b);
    --ps-bar: #fff;
    --ps-bar-text: #000;
    --ps-track: rgba(255, 255, 255, 0.18);
    --ps-ghost: rgba(255, 255, 255, 0.16);
    --ps-on-accent: #fff;
    background: var(--volvo-ps-background, #000);
    color: var(--ps-text);
    overflow: hidden;
    font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
  }
  ha-card.ps.light {
    --ps-tile: var(--volvo-ps-tile, #e6e6e6);
    --ps-text: #000;
    --ps-sub: #6b6b6b;
    --ps-bar: #000;
    --ps-bar-text: #fff;
    --ps-track: rgba(0, 0, 0, 0.12);
    --ps-ghost: rgba(0, 0, 0, 0.07);
    --ps-on-accent: #000;
    background: var(--volvo-ps-background, #fff);
  }
  .ps-top {
    position: relative;
    display: grid;
    grid-template-columns: 1.05fr 1fr;
    min-height: 230px;
    padding: 16px 16px 12px;
    box-sizing: border-box;
  }
  .ps-stats {
    display: flex;
    flex-direction: column;
    min-width: 0;
    z-index: 1;
    cursor: pointer;
  }
  .ps-big {
    font-size: 30px;
    line-height: 1.1;
    font-weight: 500;
    letter-spacing: -0.01em;
    white-space: nowrap;
  }
  .ps-big.charging {
    color: var(--volvo-accent-color);
  }
  .ps-fact + .ps-fact {
    margin-top: 8px;
  }
  .ps-bar {
    position: relative;
    height: 26px;
    margin-top: 10px;
    background: var(--ps-track);
    max-width: 150px;
  }
  .ps-fill {
    height: 100%;
    background: var(--volvo-accent-color);
  }
  .ps-fill.charging {
    animation: ps-charge 2s ease-in-out infinite;
  }
  @keyframes ps-charge {
    50% {
      opacity: 0.65;
    }
  }
  .ps-limit {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 2px;
    background: var(--ps-text);
    opacity: 0.55;
  }
  .ps-chips {
    margin-top: 10px;
  }
  .ps-chips .top-chips {
    position: static;
    align-items: flex-start;
    max-width: none;
  }
  .ps-chips .warning-chip {
    white-space: normal;
    max-width: 100%;
  }
  .ps-namebox {
    margin-top: auto;
    padding-top: 12px;
    cursor: pointer;
  }
  .ps-name {
    font-size: 13px;
    color: var(--ps-sub);
  }
  .ps-status {
    font-size: 14px;
    font-weight: 500;
  }
  .ps-car {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 200px;
  }
  .ps-numeral {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 200px;
    line-height: 1;
    font-weight: 300;
    color: var(--ps-ghost);
    user-select: none;
  }
  .ps-car svg,
  .ps-car img {
    position: relative;
    width: 100%;
    max-height: 270px;
    object-fit: contain;
  }
  .ps-car .hidden {
    visibility: hidden;
  }
  .ps-open {
    fill: var(--volvo-accent-color);
    stroke: none;
  }
  .ps-cable {
    fill: none;
    stroke: #5c5c5c;
    stroke-width: 6;
    stroke-linecap: round;
  }
  .ps-plug {
    fill: #444;
  }
  .light .ps-cable {
    stroke: #3a3a3a;
  }
  .light .ps-plug {
    fill: #2a2a2a;
  }
  .ps-open-area {
    fill: var(--volvo-accent-color);
    opacity: 0.8;
  }
  .ps-open-line {
    stroke: var(--volvo-accent-color);
    stroke-width: 7;
    stroke-linecap: round;
    fill: none;
  }
  .ps-tiles {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px;
    padding: 0 4px 4px;
  }
  .ps-tile {
    position: relative;
    aspect-ratio: 1;
    background: var(--ps-tile);
    padding: 12px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    cursor: pointer;
    min-width: 0;
    -webkit-tap-highlight-color: transparent;
    border: 0;
    color: inherit;
    font: inherit;
    text-align: left;
  }
  .ps-tile:focus-visible,
  .ps-back:focus-visible,
  .ps-action:focus-visible {
    outline: 2px solid var(--volvo-accent-color);
    outline-offset: 2px;
  }
  .ps-tile-title {
    font-size: 14px;
    padding-right: 24px;
  }
  .ps-tile-value {
    font-size: 14px;
    color: var(--volvo-accent-color);
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .ps-tile.active {
    background: var(--volvo-accent-color);
    color: #000;
  }
  .ps-tile.active .ps-tile-value {
    color: #000;
  }
  .ps-dots {
    position: absolute;
    top: 6px;
    right: 10px;
    font-size: 18px;
    letter-spacing: 1px;
    line-height: 1;
  }
  .ps-tile-icon {
    margin-top: auto;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 8px;
  }
  .ps-tile-icon .icon-svg-stroke,
  .ps-tile-icon .icon-svg-fill,
  .ps-tile-icon ha-icon {
    width: 32px;
    height: 32px;
    --mdc-icon-size: 32px;
    color: inherit;
  }
  .ps-ring {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 1.5px solid currentColor;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .ps-ring .icon-svg-stroke {
    width: 18px;
    height: 18px;
  }
  .ps-spinner {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    border: 2px solid var(--ps-track);
    border-top-color: currentColor;
    animation: ps-spin 1s linear infinite;
  }
  @keyframes ps-spin {
    to {
      transform: rotate(360deg);
    }
  }
  .ps-corner {
    font-size: 13px;
    white-space: nowrap;
  }
  /* A tile's page: takes the card over, with a back arrow. */
  .ps-page {
    position: relative;
    display: flex;
    flex-direction: column;
    min-height: 420px;
  }
  .ps-page-head {
    display: grid;
    grid-template-columns: 40px 1fr 40px;
    align-items: center;
    padding: 10px 10px 6px;
  }
  .ps-page-title {
    text-align: center;
    font-size: 14px;
  }
  .ps-back {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 1px solid var(--ps-track);
    background: transparent;
    color: inherit;
    font-size: 18px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }
  .ps-hero {
    position: relative;
    display: flex;
    justify-content: center;
    background: var(--ps-tile);
    min-height: 180px;
  }
  .ps-hero svg {
    height: 240px;
    width: auto;
  }
  .ps-hero img {
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
  .ps-page-body {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .ps-headline {
    font-size: 20px;
    font-weight: 500;
  }
  .ps-subline {
    font-size: 20px;
    color: var(--ps-sub);
  }
  .ps-small {
    font-size: 12px;
    color: var(--ps-sub);
    margin-top: 4px;
  }
  .ps-bottom {
    margin-top: auto;
    padding-bottom: 8px;
  }
  .ps-action-wrap {
    position: relative;
    margin: 4px 16px 4px;
  }
  .ps-action {
    width: 100%;
    margin: 0;
    min-height: 56px;
    background: var(--ps-bar);
    color: var(--ps-bar-text);
    border: 0;
    text-align: left;
    padding: 0 16px;
    font: inherit;
    font-size: 18px;
    cursor: pointer;
  }
  .ps-action.pending {
    opacity: 0.6;
  }
  .ps-chips-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 8px 16px 16px;
  }
  .ps-chip {
    border: 1px solid var(--ps-track);
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 13px;
    padding: 8px 12px;
    cursor: pointer;
  }
  .ps-chip.armed {
    border-color: var(--volvo-accent-color);
    color: var(--volvo-accent-color);
  }
  .ps-chip.pending {
    opacity: 0.5;
  }
  .ps-charge-block {
    position: relative;
    height: 150px;
    margin: 0 0 4px;
    background: var(--ps-track);
  }
  .ps-charge-block .ps-fill {
    position: absolute;
    inset: 0 auto 0 0;
  }
  .ps-charge-block .ps-limit {
    width: 2px;
  }
  .ps-charge-text {
    position: absolute;
    top: 12px;
    left: 16px;
    color: var(--ps-on-accent);
    font-size: 34px;
    line-height: 1.1;
    font-weight: 500;
  }
  .ps-section {
    padding: 14px 16px 4px;
    font-size: 13px;
  }
  .ps-row {
    display: grid;
    grid-template-columns: 44px 1fr 44px;
    align-items: center;
    padding: 6px 16px;
    border-bottom: 1px solid var(--ps-track);
    font-size: 16px;
    text-align: center;
  }
  .ps-row.plain {
    grid-template-columns: 1fr auto;
    text-align: left;
  }
  .ps-step {
    width: 40px;
    height: 40px;
    border: 0;
    background: transparent;
    color: inherit;
    font-size: 26px;
    cursor: pointer;
  }
  .ps-step:disabled {
    opacity: 0.3;
    cursor: default;
  }
`,Yt=r`
  .ps-chevron {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 56px;
    border: 0;
    background: transparent;
    color: var(--ps-bar-text);
    cursor: pointer;
  }
  .ps-chevron svg,
  .ps-pill-btn svg {
    width: 22px;
    height: 22px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .ps-chevron.open svg {
    transform: rotate(180deg);
  }
  .ps-options {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 8px 16px 4px;
  }
  .ps-option {
    min-height: 36px;
    border: 0;
    text-align: left;
    padding: 0 12px;
    font: inherit;
    font-size: 13px;
    cursor: pointer;
  }
  .ps-options.accent .ps-option {
    background: var(--volvo-accent-color);
    color: var(--ps-on-accent);
  }
  .ps-options.bar .ps-option {
    background: var(--ps-bar);
    color: var(--ps-bar-text);
  }
  .ps-option.pending {
    opacity: 0.6;
  }
  .ps-split {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
  }
  .ps-pill {
    display: flex;
    flex-direction: column;
    border: 1px solid var(--ps-track);
    border-radius: 22px;
    background: var(--volvo-ps-background, transparent);
  }
  .ps-pill-btn {
    width: 42px;
    height: 42px;
    border: 0;
    background: transparent;
    color: inherit;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .ps-pill.open .ps-pill-btn + .ps-pill-btn {
    border-top: 1px solid var(--ps-track);
  }
  .ps-action.armed,
  .ps-option.armed {
    box-shadow: inset 0 0 0 3px var(--volvo-accent-color);
  }
  .ps-pill-btn.armed {
    color: var(--volvo-accent-color);
  }
  .ps-boot {
    position: absolute;
    left: 50%;
    bottom: 14%;
    transform: translateX(-50%);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 0;
    background: #fff;
    color: #000;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
  }
  .ps-boot .icon-svg-stroke {
    width: 20px;
    height: 20px;
  }
  .ps-dialog-back {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 5;
  }
  .ps-dialog {
    width: min(86%, 300px);
    background: var(--volvo-ps-background, #fff);
    color: var(--ps-text);
    border-radius: 18px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
  }
  ha-card.ps:not(.light) .ps-dialog {
    background: #1f1f1f;
  }
  .ps-dialog-title {
    font-weight: 600;
  }
  .ps-dialog-text {
    font-size: 13px;
    color: var(--ps-sub);
    margin-bottom: 4px;
  }
  .ps-dialog-btn {
    min-height: 40px;
    border-radius: 20px;
    border: 0;
    background: var(--ps-track);
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .ps-dialog-btn.primary {
    background: var(--volvo-accent-color);
    color: var(--ps-on-accent);
  }
  .ps-tabs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    margin: 12px 16px 0;
    background: var(--ps-track);
    padding: 3px;
  }
  .ps-tabs button {
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 14px;
    padding: 8px;
    cursor: pointer;
  }
  .ps-tabs button.on {
    background: #fff;
    color: #000;
  }
  .ps-kv {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    padding: 10px 16px;
    border-bottom: 1px solid var(--ps-track);
    font-size: 14px;
  }
  .ps-page-body .ps-kv {
    padding: 0;
    border: 0;
  }
  .ps-kv.big {
    font-size: 20px;
  }
  .ps-kv > div:last-child {
    text-align: right;
  }
  .ps-kv.big > div:last-child {
    text-align: left;
  }
  .ps-section-title {
    padding: 22px 16px 4px;
    font-size: 20px;
  }
  .ps-meta {
    text-align: right;
    font-size: 14px;
  }
  .ps-check {
    color: var(--ps-sub);
  }
  .ps-check.bad,
  .ps-warn {
    color: var(--volvo-accent-color);
  }
  .ps-hero.side img {
    object-fit: contain;
    height: 170px;
  }
`,Xt={battery:["sensor:battery_soc","sensor:battery_level"],distance_to_empty_battery:["sensor:range_km","sensor:range"],distance_to_empty_tank:["sensor:fuel_range"],fuel_level:["sensor:fuel_level"],fuel_amount:["sensor:fuel_amount"],charging_connection_status:["sensor:charger_connection"],charging_status:["sensor:charging_status"],charging_time_left:["sensor:time_to_full"],charging_power:["sensor:charging_power"],charging_type:["sensor:charging_type"],charge_schedule_start:["time:charge_schedule_start","time:charge_timer_start"],charge_schedule:["switch:charging_schedule","switch:charge_timer"],charge_schedule_end:["time:charge_schedule_end","time:charge_schedule_stop","time:charge_timer_stop"],climate_target_temperature:["number:climate_target_temperature"],lock_reduced:["button:lock_reduced_alarm","button:lock_reduced_guard","button:reduced_alarm"],charging_switch:["switch:charging"],odometer:["sensor:odometer","sensor:odometer_km"],software_version:["sensor:software_version"],trip_auto:["sensor:trip_meter_auto","sensor:trip_auto_km"],trip_manual:["sensor:trip_meter_manual","sensor:trip_manual_km"],avg_consumption:["sensor:avg_consumption"],avg_speed:["sensor:avg_speed"],avg_speed_auto:["sensor:avg_speed_auto"],light_status:["binary_sensor:light_failure","binary_sensor:light_warning"],brake_fluid:["binary_sensor:brake_fluid_problem","binary_sensor:brake_fluid_warning"],washer_fluid:["binary_sensor:washer_fluid_problem","binary_sensor:washer_fluid_warning"],coolant:["binary_sensor:engine_coolant_problem","binary_sensor:engine_coolant_warning"],lock:["lock:lock"],unlock_boot:["lock:tailgate_lock","lock:boot_lock"],location:["device_tracker:location"],location_address:["sensor:location_address"],climatisation:["switch:climatization","switch:climate"],climate_time_left:["sensor:climate_time_remaining"],climate_active:["binary_sensor:climate_active"],air_purification:["switch:air_purification"],flash:["button:flash"],honk:["button:honk"],honk_flash:["button:honk_flash"],start_engine:["button:engine_remote_start"],stop_engine:["button:engine_remote_stop"],engine_status:["sensor:engine_remote_start_status"],target_soc:["number:target_soc"],in_use:["binary_sensor:in_use"],usage_mode:["sensor:usage_mode","sensor:availability_usage_mode"],exterior_temperature:["sensor:exterior_temperature","sensor:outside_temperature"],charge_current_limit:["number:charge_current_limit","number:amp_limit"],door_fl:["binary_sensor:door_fl","binary_sensor:door_front_left"],door_fr:["binary_sensor:door_fr","binary_sensor:door_front_right"],door_rl:["binary_sensor:door_rl","binary_sensor:door_rear_left"],door_rr:["binary_sensor:door_rr","binary_sensor:door_rear_right"],window_fl:["binary_sensor:window_fl","binary_sensor:window_front_left"],window_fr:["binary_sensor:window_fr","binary_sensor:window_front_right"],window_rl:["binary_sensor:window_rl","binary_sensor:window_rear_left"],window_rr:["binary_sensor:window_rr","binary_sensor:window_rear_right"],sunroof:["binary_sensor:sunroof"],tailgate:["binary_sensor:tailgate"],hood:["binary_sensor:hood"],fuel_flap:["binary_sensor:fuel_filler_flap","binary_sensor:tank_lid"],charge_port:["binary_sensor:charge_port"],tyre_warning:["binary_sensor:tyre_warning"],tyre_pressure_fl:["sensor:fl_tyre_pressure"],tyre_pressure_fr:["sensor:fr_tyre_pressure"],tyre_pressure_rl:["sensor:rl_tyre_pressure"],tyre_pressure_rr:["sensor:rr_tyre_pressure"],days_to_service:["sensor:days_to_service"],distance_to_service:["sensor:distance_to_service"],charging_error:["sensor:charging_error"],last_command:["sensor:last_command"],connection:["sensor:connection"],online:["binary_sensor:online","binary_sensor:available"],air_quality:["sensor:air_quality_index"],vehicle_info:["sensor:vehicle_info"],open_windows:["button:window_open","button:open_windows"],close_windows:["button:window_close","button:close_windows"],open_boot:["button:tailgate_control","button:open_tailgate"],close_boot:["button:tailgate_close","button:close_tailgate"],open_sunroof:["button:sunroof_open"],close_sunroof:["button:sunroof_close"]},$t=["binary_sensor:alarm_triggered","binary_sensor:battery_thermal_event","binary_sensor:any_door_open","binary_sensor:hood","binary_sensor:tailgate","binary_sensor:tyre_warning","binary_sensor:low_voltage_battery_warning","binary_sensor:low_voltage_battery","binary_sensor:brake_fluid_warning","binary_sensor:brake_fluid_problem","binary_sensor:engine_coolant_warning","binary_sensor:engine_coolant_problem","binary_sensor:oil_level_warning","binary_sensor:washer_fluid_warning","binary_sensor:washer_fluid_problem","binary_sensor:light_warning","binary_sensor:light_failure","binary_sensor:service_warning","binary_sensor:service_required","update:software_update"];function te(t,e){const i=function(t,e){if(e)return e.includes(".")?t.entities?.[e]?.device_id??void 0:e}(t,e);if(!i)return{entities:{}};const s=function(t,e){const i=new Map;for(const s of Object.values(t.entities??{})){if(s.device_id!==e||!s.translation_key)continue;const t=`${s.entity_id.split(".")[0]}:${s.translation_key}`;i.has(t)||i.set(t,s.entity_id)}return i}(t,i),n={};for(const[t,e]of Object.entries(Xt)){const i=e.map(t=>s.get(t)).find(Boolean);i&&(n[t]=i)}return n.warnings=$t.map(t=>s.get(t)).filter(t=>!!t),{entities:n,carImages:s.get("sensor:car_images"),deviceId:i}}function ee(t,e){const i=t.states[e],s=i?.attributes?.friendly_name||e,n=t.entities?.[e]?.device_id,o=n?t.devices?.[n]:void 0;for(const t of[o?.name_by_user,o?.name])if(t&&s.startsWith(`${t} `))return s.slice(t.length+1);return s}function ie(t,e){return"on"===t.states[e]?.state}var se;const ne=18e4,oe=9e5,ae="88% center / auto 108%",re="volvo-car-card:dismissed-maintenance",le=[["door_fl","door_fl"],["door_fr","door_fr"],["door_rl","door_rl"],["door_rr","door_rr"],["tailgate","tailgate"],["hood","hood"],["window_fl","window_fl"],["window_fr","window_fr"],["window_rl","window_rl"],["window_rr","window_rr"],["sunroof","sunroof"],["fuel_flap","fuel_flap"],["charge_port","charge_port"]],ce=new Set(["door_fl","door_fr","door_rl","door_rr","tailgate","hood"]),de=["window_fl","window_fr","window_rl","window_rr"],he=t=>le.find(([e])=>e===t)[1];let pe=se=class extends dt{constructor(){super(...arguments),this.actionsOpen=!1,this.climateOn=!1,this.moreOpen=!1,this.chargeSettingsOpen=!1,this.climatePanelOpen=!1,this.sliderDraft={},this.pendingIds=new Set,this.armed=null,this.warningsOpen=!1,this.dismissed=(()=>{try{const t=JSON.parse(localStorage.getItem(re)??"[]");return Array.isArray(t)?t.filter(t=>"string"==typeof t):[]}catch{return[]}})(),this.armedLabel="",this.confirmedLabel="",this.feedback=null,this.announcement="",this.psPage=null,this.psMenu=null,this.psWindows=!1,this.psTab="climate",this.psDialog=null,this.psLoaded="",this.climateFailedAt=null,this.startAttemptAt=null,this.lastTryingAt=0,this.stoppingClimate=!1}setConfig(t){if(!t||!t.entities&&!t.device)throw new Error("volvo-car-card: set `device` (the car) or `entities` in the card config");this.config=t}get deviceSetup(){const t=this.hass?.entities,e=this.deviceCache;if(e&&e.entities===t&&e.device===this.config.device)return e.setup;const i=this.config.device?te(this.hass,this.config.device):{entities:{}};return this.deviceCache={entities:t,device:this.config.device,setup:i},i}get ents(){const t={...this.deviceSetup.entities,...this.config.entities??{}};if(void 0===t.fuel_tank_capacity_l){const e=this.vehicleInfo(t),i=[e.tank_size_l,e.fuel_tank_volume,e.propulsion_fuel_tank_volume].map(Number).find(t=>t>0);i&&(t.fuel_tank_capacity_l=i)}return t}vehicleInfo(t){return t.vehicle_info&&this.hass.states[t.vehicle_info]?.attributes||{}}get model(){if(this.config.model)return this.config.model;const t=this.deviceSetup.deviceId,e=t?this.hass.devices?.[t]?.model:void 0;return e?e.replace(/\s*\(\d{4}\)\s*$/,""):void 0}vehicleKind(t){const e=function(t){const e=!(!t.battery||!t.distance_to_empty_battery),i=!(!t.fuel_amount&&!t.fuel_level||!t.distance_to_empty_tank);return e&&i?"hybrid":e?"bev":i?"ice":"unknown"}(t),i=String(this.vehicleInfo(t).powertrain??"").toLowerCase();if(!i||"unknown"===e)return e;const s=!(!t.battery||!t.distance_to_empty_battery),n=!!t.distance_to_empty_tank;return i.includes("hybrid")?s&&n?"hybrid":e:i.includes("electric")?s?"bev":e:(i.includes("petrol")||i.includes("diesel"))&&n?"ice":e}get carImagesEntity(){return this.config.images?.car_images??this.deviceSetup.carImages}getCardSize(){return 3}static async getConfigElement(){const t=await(window.loadCardHelpers?.()),e=t?.createCardElement({type:"entities",entities:[]});return await(e?.constructor.getConfigElement?.()),document.createElement("volvo-car-card-editor")}static getStubConfig(t){const e=function(t){const e=Object.values(t?.entities??{}).filter(t=>t.entity_id.startsWith("lock.")&&Dt.includes(t.platform??""));return(e.find(t=>"lock"===t.translation_key)??e[0])?.entity_id}(t);return e?{type:"custom:volvo-car-card",device:e,header:"app",controls:!0}:{type:"custom:volvo-car-card",entities:{battery:"sensor.volvo_xxx_battery",distance_to_empty_battery:"sensor.volvo_xxx_distance_to_empty_battery",distance_to_empty_tank:"sensor.volvo_xxx_distance_to_empty_tank",fuel_amount:"sensor.volvo_xxx_fuel_amount",fuel_tank_capacity_l:50,charging_connection_status:"sensor.volvo_xxx_charging_connection_status",charging_status:"sensor.volvo_xxx_charging_status",lock:"lock.volvo_xxx_lock",location:"device_tracker.volvo_xxx_location",start_climatisation:"button.volvo_xxx_start_climatisation",stop_climatisation:"button.volvo_xxx_stop_climatisation"},images:{exterior_back:"sensor.volvo_xxx_images",exterior_side_left:"sensor.volvo_xxx_images"}}}get rangeFirst(){return this.appHeader&&"range"===this.config.appHeaderStat}headerMain(t,e){const i=this.ents,s=Ct(this.hass,i.distance_to_empty_battery)??0,n=Ct(this.hass,i.distance_to_empty_tank)??0,o=Ct(this.hass,i.battery)??0,a=Et(this.hass,i.distance_to_empty_tank),r=Et(this.hass,i.distance_to_empty_battery);return"ice"===t?{value:At(n),unit:a}:this.rangeFirst&&"hybrid"!==t?{value:At(s+n),unit:r}:"scheduled"===e||this.appHeader?{value:At(o),unit:"%"}:{value:At(s+n),unit:r}}headerSub1(t,e){const i=this.ents,s=Ct(this.hass,i.distance_to_empty_battery)??0,n=Ct(this.hass,i.battery)??0,o=Ct(this.hass,i.fuel_amount),a=i.fuel_tank_capacity_l,r=Ct(this.hass,i.fuel_level),l=Et(this.hass,i.distance_to_empty_battery),c=()=>{let t;if(void 0!==r)t=At(r);else{if(void 0===o||!a)return null;t=At(o/a*100)}return{icon:"mdi:gas-station",value:`${t}%`,label:Kt(this.config.labels,"fuel_level")}};return"ice"===t?c():"hybrid"===t?"charging"!==e||this.appHeader?{icon:"lightning",value:`${this.int(s)} ${l}`,label:Kt(this.config.labels,"electric")}:c():this.rangeFirst?{icon:"none",value:`${At(n)}%`,label:""}:"scheduled"===e||this.appHeader?{icon:"lightning",value:`${this.int(s)} ${l}`,label:Kt(this.config.labels,"electric")}:null}headerSub2(t,e){if("hybrid"!==t||"charging"===e&&!this.appHeader)return null;const i=Ct(this.hass,this.ents.distance_to_empty_tank)??0,s=Et(this.hass,this.ents.distance_to_empty_tank);return`${this.int(i)} ${s} ${Kt(this.config.labels,"fuel")}`}get locale(){return this.config.locale||this.hass.locale?.language||"en"}int(t){return At(t).toLocaleString(this.locale)}minutesLeft(){const t=this.ents.charging_time_left;if(!t)return null;const e=Number(kt(this.hass,t));if(!Number.isFinite(e)||e<=0)return null;const i=this.hass.states[t]?.attributes?.unit_of_measurement;return Math.round("h"===i?60*e:"s"===i?e/60:e)}chargeDoneAt(){const t=this.ents.charging_time_left,e=this.minutesLeft();if(!t||null===e)return null;const i=this.hass.states[t]?.last_changed,s=i?new Date(i).getTime():Date.now();return this.timeText(new Date(s+6e4*e))}get appHeader(){return"app"===this.config.header}chargingTimeLeft(){return this.timeLeftText(this.ents.charging_time_left)}timeLeftText(t){if(!t)return null;const e=kt(this.hass,t);if(void 0===e||""===e||"unknown"===e||"unavailable"===e)return null;const i=Number(e);let s;if(Number.isFinite(i)){const e=this.hass.states[t]?.attributes?.unit_of_measurement,n=Math.round("h"===e?60*i:"s"===e?i/60:i);if(n<=0)return null;const o=Math.floor(n/60),a=n%60;s=o>0?`${o} h ${a} min`:`${a} ${Tt(this.config.labels,a,this.locale)}`}else s=e;return`${s} ${Kt(this.config.labels,"time_left")}`.trim()}chargingType(){const t=(kt(this.hass,this.ents.charging_type)||"").toLowerCase();return"ac"===t||"dc"===t?t.toUpperCase():"wireless"===t?"Wireless":null}scheduleStartText(){const t=this.ents;if(!t.charge_schedule_start)return null;if(t.charge_schedule&&"on"!==kt(this.hass,t.charge_schedule))return null;const e=/^(\d{1,2}):(\d{2})/.exec(kt(this.hass,t.charge_schedule_start)||"");if(!e)return null;const i=new Date;return i.setHours(Number(e[1]),Number(e[2]),0,0),`${Kt(this.config.labels,"starts_at")} ${this.timeText(i)}`}chargeTarget(t,e){if(!t||"ice"===e)return null;const i=Ct(this.hass,this.ents.target_soc),s=Ct(this.hass,this.ents.battery);return void 0===i||void 0===s||Math.round(s)>=Math.round(i)?null:Math.round(i)}chargingPower(){const t=this.ents.charging_power;if(!t)return null;const e=kt(this.hass,t);if(void 0===e||""===e||"unknown"===e||"unavailable"===e)return null;const i=Number(e);if(!Number.isFinite(i))return e;return`${("kw"===(this.hass.states[t]?.attributes?.unit_of_measurement||"W").toLowerCase()?i:i/1e3).toFixed(1)} kW`}accentColor(){const t=function(t){if(!t)return;const e=Lt(t);return e.startsWith("polestar")||/^p\d$/.test(e)?"#fe7c0c":Wt}(this.model)??Wt,e=this.config.accentColor;return"car"===e?this.paintColour()??t:e||t}appClimateFrames(){const t=this.config.images??{};if("app"!==t.views?.climate)return;const e=this.ents;let i;if(this.climateIsOn(e)){if(i=t.climate_effect??"auto","auto"===i){const t=Ct(this.hass,e.exterior_temperature),s=_t(this.hass,e.exterior_temperature,"unit_of_measurement"),n=void 0===t?void 0:"°F"===s?5*(t-32)/9:t;i=void 0!==n&&n>=18?"cooling":"heating"}}else{if(!e.air_purification||"on"!==kt(this.hass,e.air_purification))return;i="aircleaning"}const s=_t(this.hass,this.carImagesEntity,`top_view_component_${i}`);if(!Array.isArray(s))return;const n=s.filter(t=>"string"==typeof t&&t.length>0);return n.length?n:void 0}topLayer(t){const e=_t(this.hass,this.carImagesEntity,`top_view_component_${t}`),i=Array.isArray(e)?e[0]:e;return"string"==typeof i&&i?i:void 0}openingLayers(){if(!1===this.config.images?.show_openings)return;const t=this.ents,e=t=>!!t&&"on"===kt(this.hass,t),i=[["lf",t.door_fl,t.window_fl],["rf",t.door_fr,t.window_fr],["lb",t.door_rl,t.window_rl],["rb",t.door_rr,t.window_rr]];if(!(i.some(([,t,i])=>e(t)||e(i))||e(t.tailgate)||e(t.sunroof)))return;const s=this.topLayer("basecar");if(!s)return;const n=[];for(const[t,s,o]of i)e(o)&&n.push(this.topLayer(`window_window${t}d${e(s)?"o":"c"}`));e(t.sunroof)&&n.push(this.topLayer("window_windowroof")),n.push(this.topLayer(e(t.tailgate)?"bdo":"bdc"));for(const[t,s]of i)n.push(this.topLayer(`${t}d${e(s)?"o":"c"}`));return n.push(this.topLayer("roof"),s),n.filter(t=>!!t)}carImageStyle(t){const e=this.config.images??{},i=e.views??{};if(this.isDriving()&&(!i.driving||/^(exterior_top|top_view)/.test(i.driving))){if(this.drawsCar())return{style:{background:"none",marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!0,overhead:!0,drawn:!0,road:!0};const t=St(this.hass,this.carImagesEntity,"top_view_complete_default");if(t)return{style:{background:`url('${t}') ${ae} no-repeat transparent`,marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!0,overhead:!0,road:!0}}const s=!!i.driving&&this.isDriving(),n=s?void 0:this.appClimateFrames(),o=s?void 0:this.openingLayers();if(o){const t=o.map(t=>`url('${t}') ${ae} no-repeat`).join(", ");return{style:{background:`${t} transparent`,marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!0,frames:n,overhead:!0}}if(!s&&this.drawsOpenings())return{style:{background:"none",marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!0,overhead:!0,drawn:!0};if(n){const t=St(this.hass,this.carImagesEntity,"top_view_complete_default");if(t)return{style:{background:`url('${t}') ${ae} no-repeat transparent`,marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!0,frames:n,overhead:!0}}const a=t?"exterior_back":"exterior_side_left";let r=t?i.plugged_in:i.parked;i.driving&&this.isDriving()?r=i.driving:!t&&i.climate&&"app"!==i.climate&&this.climateIsOn(this.ents)&&(r=i.climate);const l=r===i.driving||r===i.climate?void 0:e[a],c=l&&St(this.hass,l,a)||St(this.hass,this.carImagesEntity,r||a)||e.fallback||"",d=c?`url('${c}')`:"none";if(r?.startsWith("top_view"))return{style:{background:`${d} ${ae} no-repeat transparent`,marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!!c};const h=function(t){const e=t?Ft[t]:void 0;if(!e)return;const[i,s,n,o]=e,a=9/16,r=Math.min(.42/((o-s)*a),.84/(n-i)),l=r*a,c=(.5-(i+n)/2*r)/(1-r)*100,d=(.64-(s+o)/2*l)/(1-l)*100;return{size:`${(100*r).toFixed(1)}% auto`,position:`${c.toFixed(1)}% ${d.toFixed(1)}%`}}(r);if(h)return{style:{background:`${d} ${h.position} / ${h.size} no-repeat transparent`,marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!!c};if(r?.startsWith("exterior_top"))return{style:{background:`${d} center 60% / 129% auto no-repeat transparent`,marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!!c};return{style:{background:`${d} left center / ${t?"185% 100%":"182% 100%"} no-repeat transparent`,marginLeft:t?"-60px":"-48px",marginTop:t?"-34px":"-10px",marginBottom:"-30px"},hasImage:!!c}}effectiveBackground(t){const e=this.config.background;if(!e)return;const i="string"==typeof e?e:t?e.dark:e.light;return"car"===i?this.paintBackground(t):i}paintColour(){const t=_t(this.hass,this.carImagesEntity,"paint_colour");return"string"==typeof t&&/^#[0-9a-f]{6}$/i.test(t)?t:void 0}paintBackground(t){const e=this.paintColour();if(!e)return;const i=t?0:255,s=t?.65:.78,n=[1,3,5].map(t=>{const n=parseInt(e.slice(t,t+2),16);return Math.round(n*(1-s)+i*s).toString(16).padStart(2,"0")});return`#${n.join("")}`.toUpperCase()}static isLightHexColor(t){const e=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t.trim());if(!e)return null;const i=3===e[1].length?e[1].split("").map(t=>t+t).join(""):e[1];return(.299*parseInt(i.slice(0,2),16)+.587*parseInt(i.slice(2,4),16)+.114*parseInt(i.slice(4,6),16))/255>.6}render(){if(!this.hass||!this.config)return F``;const t=this.ents,{name:e}=this.config,i=this.vehicleKind(t);if("unknown"===i)return F`
        <ha-card>
          <div class="warning">
            volvo-car-card: no battery or fuel entities configured — nothing to show.
          </div>
        </ha-card>
      `;const s=function(t,e,i){if("ice"===i)return"idle";if(!qt(t,e))return"idle";if(Ut(t,e))return"charging";const s=(kt(t,e.charging_status)||"").toLowerCase();return/schedul/.test(s)?"scheduled":/\bdone\b|complete|finished|good_to_go/.test(s)?"done":/\bidle\b|discharg|error|fault/.test(s)?"idle":"scheduled"}(this.hass,t,i),n=this.warningItems(t),o=this.offlineText(t),a="ice"!==i&&qt(this.hass,t);if("polestar"===this.config.layout)return this.renderPolestar(t,i,s,a,n);const r=n.filter(t=>!t.service),l=n.filter(t=>t.service),c="ice"!==i&&Ut(this.hass,t),d=this.headerMain(i,s),h=this.headerSub1(i,s),p=this.headerSub2(i,s),u=function(t,e,i,s){if("ice"===s){const i="locked"===kt(t,e.lock);return e.lock&&Mt(t,e)&&!i?"unlocked":i?"locked":""}const n="locked"===kt(t,e.lock),o=(Ct(t,e.battery)??0)>=100;return e.lock&&Mt(t,e)&&!n?"unlocked":"scheduled"===i?o&&n?"locked":"scheduled":"charging"===i?"charging":n?"locked":""}(this.hass,t,s,i),g=this.isDriving()?Kt(this.config.labels,"in_use"):u?Kt(this.config.labels,u):"",m=this.openingsText(t,2),f="charging"===s?this.chargingTimeLeft():"scheduled"===s?this.scheduleStartText():null,v="charging"===s&&[this.chargingType(),this.chargingPower()].filter(Boolean).join(" ")||null,b="%"===d.unit?this.chargeTarget(a,i):null,{style:y,frames:x,overhead:w,drawn:k,road:_}=this.carImageStyle(a),S=this.hass.themes?.darkMode??!0,C=this.effectiveBackground(S),A=C?se.isLightHexColor(C):null,q=A??!S?"theme-text":"",I="ice"===i?t.distance_to_empty_tank:this.rangeFirst&&"hybrid"!==i?t.distance_to_empty_battery:"scheduled"===s||this.appHeader?t.battery:t.distance_to_empty_battery,U=h?"lightning"===h.icon?t.distance_to_empty_battery:"none"===h.icon?t.battery:t.fuel_amount:void 0,E="idle"===s||"done"===s?t.lock:t.charging_status||t.charging_connection_status,M=A??!S,B=(C?`background:${C};`:"")+(C?`--volvo-controls-auto:color-mix(in srgb, ${C} 90%, ${M?"black":"white"});`:"")+(C&&M?`--volvo-tile-auto:color-mix(in srgb, ${C} 30%, white);`:"")+`--volvo-accent-color:${this.accentColor()};`+(this.config.fontFamily?`--volvo-font-family:${this.config.fontFamily};`:"");return F`
      <ha-card class=${M?"light":""} style=${B}>
        <div class="volvo-card ${!1===this.config.show_actions?"":"clickable"}" @click=${this.openActions}>
          ${c&&!w?this.renderPulse():Z}
          <div
            class="car-image"
            style=${`background:${y.background};margin-left:${y.marginLeft};margin-top:${y.marginTop};margin-bottom:${y.marginBottom};`}
          ></div>
          ${x?this.renderClimateFrames(x):Z}
          ${_?F`<div class="road ${k?"":"volvo"}" aria-hidden="true">${[-1.5,-.5,.5].map(t=>F`<div class="lane ${t<-1?"outer":""}" style=${`--at:${t}`}></div>`)}</div>`:Z}
          ${k?F`<div class="drawn-top ${_?"on-road":""}">${this.renderPsCar(t,!0,!0)}</div>`:Z}
          ${a&&!w?this.renderCable():Z}
          <div class="header ${q}">
            ${e?F`<div class="vehicle-name">${e}</div>`:Z}
            <div class="row main-row" @click=${this.moreInfoStop(I)}>
              <span class="main-value"
                >${d.value.toLocaleString(this.locale)}<span class="main-unit"> ${d.unit}</span></span
              >
              ${null!==b?F`<span class="main-target" @click=${this.moreInfoStop(t.target_soc)}>→ ${b}%</span>`:Z}
            </div>
            ${h?F`
                  <div class="row sub-row" @click=${this.moreInfoStop(U)}>
                    ${"lightning"===h.icon?this.renderLightningIcon():"none"===h.icon?Z:F`<ha-icon icon=${h.icon}></ha-icon>`}
                    <span class="sub-value ${"none"===h.icon?"sub-value-plain":""}">${h.value}</span>
                    ${h.label?F`<span class="sub-label">${h.label}</span>`:Z}
                  </div>
                `:Z}
            ${p?F`<div class="row sub-row-2" @click=${this.moreInfoStop(t.distance_to_empty_tank)}>${p}</div>`:Z}
            ${o?F`<div class="row offline-row" @click=${this.moreInfoStop(t.connection??t.online)}>
                  <ha-icon icon="mdi:cloud-off-outline"></ha-icon><span>${o}</span>
                </div>`:Z}
          </div>
          ${this.renderTopChips(t,r)}
          ${g||m?F`<div class="status ${q}">
                ${m?F`<div class="status-open">${m}</div>`:Z}
                ${g?F`<span @click=${this.moreInfoStop(E)}>${g}</span>`:Z}
                ${v?F`<span @click=${this.moreInfoStop(t.charging_power)}> · ${v}</span>`:Z}
              </div>`:Z}
          ${f?F`<div class="status-right ${q}" @click=${this.moreInfoStop(t.charging_time_left)}>${f}</div>`:Z}
          ${this.actionsOpen?this.renderActionsDialog(t,S):Z}
          ${this.renderConfirmHint()}
        </div>
        <div class="sr-only" aria-live="polite">${this.announcement}</div>
        ${this.warningsOpen&&r.length>1?this.renderWarningList(r):Z}
        ${this.config.controls?this.renderControls(t,i,s,a,this.renderMaintenanceBanner(l)):this.renderMaintenanceBanner(l)}
        ${t.location_address?this.renderAddress(t):Z}
      </ha-card>
    `}offlineText(t){if(this.isDriving())return null;const e=t=>Kt(this.config.labels,t),i=_t(this.hass,t.connection,"offline_since")??_t(this.hass,t.online,"last_seen");if(!("off"===kt(this.hass,t.online)||!!_t(this.hass,t.connection,"offline_since")))return null;const s=Date.parse("string"==typeof i?i:"");if(!Number.isFinite(s))return e("offline");const n=Math.max(0,Math.round((Date.now()-s)/6e4)),o=n<60?`${n} ${Tt(this.config.labels,n,this.hass.locale?.language??"en")} ${e("ago")}`:n<2880?`${Math.round(n/60)} h ${e("ago")}`:new Date(s).toLocaleDateString(this.hass.locale?.language,{day:"numeric",month:"short"});return`${e("offline")} · ${e("last_seen")} ${o}`}renderTopChips(t,e){const i=!!t.air_purification&&"on"===kt(this.hass,t.air_purification)?Ct(this.hass,t.air_quality):void 0;if(!e.length&&void 0===i)return Z;const s=_t(this.hass,t.air_quality,"unit_of_measurement")??"";return F`<div class="top-chips">
      ${e.length?this.renderWarningChip(e):Z}
      ${void 0!==i?F`<button class="info-chip" @click=${this.moreInfoStop(t.air_quality)}>
            <ha-icon icon="mdi:air-filter"></ha-icon><span>${Kt(this.config.labels,"air_quality")} ${Math.round(i)} ${s}</span>
          </button>`:Z}
    </div>`}openingWarns(t,e,i){if(this.isDriving())return!1;if((!i||ce.has(i))&&"locked"===kt(this.hass,t.lock))return!0;if("charge_port"===i&&qt(this.hass,t))return!1;const s=Date.parse(this.hass.states[e]?.last_changed??"");return Number.isFinite(s)&&Date.now()-s>=6e5}openingsText(t,e=1){const i=t=>Kt(this.config.labels,t),s=this.psOpenRoles(t);if(!s.length)return"";const n=de.every(t=>s.includes(t)),o=n?[i("all_windows"),...s.filter(t=>!de.includes(t)).map(t=>i(he(t)))]:s.map(t=>i(he(t))),a=o.slice(0,e),r=a.map((t,e)=>e?t.charAt(0).toLocaleLowerCase(this.locale)+t.slice(1):t).join(", "),l=o.length-a.length;return`${r} ${i("open")}${l?` +${l}`:""}`}warningItems(t){const e=t=>Kt(this.config.labels,t),i=t=>!!t&&"on"===kt(this.hass,t),s=le.filter(([e])=>t[e]),n=[];for(const i of t.warnings??[]){if(!ie(this.hass,i))continue;const o=this.hass.entities?.[i]?.translation_key;if(("any_door_open"===o||i===t.hood||i===t.tailgate)&&(s.length||!this.openingWarns(t,i)))continue;let a=ee(this.hass,i);if("service_warning"===o||"service_required"===o){const{overdue:s,detail:o}=this.serviceDue(t);a=e(s?"maintenance_overdue":"maintenance_due"),n.push({text:o?`${a} · ${o}`:a,entity:i,service:!0,detail:o});continue}i!==t.tyre_warning&&"tyre_warning"!==o||(a+=this.tyreDetail(t,i)),"light_warning"!==o&&"light_failure"!==o||(a+=this.lightDetail(i)),n.push({text:a,entity:i})}for(const[o,a]of s){const s=t[o];i(s)&&this.openingWarns(t,s,o)&&n.push({text:`${e(a)} ${e("open")}`,entity:s})}null!==this.climateFailedAt&&n.push({text:e("climate_failed_warning"),entity:t.climatisation??t.climate_active});const o=Date.parse(kt(this.hass,t.charging_error)??"");return Number.isFinite(o)&&Date.now()-o<864e5&&n.push({text:e("charging_error"),entity:t.charging_error}),n}tyreDetail(t,e){const i=t=>Kt(this.config.labels,t),s=this.hass.states[e]?.attributes??{},n=[["front_left","fl"],["front_right","fr"],["rear_left","rl"],["rear_right","rr"]].flatMap(([e,n])=>{const o=s[`${e}_warning`];if("low"!==o&&"very_low"!==o&&"high"!==o)return[];const a=t[`tyre_pressure_${n}`],r=Number(s[`${e}_pressure_kpa`]),l=Ct(this.hass,a),c=void 0!==l?`${Math.round(l)} ${_t(this.hass,a,"unit_of_measurement")??""}`.trim():Number.isFinite(r)&&r>0?`${Math.round(r)} kPa`:"";return[`${i(`tyre_${n}`)} ${i(`tyre_${o}`)}${c?` (${c})`:""}`]});return n.length?` · ${n.join(", ")}`:""}lightDetail(t){const e=this.hass.states[t]?.attributes??{},i=Object.entries(e).filter(([,t])=>"failure"===t).map(([t])=>{const e=t.replace(/_/g," ").trim().toLowerCase();return e.charAt(0).toUpperCase()+e.slice(1)});if(!i.length)return"";return` · ${i.slice(0,2).join(", ")}${i.length>2?" +"+(i.length-2):""}`}serviceDue(t){const e=Ct(this.hass,t.days_to_service),i=Ct(this.hass,t.distance_to_service);if(void 0!==e&&Math.round(e)<=0||void 0!==i&&Math.round(i)<=0)return{overdue:!0,detail:""};const s=[];return void 0!==e&&s.push(`${this.int(e)} ${Kt(this.config.labels,"days")}`),void 0!==i&&s.push(`${this.int(i)} ${Et(this.hass,t.distance_to_service)}`),{overdue:!1,detail:s.join(" · ")}}dismissKey(t){return`${t.entity}@${t.entity?this.hass.states[t.entity]?.last_changed??"":""}`}renderMaintenanceBanner(t){const e=t.filter(t=>!this.dismissed.includes(this.dismissKey(t)));if(!e.length)return Z;const i=t=>Kt(this.config.labels,t),s=e=>i=>{i.stopPropagation();const s=new Set(t.map(t=>this.dismissKey(t)));this.dismissed=[...this.dismissed.filter(t=>s.has(t)),this.dismissKey(e)];try{localStorage.setItem(re,JSON.stringify(this.dismissed))}catch{}};return F`${e.map(t=>F`<div class="maint-banner" role="button" tabindex="0" @click=${()=>this.moreInfo(t.entity)}>
        <div class="maint-text">
          <div class="maint-title">${i(t.detail?"maintenance_due":"maintenance_overdue")}</div>
          ${t.detail?F`<div class="maint-sub">${t.detail}</div>`:Z}
        </div>
        <button class="maint-close" aria-label=${i("dismiss")} title=${i("dismiss")} @click=${s(t)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" /></svg>
        </button>
      </div>`)}`}renderWarningChip(t){const e=1===t.length?t[0].text:`${t.length} ${Kt(this.config.labels,"warnings")}`;return F`<button class="warning-chip" title=${e} @click=${e=>{e.stopPropagation(),1===t.length?this.moreInfo(t[0].entity):this.warningsOpen=!this.warningsOpen}}>
      <ha-icon icon="mdi:alert-circle-outline"></ha-icon><span>${e}</span>
    </button>`}renderWarningList(t){return F`<div class="warning-list">
      ${t.map(t=>F`<button class="chip warning" @click=${()=>this.moreInfo(t.entity)}>${t.text}</button>`)}
    </div>`}openActions(t){t.stopPropagation(),!1!==this.config.show_actions&&(this.actionsOpen=!0)}moreInfoStop(t){return e=>{t&&(e.stopPropagation(),this.moreInfo(t))}}closeActions(){this.actionsOpen=!1}async withPending(t,e){this.hass.states[t]&&(this.announcement=`${ee(this.hass,t)}…`);const i=this.confirmedLabel;this.confirmedLabel="";const s=t=>Kt(this.config.labels,t),n=(t,e,s=0)=>{window.clearTimeout(this.feedbackTimer),this.feedback={text:t,tone:e,since:o,what:i},this.announcement=t,s&&(this.feedbackTimer=window.setTimeout(()=>this.feedback=null,s))},o=Date.now();i&&n(`${s("sending")}: ${i}`,"sending");const a=new Set(this.pendingIds);a.add(t),this.pendingIds=a;try{await e(),i&&n(`${s("sent")}: ${i}`,"ok",4e3)}catch(t){const e=function(t){const e="object"==typeof t&&t&&"message"in t?String(t.message??""):"",i=/\(([^()]+)\)\s*$/.exec(e);return(i?i[1]:e).trim().slice(0,80)}(t);throw i&&n(`${s("not_sent")}: ${i}${e?` · ${e}`:""}`,"fail",8e3),t}finally{const e=450-(Date.now()-o);e>0&&await new Promise(t=>setTimeout(t,e));const i=new Set(this.pendingIds);i.delete(t),this.pendingIds=i}}callLock(t){const e=this.ents.lock;e&&this.confirm(t?"lock":"unlock",Kt(this.config.labels,t?"lock":"unlock"))&&(this.withPending(e,()=>this.hass.callService("lock",t?"lock":"unlock",{entity_id:e})),this.closeActions())}pressButton(t){t&&this.withPending(t,()=>this.hass.callService("button","press",{entity_id:t}))}runExtra(t){if(this.arm(`extra:${t.id}`,t.text))if("press"!==t.kind){if("switch"===t.kind){const e="on"===kt(this.hass,t.id);return void this.withPending(t.id,()=>this.hass.callService("switch",e?"turn_off":"turn_on",{entity_id:t.id}))}t.id.startsWith("lock.")?this.withPending(t.id,()=>this.hass.callService("lock","unlock",{entity_id:t.id})):this.pressButton(t.id)}else this.pressButton(t.id)}setClimate(t){const{start_climatisation:e,stop_climatisation:i,climatisation:s}=this.ents;this.stoppingClimate=!t;const n=s??(t?e:i);if(!n)return;const o=s?()=>this.hass.callService("switch",t?"turn_on":"turn_off",{entity_id:s}):()=>this.hass.callService("button","press",{entity_id:n});this.withPending(n,o).catch(()=>{t&&this.failClimate(Date.now())}),s||(this.climateOn=t)}onClimateControl(t){const e=t=>Kt(this.config.labels,t);if(t){if(!this.arm("climate",e("stop_climate")))return;return this.resetClimateStart(),void this.setClimate(!1)}this.arm("climate",e("start_climate"))&&(this.resetClimateStart(),this.setClimate(!0))}isDriving(){const t=this.ents,e=kt(this.hass,t.in_use);return"on"===e||"off"===e?"on"===e:"driving"===kt(this.hass,t.usage_mode)}climateRequested(t){return t.climatisation?"on"===kt(this.hass,t.climatisation):this.climateOn}climateIsOn(t){const e=kt(this.hass,t.climate_active);return"on"===e||"off"!==e&&this.climateRequested(t)}climateStarting(t){return this.climateRequested(t)&&"off"===kt(this.hass,t.climate_active)}climateSending(t){return[t.climatisation,t.start_climatisation,t.stop_climatisation].some(t=>!!t&&this.pendingIds.has(t))}climatePhase(t){return this.climateIsOn(t)?"on":null!==this.climateFailedAt?"failed":null!==this.startAttemptAt||this.climateStarting(t)||this.climateSending(t)?"starting":"off"}trackClimateStart(){if(!this.hass||!this.config)return;const t=this.ents,e=Date.now();this.climateIsOn(t)?(this.startAttemptAt=null,this.climateFailedAt=null):null!==this.climateFailedAt?e-this.climateFailedAt>oe&&(this.climateFailedAt=null):this.climateStarting(t)||this.climateSending(t)&&!this.stoppingClimate?(this.startAttemptAt??=e,this.lastTryingAt=e,e-this.startAttemptAt>ne&&this.failClimate(e)):null!==this.startAttemptAt&&e-this.lastTryingAt>9e4&&this.failClimate(e),this.scheduleClimateCheck(e)}failClimate(t){this.startAttemptAt=null,this.climateFailedAt=t,this.announcement=Kt(this.config.labels,"climate_failed_warning")}scheduleClimateCheck(t){clearTimeout(this.climateTimer);const e=null!==this.climateFailedAt?this.climateFailedAt+oe:null!==this.startAttemptAt?Math.min(this.startAttemptAt+ne,this.lastTryingAt+9e4):void 0;void 0!==e&&(this.climateTimer=setTimeout(()=>{this.trackClimateStart(),this.requestUpdate()},Math.max(1e3,e-t+250)))}resetClimateStart(){this.startAttemptAt=null,this.climateFailedAt=null,clearTimeout(this.climateTimer)}willUpdate(){this.trackClimateStart()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.climateTimer)}confirm(t,e){return this.arm(t,e)}arm(t,e=""){return this.armed===t?(this.confirmedLabel=this.armedLabel,this.disarm(),!0):(window.clearTimeout(this.feedbackTimer),this.feedback=null,this.armed=t,this.armedLabel=e,this.announcement=this.confirmText(),window.clearTimeout(this.armTimer),this.armTimer=window.setTimeout(()=>this.disarm(),4e3),!1)}disarm(){window.clearTimeout(this.armTimer),this.armed=null}moreInfo(t){t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}numberAttrs(t){if(!t)return null;const e=this.hass.states[t];if(!e)return null;const i=this.sliderDraft[t]??parseFloat(e.state);if(Number.isNaN(i))return null;const s=e.attributes||{};return{value:i,min:s.min??0,max:s.max??100,step:s.step??1}}onSliderInput(t,e){const i=Number(e.target.value);this.sliderDraft={...this.sliderDraft,[t]:i}}onSliderChange(t,e){const i=Number(e.target.value);this.hass.callService("number","set_value",{entity_id:t,value:i})}renderSliderRow(t,e,i){const s=this.numberAttrs(t);return t&&s?F`
      <div class="ctl-slider-row">
        <div class="ctl-slider-label">${e}</div>
        <input
          class="ctl-slider"
          type="range"
          min=${s.min}
          max=${s.max}
          step=${s.step}
          .value=${String(s.value)}
          @input=${e=>this.onSliderInput(t,e)}
          @change=${e=>this.onSliderChange(t,e)}
        />
        <div class="ctl-slider-value">${At(s.value)}${i}</div>
      </div>
    `:Z}onLockControl(t){const e=t=>Kt(this.config.labels,t);if(!this.arm(t?"unlock":"lock",e(t?"unlock":"lock")))return;const i=this.ents.lock;i&&this.withPending(i,()=>this.hass.callService("lock",t?"unlock":"lock",{entity_id:i}))}onEngineControl(t){const{start_engine:e,stop_engine:i}=this.ents,s=t=>Kt(this.config.labels,t);if(t){if(!this.arm("stop",s("stop_car")))return;this.pressButton(i)}else this.arm("start",s("start_car"))&&this.pressButton(e)}setCharging(t,e,i){const s=t=>Kt(this.config.labels,t);this.confirm("charging:"+(e?"on":"off"),i??s(e?"start_charging":"stop_charging"))&&this.withPending(t,()=>this.hass.callService("switch",e?"turn_on":"turn_off",{entity_id:t}))}setSchedule(t,e){const i=t=>Kt(this.config.labels,t);this.confirm("schedule",`${i("charge_schedule")} ${i(e?"on":"off")}`)&&this.withPending(t,()=>this.hass.callService("switch",e?"turn_on":"turn_off",{entity_id:t}))}renderSwitch(t,e,i,s,n){return F`<span class="switch-wrap ${this.armed===i?"armed":""} ${this.pendingIds.has(t)?"pending":""}">
      <ha-switch
        .checked=${e}
        aria-label=${s}
        @change=${t=>{t.target.checked=e,n()}}
      ></ha-switch>
    </span>`}renderScheduleRow(t,e){const i=t=>Kt(this.config.labels,t),s="on"===kt(this.hass,e),n=this.psScheduleText(t);return F`<div class="ctl-row">
      <div class="ctl-row-label">
        <div>${i("charge_schedule")}</div>
        ${n?F`<div class="ctl-row-sub">${n}</div>`:Z}
      </div>
      ${this.renderSwitch(e,s,"schedule",i("charge_schedule"),()=>this.setSchedule(e,!s))}
    </div>`}renderClimatePanel(t,e,i,s){const n=t=>Kt(this.config.labels,t),o=t.air_purification;return F`<div class="charge-settings climate-panel">
      <div class="ctl-more charge-buttons">
        <button
          class="chip ${"climate"===this.armed?"armed":""} ${i?"pending":""}"
          @click=${()=>this.onClimateControl(e)}
        >
          ${n(e?"stop_climate":"start_climate")}
        </button>
        <button
          class="chip ${"purify"===this.armed?"armed":""} ${this.pendingIds.has(o)?"pending":""}"
          @click=${()=>this.confirm("purify",n(s?"stop_purifying":"purify_air"))&&void this.withPending(o,()=>this.hass.callService("switch",s?"turn_off":"turn_on",{entity_id:o}))}
        >
          ${n(s?"stop_purifying":"purify_air")}
        </button>
      </div>
    </div>`}renderChargingButtons(t,e){const i=t=>Kt(this.config.labels,t),s=(e,i)=>F`<button
      class="chip ${this.armed==="charging:"+(e?"on":"off")?"armed":""} ${this.pendingIds.has(t)?"pending":""}"
      @click=${()=>this.setCharging(t,e,i)}
    >
      ${i}
    </button>`;return F`<div class="ctl-more charge-buttons">
      ${e?s(!0,i("override_schedule")):Z} ${s(!1,i("stop_charging"))}
    </div>`}renderControls(t,e,i,s,n=Z){const o=t=>Kt(this.config.labels,t),a="locked"===kt(this.hass,t.lock),r=!!(t.start_climatisation||t.stop_climatisation||t.climatisation),l=this.climatePhase(t),c="on"===l,d="starting"===l,h=c||d,p=this.isPurifying(t),u=!(!t.start_engine&&!t.stop_engine),g="on"===(m=kt(this.hass,t.engine_status))||"running"===m||"starting"===m;var m;const f=(...t)=>t.some(t=>t&&this.pendingIds.has(t)),v=f(t.lock),b=this.climateSending(t),y=d||b,x=f(t.start_engine,t.stop_engine),w=t=>!!t&&!!this.hass.states[t]&&"unavailable"!==this.hass.states[t].state,k=w(t.charging_switch)&&s?t.charging_switch:void 0,_=w(t.charge_schedule)?t.charge_schedule:void 0,S=!!(t.target_soc||t.charge_current_limit||k||_),C=r&&w(t.air_purification),A=this.extraActions(t).filter(e=>!(C&&e.id===t.air_purification)),q=c?this.timeLeftText(t.climate_time_left):null,I=q?`${o("climate_running")} · ${q}`:o("climate_running");let U="";if("ice"!==e)if("charging"===i){const t=this.chargeDoneAt();U=t?`${o("charge_done_at")} ${t}`:Kt(this.config.labels,"charging")}else U="done"===i?o("done"):"scheduled"===i&&this.scheduleStartText()?this.scheduleStartText():o(s?"charge_plugged_in":"charge_not_plugged_in");return F`
      <div class="controls">
        ${t.lock?F`<button
              class="ctl ${"unlock"===this.armed||"lock"===this.armed?"armed":""} ${v?"pending":""} ${a?"":"on"}"
              title=${o(a?"unlock":"lock")}
              aria-label=${o(a?"unlock":"lock")}
              @click=${()=>this.onLockControl(a)}
            >
              ${this.renderIcon(a?Bt:Ht)}
            </button>`:Z}
        ${r?F`<button
              class="ctl ${"climate"===this.armed?"armed":""} ${y?"pending":""} ${d?"starting":""}"
              title=${o("climate")}
              aria-label=${o("climate")}
              @click=${()=>this.onClimateControl(h)}
            >
              ${this.renderIcon(zt,c?"spin":"",c)}
            </button>`:Z}
        ${u?F`<button
              class="ctl ${g?"on":""} ${"start"===this.armed||"stop"===this.armed?"armed":""} ${x?"pending":""}"
              title=${o(g?"stop_car":"start_car")}
              aria-label=${o(g?"stop_car":"start_car")}
              @click=${()=>this.onEngineControl(g)}
            >
              ${this.renderStrokeIcon('<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>')}
            </button>`:Z}
        ${A.length?F`<button
              class="ctl ${this.moreOpen?"open":""}"
              title=${o("more")}
              aria-label=${o("more")}
              @click=${()=>this.moreOpen=!this.moreOpen}
            >
              ${this.renderStrokeIcon('<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>')}
            </button>`:Z}
      </div>
      ${this.moreOpen&&A.length?F`<div class="ctl-more">
            ${A.map(t=>F`<button
                  class="chip ${this.pendingIds.has(t.id)?"pending":""} ${this.armed===`extra:${t.id}`?"armed":""}"
                  @click=${()=>this.runExtra(t)}
                >
                  ${t.text}
                </button>`)}
          </div>`:Z}
      ${n}
      <div class="tiles">
        ${"ice"!==e?F`<div
              class="tile"
              @click=${()=>{if(!S)return this.moreInfo(t.charging_status||t.battery);this.chargeSettingsOpen=!this.chargeSettingsOpen,this.chargeSettingsOpen&&(this.climatePanelOpen=!1)}}
            >
              ${this.renderIcon(Vt)}
              <div class="tile-title">${o("charge")}</div>
              <div class="tile-sub">${U}</div>
            </div>`:Z}
        ${r?F`<div
              class="tile ${c||p?"on":""}"
              @click=${()=>{if(!C)return this.onClimateControl(h);this.climatePanelOpen=!this.climatePanelOpen,this.climatePanelOpen&&(this.chargeSettingsOpen=!1)}}
            >
              ${this.renderIcon(zt,c||p?"spin":"",c||p)}
              <div class="tile-title">${o("climate")}</div>
              <div class="tile-sub">
                ${c?b?o("climate_stopping"):I:o(y?"climate_starting":"failed"===l?"climate_failed":p?"purifying":"climate_not_running")}
              </div>
            </div>`:Z}
      </div>
      ${this.chargeSettingsOpen&&S?F`<div class="charge-settings">
            ${this.renderSliderRow(t.target_soc,o("target_soc"),"%")}
            ${this.renderSliderRow(t.charge_current_limit,o("charge_current_limit"),"A")}
            ${_?this.renderScheduleRow(t,_):Z}
            ${k?this.renderChargingButtons(k,!!_&&"on"===kt(this.hass,_)):Z}
          </div>`:Z}
      ${this.climatePanelOpen&&C?this.renderClimatePanel(t,h,y,p):Z}
    `}extraActions(t){const e=t=>Kt(this.config.labels,t);return[{id:t.flash,text:e("flash"),kind:"press"},{id:t.honk,text:e("honk"),kind:"press"},{id:t.honk_flash,text:e("honk_flash"),kind:"press"},{id:t.lock_reduced,text:e("lock_reduced"),kind:"press"},{id:t.unlock_boot,text:e("unlock_boot"),kind:"unlock"},{id:t.open_boot,text:e("open_boot"),kind:"press",confirm:!0},{id:t.close_boot,text:e("close_boot"),kind:"press",confirm:!0},{id:t.open_windows,text:e("open_windows"),kind:"press",confirm:!0},{id:t.close_windows,text:e("close_windows"),kind:"press",confirm:!0},{id:t.open_sunroof,text:e("open_sunroof"),kind:"press",confirm:!0},{id:t.close_sunroof,text:e("close_sunroof"),kind:"press",confirm:!0},{id:t.air_purification,text:e("purify_air"),kind:"switch"}].filter(t=>{const e=t.id?this.hass.states[t.id]?.state:void 0;return void 0!==e&&"unavailable"!==e})}psPicture(){const t=this.config.images?.views?.parked??"exterior_top_transparent";if(/^(https?:)?\/|^data:/.test(t))return t;const e=_t(this.hass,this.carImagesEntity,t);return"string"==typeof e?e:void 0}psNumeral(){return/(\d+)\D*$/.exec(this.model??"")?.[1]??""}psOpenRoles(t){return le.filter(([e])=>"on"===kt(this.hass,t[e])).map(([t])=>t)}drawsOpenings(){return!(!1===this.config.images?.show_openings||!this.drawsCar())&&this.psOpenRoles(this.ents).length>0}drawsCar(){return/polestar\s*2\b/i.test(this.model??"")&&!!this.topPicture()}topPicture(){const t=_t(this.hass,this.carImagesEntity,"exterior_top_transparent");return"string"==typeof t?t:void 0}renderPsCar(t,e=!1,i=!1){const s=i?this.topPicture():this.psPicture(),n=this.psNumeral(),o=!!s&&this.psLoaded===s,a=!o&&n?F`<div class="ps-numeral">${n}</div>`:Z;if(!s)return F`${a}`;const r=()=>this.psLoaded=s;if(!(i||/exterior_top/.test(this.config.images?.views?.parked??"exterior_top_transparent")))return F`${a}<img class=${o?"":"hidden"} src=${s} alt="" @load=${r} />`;const l=new Set(this.psOpenRoles(t)),c=/polestar\s*2\b/i.test(this.model??""),d=c&&!1!==this.config.images?.show_openings,h=c&&"ice"!==this.vehicleKind(t)&&qt(this.hass,t)?D`<path class="ps-cable" d="M 556 336 C 562 372 600 384 720 386"></path>
            <rect class="ps-plug" x="545" y="328" width="22" height="13" rx="4"></rect>`:Z,p=(t,e,i)=>D`<rect class="ps-open" x=${t} y=${i?113:328} width=${e} height="9" rx="4"
        transform=${`rotate(${i?-32:32} ${t} ${i?117:332})`}></rect>`,u=(t,e,i)=>D`<line class="ps-open-line" x1=${t} x2=${e} y1=${i?136:314} y2=${i?136:314}></line>`,g=d?D`
          ${l.has("door_fl")?p(318,100,!1):Z}
          ${l.has("door_fr")?p(318,100,!0):Z}
          ${l.has("door_rl")?p(425,95,!1):Z}
          ${l.has("door_rr")?p(425,95,!0):Z}
          ${l.has("window_fl")?u(330,410,!1):Z}
          ${l.has("window_fr")?u(330,410,!0):Z}
          ${l.has("window_rl")?u(435,505,!1):Z}
          ${l.has("window_rr")?u(435,505,!0):Z}
          ${l.has("tailgate")?D`<path class="ps-open-area" d="M 540 151 L 612 149 Q 657 152 659 225 Q 657 298 612 301 L 540 299 Q 533 225 540 151 Z"></path>`:Z}
          ${l.has("hood")?D`<path class="ps-open-area" d="M 268 141 Q 248 225 268 309 L 168 312 Q 122 302 126 225 Q 122 148 168 138 Z"></path>`:Z}`:Z;return F`${a}<svg
        class=${o?"":"hidden"}
        viewBox="25 95 400 600"
        role="img"
        aria-label=${this.model??""}
        style=${e?"":"height:270px"}
      >
        <g transform="translate(450 0) rotate(90)">
          <image href=${s} x="0" y="0" width="800" height="450" @load=${r}></image>
          ${h}${g}
        </g>
      </svg>`}psStatus(t,e,i){const s=t=>Kt(this.config.labels,t);if(this.isDriving())return s("in_use");if("on"===this.climatePhase(t)){const e=Ct(this.hass,t.climate_target_temperature)??22,i=Ct(this.hass,t.exterior_temperature),n=_t(this.hass,t.climate_target_temperature,"unit_of_measurement")??"°C";return`${s(void 0!==i&&i<e?"heating_to":"cooling_to")} ${At(e)}${n}`}if(this.isPurifying(t))return s("purifying");if("charging"===e){const t=this.chargeDoneAt();return t?`${s("charging")} · ${s("charge_done_at").toLowerCase()} ${t}`:s("charging")}return"done"===e?s("charging_done"):"scheduled"===e?this.scheduleStartText()??s("scheduled"):s(i?"charge_plugged_in":"ready_to_use")}psScheduleText(t){const e=t=>{const e=kt(this.hass,t);return e&&/^\d{1,2}:\d{2}/.test(e)?e.slice(0,5):""},i=e(t.charge_schedule_start),s=e(t.charge_schedule_end);return i&&s?`${i}–${s}`:i}psPlace(t){const e=kt(this.hass,t.location_address);if(e&&"unknown"!==e&&"unavailable"!==e)return e;const i=kt(this.hass,t.location);return i&&"unknown"!==i&&"unavailable"!==i?"home"===i?this.hass.states["zone.home"]?.attributes?.friendly_name??"Home":"not_home"===i?"Away":i:""}psOutside(t){const e=Ct(this.hass,t.exterior_temperature);return void 0===e?"":`${At(e)}${_t(this.hass,t.exterior_temperature,"unit_of_measurement")??"°C"}`}isPurifying(t){return!!t.air_purification&&"on"===kt(this.hass,t.air_purification)}psOpen(t){if("climate"===t){const t=this.ents;this.psTab=this.isPurifying(t)&&"off"===this.climatePhase(t)?"air":"climate"}this.disarm(),this.psMenu=null,this.psWindows=!1,this.psDialog=null,this.psPage=t}renderPolestar(t,e,i,s,n){const o=this.hass.themes?.darkMode??!0,a=this.effectiveBackground(o),r=(a?se.isLightHexColor(a):null)??!o,l=this.accentColor(),c=(a?`--volvo-ps-background:${a};`:"")+(a?`--volvo-ps-tile:color-mix(in srgb, ${a} 88%, ${r?"black":"white"});`:"")+(l?`--volvo-accent-color:${l};`:"")+(this.config.fontFamily?`--volvo-font-family:${this.config.fontFamily};`:""),d=this.psPage;return F`
      <ha-card class="ps ${r?"light":""}" style=${c}>
        ${"exterior"===d?this.renderPsExterior(t):"charge"===d?this.renderPsCharge(t,e,i,s):"climate"===d?this.renderPsClimate(t):"location"===d?this.renderPsLocation(t):"car"===d?this.renderPsCarPage(t,n):this.renderPsHome(t,e,i,s,n)}
        <div class="sr-only" aria-live="polite">${this.announcement}</div>
      </ha-card>
    `}renderPsHome(t,e,i,s,n){const o=t=>Kt(this.config.labels,t),a=Ct(this.hass,t.battery),r=Ct(this.hass,t.distance_to_empty_battery),l=Ct(this.hass,t.target_soc),c="charging"===i,d="locked"===kt(this.hass,t.lock),h=this.psOpenRoles(t).some(t=>ce.has(t)),p=h?this.openingsText(t):"",u=this.climatePhase(t),g="starting"===u&&this.climateStarting(t),m="on"===u?this.timeLeftText(t.climate_time_left)??o("climate_running"):g?o("initializing"):"starting"===u?o("climate_starting").replace("…",""):"failed"===u?o("climate_failed"):this.isPurifying(t)?o("purifying"):o("climate_not_running");let f;if(c){const t=this.chargeDoneAt();f=t?`${o("charge_done_at")} ${t}`:o("charging")}else f="scheduled"===i&&this.scheduleStartText()?this.scheduleStartText():void 0!==l?`${At(l)}% ${o("limit")}`:o(s?"charge_plugged_in":"charge_not_plugged_in");const v=!!(t.start_climatisation||t.stop_climatisation||t.climatisation),b=(t,e,i,s,n,o=Z)=>F`<button class="ps-tile ${s?"active":""}" @click=${()=>this.psOpen(t)} aria-label=${`${e}: ${i}`}>
      <div class="ps-tile-title">${e}</div>
      <div class="ps-tile-value">${i}</div>
      <span class="ps-dots" aria-hidden="true">···</span>
      <div class="ps-tile-icon">${n}${o}</div>
    </button>`,y=c?this.chargeDoneAt():null,x=c?this.chargingPower():null,w=[...y?[[o("done"),y,t.charging_time_left]]:[],...x?[[o("power"),x,t.charging_power]]:[]],k=this.psPlace(t).split(",")[0],_=this.psOutside(t);return F`
      <div class="ps-top">
        <div class="ps-stats" @click=${()=>this.moreInfo(t.battery)}>
          ${void 0!==a?F`<div class="ps-big ${c?"charging":""}">${At(a)}%</div>`:Z}
          ${void 0!==r?F`<div class="ps-big ${c?"charging":""}">${this.int(r)} ${Et(this.hass,t.distance_to_empty_battery)}</div>`:Z}
          ${void 0!==a?F`<div class="ps-bar">
                <div class="ps-fill ${c?"charging":""}" style=${`width:${Math.max(0,Math.min(100,a))}%`}></div>
                ${void 0!==l&&l<100?F`<div class="ps-limit" style=${`left:${l}%`}></div>`:Z}
              </div>`:Z}
          ${n.length?F`<div class="ps-chips">${this.renderTopChips(t,n)}</div>`:Z}
          <div
            class="ps-namebox"
            role="button"
            tabindex="0"
            @click=${t=>{t.stopPropagation(),this.psOpen("car")}}
          >
            ${w.length?w.map(([t,e,i])=>F`<div class="ps-fact" @click=${this.moreInfoStop(i)}>
                      <div class="ps-name">${t}</div>
                      <div class="ps-status">${e}</div>
                    </div>`):F`${this.config.name?F`<div class="ps-name">${this.config.name}</div>`:Z}
                  <div class="ps-status">${this.offlineText(t)??this.psStatus(t,i,s)}</div>`}
          </div>
        </div>
        <div class="ps-car" @click=${()=>this.psOpen("exterior")}>
          ${this.isDriving()?F`<div class="road ps-road" aria-hidden="true">
                ${[-.5,.5].map(t=>F`<div class="lane" style=${`--at:${t}`}></div>`)}
              </div>`:Z}
          ${this.renderPsCar(t)}
        </div>
        ${this.renderConfirmHint()}
      </div>
      ${this.warningsOpen&&n.length>1?this.renderWarningList(n):Z}
      <div class="ps-tiles">
        ${t.lock?b("exterior",o("exterior"),p||o(d?"locked":"unlocked"),!d||h,this.renderIcon(d?Bt:Ht)):Z}
        ${v?b("climate",o("climate"),m,"on"===u||g||"off"===u&&this.isPurifying(t),"starting"!==u||g?this.renderIcon(zt):F`<div class="ps-spinner"></div>`):Z}
        ${"ice"!==e?b("charge",o("charge"),f,c,F`<div class="ps-ring">${this.renderIcon(Vt)}</div>`):Z}
        ${k||t.flash||t.location||t.location_address?b("location",o("location"),k||o("location_off"),!1,F`<ha-icon icon="mdi:car-light-high"></ha-icon>`,_?F`<span class="ps-corner">${_}</span>`:Z):Z}
      </div>
    `}renderPsHead(t){return F`<div class="ps-page-head">
      <button class="ps-back" aria-label=${Kt(this.config.labels,"back")} @click=${()=>{this.disarm(),this.psMenu=null,this.psWindows=!1,this.psDialog=null,this.psPage=null}}>←</button>
      <div class="ps-page-title">${t}</div>
      <span></span>
    </div>`}renderPsChips(t){return t.length?F`<div class="ps-chips-row">
      ${t.map(t=>F`<button
          class="ps-chip ${this.pendingIds.has(t.id)?"pending":""} ${this.armed===`extra:${t.id}`?"armed":""}"
          @click=${()=>this.runExtra(t)}
        >
          ${t.text}
        </button>`)}
    </div>`:Z}renderPsStepper(t,e){const i=this.numberAttrs(t);if(!t||!i)return Z;const s=e=>{const s=Math.max(i.min,Math.min(i.max,e));this.sliderDraft={...this.sliderDraft,[t]:s},this.hass.callService("number","set_value",{entity_id:t,value:s})};return F`<div class="ps-row">
      <button class="ps-step" aria-label="−" ?disabled=${i.value<=i.min} @click=${()=>s(i.value-i.step)}>−</button>
      <div>${At(i.value)}${e}</div>
      <button class="ps-step" aria-label="+" ?disabled=${i.value>=i.max} @click=${()=>s(i.value+i.step)}>+</button>
    </div>`}renderPsCharge(t,e,i,s){const n=t=>Kt(this.config.labels,t),o=Ct(this.hass,t.battery),a=Ct(this.hass,t.distance_to_empty_battery),r=Ct(this.hass,t.target_soc),l="charging"===i,c=n(s?"charge_plugged_in":"charge_not_plugged_in"),d="on"===kt(this.hass,t.charge_schedule),h=this.psScheduleText(t);return F`<div class="ps-page">
      ${this.renderPsHead(n("charge"))}
      <div class="ps-charge-block" @click=${()=>this.moreInfo(t.battery)}>
        <div class="ps-fill ${l?"charging":""}" style=${`width:${Math.max(0,Math.min(100,o??0))}%`}></div>
        ${void 0!==r&&r<100?F`<div class="ps-limit" style=${`left:${r}%`}></div>`:Z}
        <div class="ps-charge-text">
          ${void 0!==o?F`<div>${At(o)}%</div>`:Z}
          ${void 0!==a?F`<div>${this.int(a)} ${Et(this.hass,t.distance_to_empty_battery)}</div>`:Z}
        </div>
      </div>
      <div class="ps-page-body">
        <div class="ps-headline">${c}</div>
        <div class="ps-subline">${this.psStatus(t,i,s)}</div>
        ${l&&this.chargingPower()?F`<div class="ps-small">${[this.chargingType(),this.chargingPower()].filter(Boolean).join(" ")}</div>`:Z}
      </div>
      ${"ice"!==e&&(t.target_soc||t.charge_current_limit)?F`<div class="ps-section">${n("set_limits")}</div>
            ${this.renderPsStepper(t.target_soc,"%")} ${this.renderPsStepper(t.charge_current_limit," A")}`:Z}
      ${t.charge_schedule?F`<div class="ps-row plain">
            <div>
              <div>${n("schedule")}</div>
              ${h?F`<div class="ps-small">${h}</div>`:Z}
            </div>
            ${this.renderSwitch(t.charge_schedule,d,"schedule",n("schedule"),()=>this.setSchedule(t.charge_schedule,!d))}
          </div>`:Z}
      ${t.charging_switch&&s&&this.hass.states[t.charging_switch]&&"unavailable"!==this.hass.states[t.charging_switch].state?F`<div class="ps-bottom">
            ${this.renderPsBar("",n("stop_charging"),()=>this.setCharging(t.charging_switch,!1),this.pendingIds.has(t.charging_switch),d?[{text:n("override_schedule"),run:()=>this.setCharging(t.charging_switch,!0,n("override_schedule")),pending:this.pendingIds.has(t.charging_switch),armKey:"charging:on"}]:[],"bar","charging:off")}
          </div>`:Z}
      ${this.renderConfirmHint()}
    </div>`}renderPsBar(t,e,i,s,n,o,a=""){const r=this.psMenu===t&&n.length>0;return F`
      ${r?F`<div class="ps-options ${o}">
            ${n.map(t=>F`<button class="ps-option ${t.pending?"pending":""} ${t.armKey&&this.armed===t.armKey?"armed":""}" @click=${()=>{t.run(),t.armKey&&this.armed===t.armKey||(this.psMenu=null)}}>${t.text}</button>`)}
          </div>`:Z}
      <div class="ps-action-wrap">
        <button class="ps-action ${s?"pending":""} ${a&&this.armed===a?"armed":""}" @click=${i}>${e}</button>
        ${n.length?F`<button
              class="ps-chevron ${r?"open":""}"
              aria-label=${Kt(this.config.labels,"more_options")}
              aria-expanded=${r?"true":"false"}
              @click=${()=>this.psMenu=r?null:t}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" /></svg>
            </button>`:Z}
      </div>
    `}renderPsBootDialog(t){if("boot"!==this.psDialog||!t.unlock_boot)return Z;const e=t=>Kt(this.config.labels,t),i=t.unlock_boot;return F`<div class="ps-dialog-back" @click=${()=>this.psDialog=null}>
      <div class="ps-dialog" role="dialog" aria-modal="true" @click=${t=>t.stopPropagation()}>
        <div class="ps-dialog-title">${e("unlock_boot")}</div>
        <div class="ps-dialog-text">${e("unlock_boot_text")}</div>
        <button class="ps-dialog-btn primary" @click=${()=>{this.psDialog=null,this.confirmedLabel=e("unlock_boot"),this.withPending(i,()=>i.startsWith("lock.")?this.hass.callService("lock","unlock",{entity_id:i}):this.hass.callService("button","press",{entity_id:i}))}}>${e("unlock_boot")}</button>
        <button class="ps-dialog-btn" @click=${()=>this.psDialog=null}>${e("cancel")}</button>
      </div>
    </div>`}renderPsExterior(t){const e=t=>Kt(this.config.labels,t),i="locked"===kt(this.hass,t.lock),s=this.extraActions(t),n=t=>s.find(e=>e.id===t),o=n(t.open_windows),a=n(t.close_windows),r=[...t.lock?[{text:e("lock"),run:()=>this.callLock(!0),pending:this.pendingIds.has(t.lock),armKey:"lock"}]:[],...t.lock_reduced&&"unavailable"!==this.hass.states[t.lock_reduced]?.state?[{text:e("lock_reduced"),run:()=>this.confirm("lock_reduced",e("lock_reduced"))&&this.pressButton(t.lock_reduced),pending:this.pendingIds.has(t.lock_reduced),armKey:"lock_reduced"}]:[]],l=s.filter(e=>![t.flash,t.honk,t.honk_flash,t.air_purification,t.open_windows,t.close_windows,t.unlock_boot,t.lock_reduced].includes(e.id));return F`<div class="ps-page">
      ${this.renderPsHead(e("exterior"))}
      <div class="ps-hero">
        ${this.renderPsCar(t,!0)}
        ${t.unlock_boot&&"unavailable"!==this.hass.states[t.unlock_boot]?.state?F`<button class="ps-boot" aria-label=${e("unlock_boot")} @click=${()=>this.psDialog="boot"}>
              ${this.renderIcon("unlocked"===kt(this.hass,t.unlock_boot)?Ht:Bt)}
            </button>`:Z}
        ${this.renderConfirmHint()}
      </div>
      <div class="ps-page-body ps-split">
        <div>
          <div class="ps-headline">${e(i?"locked":"unlocked")}</div>
          <div class="ps-subline">${this.openingsText(t,3)||e("doors_closed")}</div>
        </div>
        ${o||a?F`<div class="ps-pill ${this.psWindows?"open":""}">
              ${this.psWindows?F`<!-- Like a car's window switch: up closes, down opens. -->
                    ${a?F`<button
                          class="ps-pill-btn ${this.armed===`extra:${a.id}`?"armed":""}"
                          aria-label=${e("close_windows")}
                          @click=${()=>this.runExtra(a)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" /></svg>
                        </button>`:Z}
                    ${o?F`<button
                          class="ps-pill-btn ${this.armed===`extra:${o.id}`?"armed":""}"
                          aria-label=${e("open_windows")}
                          @click=${()=>this.runExtra(o)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
                        </button>`:Z}`:Z}
              <button
                class="ps-pill-btn"
                aria-label=${e("windows")}
                aria-expanded=${this.psWindows?"true":"false"}
                @click=${()=>{this.disarm(),this.psWindows=!this.psWindows}}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17h16M6 17l3-8h9v8M9 9l-1 4h10" /></svg>
              </button>
            </div>`:Z}
      </div>
      ${this.renderPsChips(l)}
      <div class="ps-bottom">
        ${t.lock?this.renderPsBar("lock",e(i?"unlock":"lock"),()=>this.onLockControl(i),this.pendingIds.has(t.lock),r,"accent",i?"unlock":"lock"):Z}
      </div>
      ${this.renderPsBootDialog(t)}
    </div>`}psAirRating(t){const e=t=>Kt(this.config.labels,t);return e(t<=12?"aq_good":t<=35.4?"aq_moderate":t<=55.4?"aq_sensitive":t<=150.4?"aq_unhealthy":t<=250.4?"aq_very_unhealthy":"aq_hazardous")}renderPsClimate(t){const e=t=>Kt(this.config.labels,t),i=this.climatePhase(t),s="on"===i||"starting"===i,n=_t(this.hass,this.carImagesEntity,"interior_1")??_t(this.hass,this.carImagesEntity,"interior_2"),o=!(!t.air_quality&&!t.air_purification),a=o?this.psTab:"climate",r="on"===i?this.timeLeftText(t.climate_time_left)??e("climate_running"):"starting"===i?this.climateStarting(t)?e("initializing"):e("climate_starting"):"failed"===i?e("climate_failed"):this.isPurifying(t)?e("purifying"):e("climate_not_running"),l=this.psOutside(t),c=this.psPlace(t),d=Ct(this.hass,t.air_quality),h=t.air_quality?this.hass.states[t.air_quality]:void 0,p=h?new Date(h.last_updated??h.last_changed??""):void 0,u="on"===kt(this.hass,t.air_purification),g=o?F`<div class="ps-tabs" role="tablist">
          <button role="tab" aria-selected=${"climate"===a?"true":"false"} class=${"climate"===a?"on":""} @click=${()=>this.psTab="climate"}>
            ${e("climate")}
          </button>
          <button role="tab" aria-selected=${"air"===a?"true":"false"} class=${"air"===a?"on":""} @click=${()=>this.psTab="air"}>
            ${e("air_quality_tab")}
          </button>
        </div>`:Z,m=F`<div class="ps-page-body">
        <div class="ps-headline">${r}</div>
        ${"on"===i?F`<div class="ps-subline">${this.psStatus(t,"idle",!1)}</div>`:Z}
        ${l||c?F`<div class="ps-small">${[l,c].filter(Boolean).join(" · ")}</div>`:Z}
      </div>
      <div class="ps-bottom">
        ${this.renderPsBar(s?"":"climate",e(s?"stop":"start"),()=>this.onClimateControl(s),this.climateSending(t),[],"bar","climate")}
      </div>`,f=F`<div class="ps-page-body">
        ${u?F`<div class="ps-headline">${e("purifying")}</div>`:Z}
        <div class="ps-kv big">
          <div>${e("pm25")}</div>
          <div>
            ${void 0!==d?F`<div>${this.psAirRating(d)}</div>
                  <div class="ps-subline">${At(d)} ${_t(this.hass,t.air_quality,"unit_of_measurement")??"µg/m³"}</div>
                  ${p&&!Number.isNaN(p.getTime())?F`<div class="ps-small">(${e("at")} ${this.timeText(p)})</div>`:Z}`:F`<div class="ps-subline">—</div>`}
          </div>
        </div>
      </div>
      ${t.air_purification?F`<div class="ps-bottom">
            ${this.renderPsBar("",e(u?"stop":"start"),()=>this.confirm("purify",e(u?"stop_purifying":"purify_air"))&&void this.withPending(t.air_purification,()=>this.hass.callService("switch",u?"turn_off":"turn_on",{entity_id:t.air_purification})),this.pendingIds.has(t.air_purification),[],"bar","purify")}
          </div>`:Z}`;return F`<div class="ps-page">
      ${this.renderPsHead(e("climate"))}
      ${"string"==typeof n?F`<div class="ps-hero"><img src=${n} alt="" /></div>`:Z}
      ${g}
      ${"air"===a?f:m}
      ${this.renderConfirmHint()}
    </div>`}renderPsLocation(t){const e=t=>Kt(this.config.labels,t),i=this.psPlace(t),s=i.indexOf(","),n=s>0?i.slice(0,s):i,o=s>0?i.slice(s+1).trim():"",a=_t(this.hass,t.location_address,"parked_since"),r=a?new Date(a):void 0,l=this.psOutside(t),c=[r&&!Number.isNaN(r.getTime())?`${e("parked_since")} ${this.timeText(r)}`:"",l].filter(Boolean).join(", "),d=t=>!!t&&void 0!==this.hass.states[t]&&"unavailable"!==this.hass.states[t].state,h=[...d(t.honk_flash)?[{text:e("lights_and_horn"),run:()=>this.confirm("honk_flash",e("lights_and_horn"))&&this.pressButton(t.honk_flash),pending:this.pendingIds.has(t.honk_flash),armKey:"honk_flash"}]:[],...d(t.honk)?[{text:e("horn"),run:()=>this.confirm("honk",e("horn"))&&this.pressButton(t.honk),pending:this.pendingIds.has(t.honk),armKey:"honk"}]:[]];return F`<div class="ps-page">
      ${this.renderPsHead(e("location"))}
      <div class="ps-page-body">
        <div class="ps-headline">${n||e("location_off")}</div>
        ${o?F`<div class="ps-headline">${o}</div>`:Z}
        ${c?F`<div class="ps-small">${c}</div>`:Z}
        ${i?Z:F`<div class="ps-small">${e("location_off_help")}</div>`}
      </div>
      ${i&&(t.location||t.location_address)?F`<div class="ps-chips-row">
            <button class="ps-chip" @click=${()=>this.moreInfo(t.location||t.location_address)}>${e("open_map")}</button>
          </div>`:Z}
      <div class="ps-bottom">
        ${d(t.flash)?this.renderPsBar("lights",e("flash"),()=>this.confirm("flash",e("flash"))&&this.pressButton(t.flash),this.pendingIds.has(t.flash),h,"bar","flash"):Z}
      </div>
      ${this.renderConfirmHint()}
    </div>`}psLightGroups(t){const e=t=>Kt(this.config.labels,t),i=t.light_status&&this.hass.states[t.light_status]?.attributes||{},s=[[/brake/,"lights_brake"],[/fog/,"lights_fog"],[/position/,"lights_position"],[/high_beam/,"lights_high_beam"],[/low_beam/,"lights_low_beam"],[/daytime/,"lights_drl"],[/turn_indicator/,"lights_turn"],[/registration|plate/,"lights_plate"],[/side_mark/,"lights_side_marker"]],n=[];for(const[t,o]of s){const s=Object.entries(i).filter(([e,i])=>t.test(e)&&("ok"===i||"failure"===i)).map(([,t])=>t);s.length&&n.push({name:e(o),ok:s.filter(t=>"ok"===t).length,total:s.length})}return n}renderPsCarPage(t,e){const i=t=>Kt(this.config.labels,t),s=this.vehicleInfo(t),n=(t,e=0)=>{const i=Ct(this.hass,t);if(void 0===i)return"";const s=_t(this.hass,t,"unit_of_measurement")??"";return`${i.toLocaleString(this.locale,{maximumFractionDigits:e})}${s?` ${s}`:""}`},o=_t(this.hass,this.carImagesEntity,"exterior_side_transparent")??_t(this.hass,this.carImagesEntity,"exterior_side_left"),a=s.c3_model_year??s.model_year??/\((\d{4})\)/.exec(this.hass.devices?.[this.deviceSetup.deviceId??""]?.model??"")?.[1],r=kt(this.hass,t.software_version)??s.c3_consumer_software_version??s.consumer_software_version,l=(t,e)=>e?F`<div class="ps-kv"><div>${t}</div><div>${e}</div></div>`:Z,c=Ct(this.hass,t.days_to_service),d=Ct(this.hass,t.distance_to_service),h=[void 0!==c?`${this.int(c)} ${i("days")}`:"",void 0!==d?`${this.int(d)} ${Et(this.hass,t.distance_to_service)}`:""].filter(Boolean).join(" / "),p=this.psLightGroups(t),u=[[t.brake_fluid,"brake_fluid"],[t.washer_fluid,"washer_fluid"],[t.coolant,"coolant"]].filter(([t])=>t&&this.hass.states[t]&&"unavailable"!==this.hass.states[t].state),g=(t,e="")=>F`<span class="ps-check ${t?"":"bad"}">${e}${e?" ":""}${t?"✓":"!"}</span>`,m=String(s.c3_propulsion_drivetrain_type??s.drivetrain??"").toUpperCase(),f=Number(s.c3_propulsion_battery_capacity_kwh??s.battery_capacity_kwh);return F`<div class="ps-page">
      ${this.renderPsHead(this.config.name??this.model??"")}
      <div class="ps-hero side">
        ${"string"==typeof o?F`<img src=${o} alt="" />`:Z}
      </div>
      <div class="ps-page-body ps-split">
        <div>
          <div class="ps-headline">${this.config.name??this.model??""}</div>
          ${t.odometer?F`<div class="ps-subline">${n(t.odometer)}</div>`:Z}
        </div>
        <div class="ps-meta">
          ${a?F`<div class="ps-small">${i("model_year")}</div><div>${a}</div>`:Z}
          ${r?F`<div class="ps-small">${i("software")}</div><div>${r}</div>`:Z}
        </div>
      </div>
      ${t.trip_auto||t.trip_manual||t.avg_consumption?F`<div class="ps-section-title">${i("statistics")}</div>
            ${t.trip_auto?F`<div class="ps-section">${i("last_trip")}</div>`:Z}
            ${l(i("distance"),n(t.trip_auto,1))} ${l(i("average_speed"),n(t.avg_speed_auto))}
            ${t.trip_manual||t.avg_consumption?F`<div class="ps-section">${i("since_reset")}</div>`:Z}
            ${l(i("distance"),n(t.trip_manual,1))} ${l(i("average_speed"),n(t.avg_speed))}
            ${l(i("average_consumption"),n(t.avg_consumption,1))}`:Z}
      <div class="ps-section-title">${i("car_status")}</div>
      <div class="ps-kv">
        <div>${i("car_health")}</div>
        <div class=${e.length?"ps-warn":""}>
          ${e.length?`${e.length} ${i("issues")}`:i("no_issues")}
        </div>
      </div>
      ${l(i("service"),h)}
      ${p.length?F`<div class="ps-section">${i("lights")}</div>
            ${p.map(t=>F`<div class="ps-kv"><div>${t.name}</div><div>${g(t.ok===t.total,t.total>1?`${t.ok}/${t.total}`:"")}</div></div>`)}`:Z}
      ${u.length?F`<div class="ps-section">${i("fluids")}</div>
            ${u.map(([t,e])=>F`<div class="ps-kv"><div>${i(e)}</div><div>${g("on"!==kt(this.hass,t))}</div></div>`)}`:Z}
      ${m||Number.isFinite(f)||a?F`<div class="ps-section-title">${i("specifications")}</div>
            ${l(i("drivetrain"),m)}
            ${l(i("battery_capacity"),Number.isFinite(f)?`${f.toFixed(1)} kWh`:"")}
            ${l(i("model_year"),a?String(a):"")}`:Z}
    </div>`}timeText(t){const e=this.hass.locale?.time_format,i={hour:"2-digit",minute:"2-digit"};"24"===e&&(i.hourCycle="h23"),"12"===e&&(i.hour12=!0);try{return t.toLocaleTimeString(this.locale,i)}catch(e){return t.toLocaleTimeString(void 0,i)}}parkedText(t){if(!t)return"";const e=new Date(t);if(Number.isNaN(e.getTime()))return"";const i=t=>Kt(this.config.labels,t),s=t=>new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime(),n=Math.round((s(new Date)-s(e))/864e5);if(0===n)return`${i("parked_today")} ${this.timeText(e)}`;if(1===n)return`${i("parked_yesterday")} ${this.timeText(e)}`;let o;try{o=e.toLocaleDateString(this.locale,{day:"numeric",month:"short"})}catch(t){o=e.toLocaleDateString()}return`${i("parked_on")} ${o} ${this.timeText(e)}`}renderAddress(t){const e=this.hass.states[t.location_address],i=e?.state;if(!i||"unknown"===i||"unavailable"===i)return F``;const s=this.parkedText(e.attributes?.parked_since);return F`<div class="address" @click=${()=>this.moreInfo(t.location||t.location_address)}>
      ${this.renderStrokeIcon('<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>')}
      <div>
        <div class="address-title">${i}</div>
        ${s?F`<div class="address-sub">${s}</div>`:Z}
      </div>
    </div>`}renderConfirmHint(){const t=this.confirmText();if(t)return F`<div class="confirm-hint">${t}</div>`;const e=this.feedback;if(!e)return Z;const i="ok"===e.tone&&e.what&&void 0!==e.since&&this.commandDone(e.since);return F`<div class="confirm-hint ${e.tone}">${i?`${(t=>Kt(this.config.labels,t))("command_done")}: ${e.what}`:e.text}</div>`}commandDone(t){const e=this.hass.states[this.ents.last_command??""];if(!e||"success"!==e.state)return!1;const i=Date.parse(String(e.attributes?.at??""));return!Number.isNaN(i)&&i>=t-2e3}confirmText(){return this.armed&&this.armedLabel?`${(t=>Kt(this.config.labels,t))("confirm")}: ${this.armedLabel}`:""}renderActionsDialog(t,e){const i="locked"===kt(this.hass,t.lock),s=!!(t.start_climatisation||t.stop_climatisation||t.climatisation),n=this.climateIsOn(t),o=e?"dark":"light";return F`
      <div
        class="actions-backdrop"
        @click=${t=>{t.stopPropagation(),this.closeActions()}}
      >
        ${this.renderConfirmHint()}
        <div class="actions-panel" @click=${t=>t.stopPropagation()}>
          ${t.lock?F`
                <button
                  class="icon-button ${o} ${"lock"===this.armed||"unlock"===this.armed?"armed":""}"
                  aria-label=${Kt(this.config.labels,i?"unlock":"lock")}
                  @click=${()=>this.callLock(!i)}
                >
                  ${this.renderIcon(i?Bt:Ht)}
                  <span>${Kt(this.config.labels,i?"unlock":"lock")}</span>
                </button>
              `:Z}
          ${s?F`
                <button
                  class="icon-button ${o} ${n?"active":""} ${"climate"===this.armed?"armed":""}"
                  aria-label=${Kt(this.config.labels,"climate")}
                  @click=${()=>{const e=this.climatePhase(t);this.onClimateControl("on"===e||"starting"===e)}}
                >
                  ${this.renderIcon(zt,"",n)}
                  <span>${Kt(this.config.labels,"climate")}</span>
                </button>
              `:Z}
        </div>
      </div>
    `}renderLightningIcon(){return this.renderIcon(Vt,"",!0,"icon-svg")}renderIcon(t,e="",i=!1,s="icon-svg-stroke"){return F`<svg class="${s} ${e}" viewBox="0 0 24 24" fill="currentColor">
      ${(i?t.filled:t.outline).map(t=>D`<path fill-rule="evenodd" clip-rule="evenodd" d=${t}></path>`)}
    </svg>`}renderStrokeIcon(t,e=""){return F`<svg
      class="icon-svg-stroke ${e}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      ${wt(t)}
    </svg>`}renderClimateFrames(t){const e=1*t.length;return F`${t.map((i,s)=>F`<div
          class="car-image climate-frame ${0===s?"first":""}"
          style=${`background:url('${i}') ${ae} no-repeat transparent;animation-duration:${e}s;animation-delay:${1*(s-t.length)}s;`}
        ></div>`)}`}renderCable(){const t=Qt(this.model,this.config.overlay);return F`<img
      class="cable"
      src=${"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAVQAAADoCAYAAACw7RwPAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyNpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ4IDc5LjE2NDAzNiwgMjAxOS8wOC8xMy0wMTowNjo1NyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIxLjAgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjJGODQ2REVBQjM1RjExRjFCN0I0QjM3MjExOTczOUYwIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjJGODQ2REVCQjM1RjExRjFCN0I0QjM3MjExOTczOUYwIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MkY4NDZERThCMzVGMTFGMUI3QjRCMzcyMTE5NzM5RjAiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MkY4NDZERTlCMzVGMTFGMUI3QjRCMzcyMTE5NzM5RjAiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5EbfKCAAA4rUlEQVR42uydB5hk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"}
      style="bottom: ${t.cable_bottom}; width: ${t.cable_width};"
    />`}renderPulse(){const t=Qt(this.model,this.config.overlay);return F`
      <div class="pulse-container" style="left: ${t.pulse_left}; top: ${t.pulse_top};">
        <span class="pulse" style="animation-delay: 0s"></span>
        <span class="pulse" style="animation-delay: 2s"></span>
        <span class="pulse" style="animation-delay: 4s"></span>
      </div>
    `}};pe.styles=[Jt,Yt,r`
    @font-face {
      font-family: "Hedvig Letters Sans";
      src: url(${a("data:font/woff2;base64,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")}) format("woff2");
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    :host {
      --volvo-accent-color: #fb6608;
    }

    ha-card {
      overflow: hidden;
      border-radius: 16px;
      position: relative;
    }
    .volvo-card {
      position: relative;
      width: 100%;
      aspect-ratio: 1 / 1;
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .warning {
      padding: 16px;
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
      color: var(--primary-text-color);
    }

    /* z-index stacking: car image(0) -> pulse(1) -> cable(2) -> text(3)
       The car image has an opaque background (photo + fallback color), so a
       pulse placed behind it (a lower z-index) is fully hidden, not just
       occluded by the car silhouette. It has to sit above the image to be
       visible at all. */
    .pulse-container {
      position: absolute;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      /* left/top are set inline per-model — see resolveOverlay() in overlays.ts */
      width: 0;
      height: 0;
    }
    .pulse {
      position: absolute;
      left: -35px;
      top: -35px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: radial-gradient(
        circle,
        rgba(40, 220, 90, 1) 0%,
        rgba(40, 220, 90, 1) 58%,
        rgba(40, 220, 90, 1) 72%
      );
      animation: volvoChargingPulse 6s ease-out infinite;
    }
    @keyframes volvoChargingPulse {
      0% {
        transform: scale(0.1);
        opacity: 1;
      }
      50% {
        opacity: 0.6;
      }
      100% {
        transform: scale(1.5);
        opacity: 0;
      }
    }

    .car-image {
      position: absolute;
      inset: 0;
      z-index: 1;
    }
    /* A Polestar 2 from above with what's open drawn on it: upright on the right, where Volvo's overhead car goes. */
    .drawn-top {
      position: absolute;
      z-index: 1;
      top: 10%;
      height: 72%;
      right: 5%;
      aspect-ratio: 2 / 3;
      pointer-events: none;
    }
    .drawn-top svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    .drawn-top .hidden,
    .drawn-top .ps-numeral {
      visibility: hidden;
    }
    /* In use: the car drives up a road of several lanes, the markings sliding down past it, as in the Polestar app.
       The road spans the picture and fades out to the left, under the header. --car-x is the car's centre and
       --lane-w a lane's width, both as a share of the card. */
    .road {
      --car-x: 78%;
      --lane-w: 30%;
      position: absolute;
      z-index: 1;
      inset: 0;
      background: rgba(0, 0, 0, 0.22);
      -webkit-mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 80%, transparent),
        linear-gradient(to right, transparent, #000 40%);
      -webkit-mask-composite: source-in;
      mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 80%, transparent),
        linear-gradient(to right, transparent, #000 40%);
      mask-composite: intersect;
      pointer-events: none;
    }
    /* Volvo's own overhead picture sits further left and is wider (TOP_VIEW_FIT). */
    /* The Polestar layout: the road fills the picture's half of the card, a lane line either side of the car. */
    .road.ps-road {
      --car-x: 50%;
      --lane-w: 78%;
      -webkit-mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 85%, transparent);
      mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 85%, transparent);
      z-index: 0;
    }
    .road.volvo {
      --car-x: 69%;
      --lane-w: 38%;
    }
    .light .road {
      background: rgba(0, 0, 0, 0.08);
    }
    .lane {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 3px;
      margin-left: -1.5px;
      left: calc(var(--car-x) + var(--at) * var(--lane-w));
      background: repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.45) 0 34px, transparent 34px 80px);
      background-size: 3px 80px;
      animation: lane-slide 0.9s linear infinite;
    }
    /* The next lane over starts below the header, so its markings don't cross the battery and range. */
    .lane.outer {
      top: 36%;
      -webkit-mask-image: linear-gradient(to bottom, transparent, #000 25%);
      mask-image: linear-gradient(to bottom, transparent, #000 25%);
    }
    .light .lane {
      background-image: repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.25) 0 34px, transparent 34px 80px);
    }
    @keyframes lane-slide {
      from {
        background-position: 0 0;
      }
      to {
        background-position: 0 80px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .lane {
        animation: none;
      }
    }
    .drawn-top.on-road {
      top: 12%;
      height: 66%;
      right: 0;
    }

    /* One frame of the app's climate animation. Each fades in for its share of the cycle
       (duration and delay set inline); the keyframes suit the app's four frames. */
    .climate-frame {
      opacity: 0;
      pointer-events: none;
      animation: climate-frame ease-in-out infinite;
    }

    /* Each frame rises over a quarter of the cycle and fades over the next, so neighbouring
       frames cross-fade into one slow, steady wave instead of flickering. */
    @keyframes climate-frame {
      0% {
        opacity: 0;
      }
      25% {
        opacity: 1;
      }
      50% {
        opacity: 0;
      }
      100% {
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .climate-frame {
        animation: none;
      }
      .climate-frame.first {
        opacity: 1;
      }
    }

    .cable {
      position: absolute;
      left: 0;
      /* bottom/width are set inline per-model — see resolveOverlay() in overlays.ts */
      height: auto;
      object-fit: contain;
      pointer-events: none;
      z-index: 2;
    }

    .header {
      position: absolute;
      left: 13px;
      top: 13px;
      z-index: 3;
      display: block;
      width: auto;
    }
    .vehicle-name {
      font-size: 12px;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.6);
      margin-bottom: 4px;
    }
    .row {
      display: flex;
      flex-direction: row;
      align-items: flex-start;
      justify-content: flex-start;
      width: max-content;
      white-space: nowrap;
    }
    .main-row {
      align-items: flex-start;
      gap: 9px;
      cursor: pointer;
    }
    .main-value {
      font-size: 51px;
      font-weight: 300;
      letter-spacing: -0.07em;
      color: white;
      line-height: 1;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
    }
    .main-target {
      align-self: flex-end;
      margin-bottom: 6px;
      font-size: 18px;
      font-weight: 300;
      color: rgba(255, 255, 255, 0.6);
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
      cursor: pointer;
    }
    .header.theme-text .main-target {
      color: #5c5c5c;
      text-shadow: none;
    }
    .main-unit {
      font-weight: 300;
      margin-left: -4px;
    }
    .sub-row {
      align-items: center;
      gap: 4px;
      margin-top: 0px;
      cursor: pointer;
    }
    .sub-row ha-icon {
      --mdc-icon-size: 20px;
      color: white;
      flex-shrink: 0;
    }
    .icon-svg {
      width: 18px;
      height: 26px;
      color: white;
      flex-shrink: 0;
    }
    .sub-value {
      font-size: 18px;
      font-weight: 400;
      color: white;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
    }
    /* The bare-percentage sub-stat (appHeaderStat: "range") has no icon to anchor it,
       so it reads small at the default size — bump it up a bit. */
    .sub-value-plain {
      font-size: 24px;
    }
    .sub-label {
      font-size: 18px;
      font-weight: 300;
      color: rgba(255, 255, 255, 0.5);
    }
    .sub-row-2 {
      font-size: 16px;
      font-weight: 300;
      color: rgba(255, 255, 255, 0.5);
      margin-top: -7px;
      margin-left: 3px;
      cursor: pointer;
    }

    .controls {
      display: flex;
      justify-content: space-around;
      align-items: center;
      padding: 14px 8px;
      background: var(--volvo-controls-background, var(--volvo-controls-auto, rgba(127, 127, 127, 0.18)));
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .ctl {
      position: relative;
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: none;
      background: transparent;
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.2s;
    }
    .ctl .icon-svg-stroke {
      width: 28px;
      height: 28px;
      transition: opacity 0.15s;
    }
    .ctl:hover {
      background: rgba(127, 127, 127, 0.2);
    }
    /* Filled accent disc for what needs attention, like the Volvo app's Lock button while unlocked (and a remote
       started engine). Climate running only spins its fan. */
    .ctl.on {
      background: var(--volvo-accent-color);
      color: white;
    }
    .ctl.on:hover {
      background: var(--volvo-accent-color);
    }
    .icon-svg-stroke.spin {
      transform-origin: center;
      animation: fanSpin 1.4s linear infinite;
    }
    @keyframes fanSpin {
      to {
        transform: rotate(360deg);
      }
    }
    .ctl.armed {
      background: rgba(255, 170, 0, 0.25);
      color: #ffb020;
    }
    /* Brief spinner confirming a tap actually sent a service call — see withPending(). */
    .ctl.pending {
      pointer-events: none;
    }
    /* Starting: the spinner stays until the car says climate runs, but a tap still cancels the start. */
    .ctl.pending.starting {
      pointer-events: auto;
    }
    .ctl.pending .icon-svg-stroke {
      opacity: 0.35;
    }
    .ctl.pending::after {
      content: "";
      position: absolute;
      inset: 8px;
      border-radius: 50%;
      border: 2px solid transparent;
      border-top-color: currentColor;
      border-right-color: currentColor;
      opacity: 0.85;
      animation: ctlSpin 0.6s linear infinite;
    }
    @keyframes ctlSpin {
      to {
        transform: rotate(360deg);
      }
    }
    /* "…" while its actions are showing: a plain highlight, since the accent means "needs attention". */
    .ctl.open,
    .ctl.open:hover {
      background: rgba(127, 127, 127, 0.25);
    }
    .confirm-hint {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      z-index: 9;
      max-width: calc(100% - 32px);
      box-sizing: border-box;
      padding: 10px 18px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.72);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      color: #ffb020;
      font-size: 15px;
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      pointer-events: none;
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    /* After the second tap: what's being sent, then whether HA took it. */
    .confirm-hint.sending {
      color: #fff;
    }
    .confirm-hint.ok {
      color: #5fd38d;
    }
    .confirm-hint.fail {
      color: #ff7a6b;
    }
    .icon-button.armed {
      outline: 2px solid #ffb020;
      outline-offset: 2px;
    }
    .ctl-more {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: center;
      padding: 12px 8px 16px;
    }
    .chip {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 16px;
      padding: 6px 12px;
      background: transparent;
      color: var(--primary-text-color);
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
      font-size: 13px;
      cursor: pointer;
    }
    .chip.armed {
      border-color: #ffb020;
      color: #ffb020;
    }
    .chip.pending {
      pointer-events: none;
      animation: chipPulse 0.8s ease-in-out infinite;
    }
    @keyframes chipPulse {
      0%,
      100% {
        opacity: 0.55;
      }
      50% {
        opacity: 0.9;
      }
    }
    .tiles {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1px;
      background: var(--divider-color, rgba(127, 127, 127, 0.25));
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .tile {
      background: var(--volvo-tile-auto, var(--ha-card-background, var(--card-background-color)));
      padding: 14px 14px 16px;
      cursor: pointer;
      color: var(--primary-text-color);
    }
    .tile .icon-svg-stroke {
      width: 26px;
      height: 26px;
    }
    .tile.on .icon-svg-stroke,
    .tile.on .tile-title {
      color: var(--volvo-accent-color);
    }
    .tile-title {
      font-size: 19px;
      margin-top: 18px;
    }
    .tile-sub {
      font-size: 14px;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }

    .charge-settings {
      padding: 14px 16px 16px;
      background: var(--ha-card-background, var(--card-background-color));
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .ctl-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 0 6px;
      color: var(--primary-text-color);
    }
    .ctl-row-label {
      font-size: 14px;
    }
    .ctl-row-sub {
      font-size: 13px;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }
    .switch-wrap {
      flex: none;
      display: inline-flex;
      border-radius: 999px;
      --switch-checked-color: var(--volvo-accent-color);
      --switch-checked-button-color: var(--volvo-accent-color);
      --switch-checked-track-color: var(--volvo-accent-color);
    }
    .switch-wrap.armed {
      outline: 2px solid #ffb020;
      outline-offset: 4px;
    }
    .switch-wrap.pending {
      opacity: 0.5;
      pointer-events: none;
    }
    .charge-buttons {
      padding: 10px 0 0;
    }
    .climate-panel .charge-buttons {
      padding-top: 0;
    }
    .ctl-slider-row {
      display: grid;
      grid-template-columns: 84px 1fr 44px;
      align-items: center;
      gap: 10px;
      padding: 6px 0;
      color: var(--primary-text-color);
    }
    .ctl-slider-label {
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .ctl-slider-value {
      font-size: 13px;
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
    .ctl-slider {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 4px;
      border-radius: 2px;
      background: var(--divider-color, rgba(127, 127, 127, 0.4));
      outline: none;
    }
    .ctl-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--volvo-accent-color);
      cursor: pointer;
    }
    .ctl-slider::-moz-range-thumb {
      width: 18px;
      height: 18px;
      border: none;
      border-radius: 50%;
      background: var(--volvo-accent-color);
      cursor: pointer;
    }

    .address {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 14px 16px 16px;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      cursor: pointer;
      color: var(--primary-text-color);
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .address .icon-svg-stroke {
      width: 26px;
      height: 26px;
      flex: none;
    }
    .address-title {
      font-size: 17px;
    }
    .address-sub {
      font-size: 14px;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }

    .top-chips {
      position: absolute;
      top: 13px;
      right: 13px;
      z-index: 3;
      max-width: 55%;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 6px;
    }
    .info-chip {
      display: flex;
      align-items: center;
      gap: 5px;
      max-width: 100%;
      padding: 5px 10px 5px 7px;
      border: none;
      border-radius: 14px;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      font-family: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    .info-chip ha-icon {
      --mdc-icon-size: 16px;
      flex-shrink: 0;
      color: var(--volvo-accent-color, #fb6608);
    }
    .offline-row {
      display: flex;
      align-items: center;
      gap: 5px;
      margin-top: 6px;
      margin-left: 3px;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.6);
      cursor: pointer;
    }
    /* Light mode: light chips with darker amber, instead of dark pills that turn muddy grey on a pale card. */
    .light .warning-chip,
    .light .info-chip {
      background: rgba(255, 255, 255, 0.82);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
    }
    .light .warning-chip {
      color: #9a5800;
    }
    .light .info-chip {
      color: #141414;
    }
    .theme-text .offline-row {
      color: var(--secondary-text-color);
    }
    .offline-row ha-icon {
      --mdc-icon-size: 16px;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
    .maint-banner {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 12px 12px 16px;
      border-left: 4px solid var(--volvo-accent-color);
      border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      background: var(--volvo-tile-auto, var(--ha-card-background, var(--card-background-color)));
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
      cursor: pointer;
    }
    .maint-text {
      flex: 1;
      min-width: 0;
    }
    .maint-title {
      font-size: 15px;
      color: var(--primary-text-color);
    }
    .maint-sub {
      font-size: 13px;
      margin-top: 2px;
      color: var(--secondary-text-color);
    }
    .maint-close {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      padding: 0;
      border: none;
      border-radius: 50%;
      background: rgba(127, 127, 127, 0.25);
      color: var(--primary-text-color);
      cursor: pointer;
    }
    .maint-close svg {
      width: 14px;
      height: 14px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2.2;
      stroke-linecap: round;
    }
    .warning-chip {
      display: flex;
      align-items: center;
      gap: 5px;
      max-width: 100%;
      padding: 5px 10px 5px 7px;
      border: none;
      border-radius: 14px;
      background: rgba(0, 0, 0, 0.55);
      color: #ffb020;
      font-family: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    .warning-chip ha-icon {
      --mdc-icon-size: 16px;
      flex-shrink: 0;
    }
    .warning-chip span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .warning-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: center;
      padding: 10px 8px;
    }
    .chip.warning {
      border-color: #ffb020;
      color: #ffb020;
    }

    .status-right {
      position: absolute;
      right: 16px;
      bottom: 19px;
      z-index: 3;
      font-size: 15px;
      font-weight: 300;
      color: #aaa;
      cursor: pointer;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
    }

    .status {
      position: absolute;
      left: 13px;
      bottom: 13px;
      z-index: 3;
      cursor: pointer;
      font-size: 24px;
      font-weight: 300;
      color: #aaa;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
    }

    /* What's open, on a small line above the lock or charge status (not a warning unless left open). */
    .status-open {
      font-size: 15px;
      margin-bottom: 2px;
    }

    /* No photo, or light theme: fall back to plain black/dark-grey text
       instead of white (white-on-photo only reads well against the dark
       image background; white-on-nothing or white-on-light doesn't). */
    .header.theme-text .vehicle-name {
      color: #5c5c5c;
    }
    .header.theme-text .main-value {
      color: #141414;
      text-shadow: none;
    }
    .header.theme-text .sub-row ha-icon,
    .header.theme-text .icon-svg,
    .header.theme-text .sub-value {
      color: #141414;
      text-shadow: none;
    }
    .header.theme-text .sub-label,
    .header.theme-text .sub-row-2 {
      color: #5c5c5c;
    }
    .status.theme-text,
    .status-right.theme-text {
      color: #5c5c5c;
      text-shadow: none;
    }

    .volvo-card.clickable {
      cursor: pointer;
    }

    .actions-backdrop {
      position: absolute;
      inset: 0;
      z-index: 10;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .actions-panel {
      display: flex;
      flex-direction: row;
      gap: 16px;
    }
    .icon-button {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 84px;
      height: 84px;
      border: none;
      border-radius: 20px;
      background: var(--card-background-color, var(--ha-card-background, white));
      color: var(--primary-text-color);
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    }
    .icon-button .icon-svg-stroke {
      width: 28px;
      height: 28px;
    }
    .icon-button.light {
      color: #141414;
    }
    .icon-button.light .icon-svg-stroke {
      color: #141414;
    }
    .icon-button.dark {
      color: white;
    }
    .icon-button.dark .icon-svg-stroke {
      color: white;
    }
    .icon-button.light.active {
      background: #141414;
      color: white;
    }
    .icon-button.light.active .icon-svg-stroke {
      color: white;
    }
    .icon-button.dark.active {
      background: white;
      color: #0d0f10;
    }
    .icon-button.dark.active .icon-svg-stroke {
      color: #0d0f10;
    }
  `],t([mt({attribute:!1})],pe.prototype,"hass",void 0),t([ft()],pe.prototype,"config",void 0),t([ft()],pe.prototype,"actionsOpen",void 0),t([ft()],pe.prototype,"climateOn",void 0),t([ft()],pe.prototype,"moreOpen",void 0),t([ft()],pe.prototype,"chargeSettingsOpen",void 0),t([ft()],pe.prototype,"climatePanelOpen",void 0),t([ft()],pe.prototype,"sliderDraft",void 0),t([ft()],pe.prototype,"pendingIds",void 0),t([ft()],pe.prototype,"armed",void 0),t([ft()],pe.prototype,"warningsOpen",void 0),t([ft()],pe.prototype,"dismissed",void 0),t([ft()],pe.prototype,"feedback",void 0),t([ft()],pe.prototype,"announcement",void 0),t([ft()],pe.prototype,"psPage",void 0),t([ft()],pe.prototype,"psMenu",void 0),t([ft()],pe.prototype,"psWindows",void 0),t([ft()],pe.prototype,"psTab",void 0),t([ft()],pe.prototype,"psDialog",void 0),t([ft()],pe.prototype,"psLoaded",void 0),t([ft()],pe.prototype,"climateFailedAt",void 0),pe=se=t([pt("volvo-car-card")],pe),window.customCards=window.customCards||[],window.customCards.push({type:"volvo-car-card",name:"Volvo Car Card",description:"A card for Volvo and Polestar cars (ICE, PHEV, BEV) in the style of their apps.",preview:!0});export{pe as VolvoCarCard};
