function t(t,e,i,s){var a,n=arguments.length,r=n<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,s);else for(var o=t.length-1;o>=0;o--)(a=t[o])&&(r=(n<3?a(r):n>3?a(e,i,r):a(e,i))||r);return n>3&&r&&Object.defineProperty(e,i,r),r}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),a=new WeakMap;let n=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=a.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&a.set(e,t))}return t}toString(){return this.cssText}};const r=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new n(i,t,s)},o=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,g=globalThis,m=g.trustedTypes,f=m?m.emptyScript:"",v=g.reactiveElementPolyfillSupport,b=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!l(t,e),w={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:y};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&c(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:a}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const n=s?.call(this);a?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...h(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(o(t))}else void 0!==t&&e.push(o(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),a=e.litNonce;void 0!==a&&s.setAttribute("nonce",a),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(e,i.type);this._$Em=t,null==a?this.removeAttribute(s):this.setAttribute(s,a),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=s;const n=a.fromAttribute(e,t.type);this[s]=n??this._$Ej?.get(s)??n,this._$Em=null}}requestUpdate(t,e,i,s=!1,a){if(void 0!==t){const n=this.constructor;if(!1===s&&(a=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??y)(a,e)||i.useDefault&&i.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:a},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==a||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[b("elementProperties")]=new Map,x[b("finalized")]=new Map,v?.({ReactiveElement:x}),(g.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const k=globalThis,$=t=>t,C=k.trustedTypes,S=C?C.createPolicy("lit-html",{createHTML:t=>t}):void 0,A="$lit$",q=`lit$${Math.random().toFixed(9).slice(2)}$`,I="?"+q,L=`<${I}>`,T=document,M=()=>T.createComment(""),E=t=>null===t||"object"!=typeof t&&"function"!=typeof t,O=Array.isArray,z="[ \t\n\f\r]",H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,D=/-->/g,P=/>/g,N=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),B=/'/g,F=/"/g,V=/^(?:script|style|textarea|title)$/i,U=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),R=U(1),Q=U(2),j=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),W=new WeakMap,G=T.createTreeWalker(T,129);function Z(t,e){if(!O(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const Y=(t,e)=>{const i=t.length-1,s=[];let a,n=2===e?"<svg>":3===e?"<math>":"",r=H;for(let e=0;e<i;e++){const i=t[e];let o,l,c=-1,d=0;for(;d<i.length&&(r.lastIndex=d,l=r.exec(i),null!==l);)d=r.lastIndex,r===H?"!--"===l[1]?r=D:void 0!==l[1]?r=P:void 0!==l[2]?(V.test(l[2])&&(a=RegExp("</"+l[2],"g")),r=N):void 0!==l[3]&&(r=N):r===N?">"===l[0]?(r=a??H,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,o=l[1],r=void 0===l[3]?N:'"'===l[3]?F:B):r===F||r===B?r=N:r===D||r===P?r=H:(r=N,a=void 0);const h=r===N&&t[e+1].startsWith("/>")?" ":"";n+=r===H?i+L:c>=0?(s.push(o),i.slice(0,c)+A+i.slice(c)+q+h):i+q+(-2===c?e:h)}return[Z(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class J{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let a=0,n=0;const r=t.length-1,o=this.parts,[l,c]=Y(t,e);if(this.el=J.createElement(l,i),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=G.nextNode())&&o.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(A)){const e=c[n++],i=s.getAttribute(t).split(q),r=/([.?@])?(.*)/.exec(e);o.push({type:1,index:a,name:r[2],strings:i,ctor:"."===r[1]?st:"?"===r[1]?at:"@"===r[1]?nt:it}),s.removeAttribute(t)}else t.startsWith(q)&&(o.push({type:6,index:a}),s.removeAttribute(t));if(V.test(s.tagName)){const t=s.textContent.split(q),e=t.length-1;if(e>0){s.textContent=C?C.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],M()),G.nextNode(),o.push({type:2,index:++a});s.append(t[e],M())}}}else if(8===s.nodeType)if(s.data===I)o.push({type:2,index:a});else{let t=-1;for(;-1!==(t=s.data.indexOf(q,t+1));)o.push({type:7,index:a}),t+=q.length-1}a++}}static createElement(t,e){const i=T.createElement("template");return i.innerHTML=t,i}}function X(t,e,i=t,s){if(e===j)return e;let a=void 0!==s?i._$Co?.[s]:i._$Cl;const n=E(e)?void 0:e._$litDirective$;return a?.constructor!==n&&(a?._$AO?.(!1),void 0===n?a=void 0:(a=new n(t),a._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=a:i._$Cl=a),void 0!==a&&(e=X(t,a._$AS(t,e.values),a,s)),e}class tt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??T).importNode(e,!0);G.currentNode=s;let a=G.nextNode(),n=0,r=0,o=i[0];for(;void 0!==o;){if(n===o.index){let e;2===o.type?e=new et(a,a.nextSibling,this,t):1===o.type?e=new o.ctor(a,o.name,o.strings,this,t):6===o.type&&(e=new rt(a,this,t)),this._$AV.push(e),o=i[++r]}n!==o?.index&&(a=G.nextNode(),n++)}return G.currentNode=T,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=X(this,t,e),E(t)?t===K||null==t||""===t?(this._$AH!==K&&this._$AR(),this._$AH=K):t!==this._$AH&&t!==j&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>O(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==K&&E(this._$AH)?this._$AA.nextSibling.data=t:this.T(T.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=J.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new tt(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=W.get(t.strings);return void 0===e&&W.set(t.strings,e=new J(t)),e}k(t){O(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const a of t)s===e.length?e.push(i=new et(this.O(M()),this.O(M()),this,this.options)):i=e[s],i._$AI(a),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=$(t).nextSibling;$(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class it{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,a){this.type=1,this._$AH=K,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=K}_$AI(t,e=this,i,s){const a=this.strings;let n=!1;if(void 0===a)t=X(this,t,e,0),n=!E(t)||t!==this._$AH&&t!==j,n&&(this._$AH=t);else{const s=t;let r,o;for(t=a[0],r=0;r<a.length-1;r++)o=X(this,s[i+r],e,r),o===j&&(o=this._$AH[r]),n||=!E(o)||o!==this._$AH[r],o===K?t=K:t!==K&&(t+=(o??"")+a[r+1]),this._$AH[r]=o}n&&!s&&this.j(t)}j(t){t===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class st extends it{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===K?void 0:t}}class at extends it{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==K)}}class nt extends it{constructor(t,e,i,s,a){super(t,e,i,s,a),this.type=5}_$AI(t,e=this){if((t=X(this,t,e,0)??K)===j)return;const i=this._$AH,s=t===K&&i!==K||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,a=t!==K&&(i===K||s);s&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){X(this,t)}}const ot=k.litHtmlPolyfillSupport;ot?.(J,et),(k.litHtmlVersions??=[]).push("3.3.3");const lt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let ct=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let a=s._$litPart$;if(void 0===a){const t=i?.renderBefore??null;s._$litPart$=a=new et(e.insertBefore(M(),t),t,void 0,i??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}};ct._$litElement$=!0,ct.finalized=!0,lt.litElementHydrateSupport?.({LitElement:ct});const dt=lt.litElementPolyfillSupport;dt?.({LitElement:ct}),(lt.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ht=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},pt={attribute:!0,type:String,converter:_,reflect:!1,hasChanged:y},ut=(t=pt,e,i)=>{const{kind:s,metadata:a}=i;let n=globalThis.litPropertyMetadata.get(a);if(void 0===n&&globalThis.litPropertyMetadata.set(a,n=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),n.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const a=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,a,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const a=this[s];e.call(this,i),this.requestUpdate(s,a,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function gt(t){return(e,i)=>"object"==typeof i?ut(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function mt(t){return gt({...t,state:!0,attribute:!1})}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ft=2;class vt{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class bt extends vt{constructor(t){if(super(t),this.it=K,t.type!==ft)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===K||null==t)return this._t=void 0,this.it=t;if(t===j)return t;if("string"!=typeof t)throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}}bt.directiveName="unsafeHTML",bt.resultType=1;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
class _t extends bt{}_t.directiveName="unsafeSVG",_t.resultType=2;const yt=(t=>(...e)=>({_$litDirective$:t,values:e}))(_t);function wt(t,e){if(e)return t.states[e]?.state}function xt(t,e,i){if(e)return t.states[e]?.attributes?.[i]}function kt(t,e,i){if(e){if(void 0!==t.states[e])return xt(t,e,i)||void 0;if(!/^[a-z_]+\.[a-z0-9_]+$/.test(e))return e}}function $t(t,e){const i=wt(t,e);if(void 0===i)return;const s=parseFloat(i);return Number.isNaN(s)?void 0:s}function Ct(t,e){const i=wt(t,e);return void 0!==i&&"unavailable"!==i}function St(t,e){const i=wt(t,e);return!!i&&"unavailable"!==i&&"unknown"!==i}function At(t,e){const i=wt(t,e);return"locked"===i||"unlocked"===i||"locking"===i||"unlocking"===i||"jammed"===i?i:"open"===i||"opening"===i?"unlocked":"unknown"}function qt(t){return Math.round(t??0)}function It(t,e){const i=(wt(t,e.charging_connection_status)||"").toLowerCase();return i.includes("connect")&&!i.includes("disconnect")}const Lt=/not|discharg|paused|schedul|good_to_go|en_route|won.?t|will|cannot|error|fault/;function Tt(t,e){const i=(wt(t,e.charging_status)||"").toLowerCase();return i.includes("charg")&&!Lt.test(i)}function Mt(t,e,i){if("ice"===i)return null;if("fault"===(wt(t,e.charging_connection_status)||"").toLowerCase())return"charge_fault";if(!It(t,e))return null;const s=(wt(t,e.charging_status)||"").toLowerCase();return/error|fault/.test(s)?"charge_fault":/will_not_finish|cannot_complete/.test(s)?"charge_wont_finish":null}function Et(t,e){const i=xt(t,e,"unit_of_measurement");return i||("mi"===t.config?.unit_system?.length?"mi":"km")}function Ot(t,e){const i=At(t,e.lock);return"locking"===i||"unlocking"===i||"jammed"===i?i:"unlocked"===i&&function(t,e){const i=wt(t,e.location);return!i||"unavailable"===i||"unknown"===i||"home"===i}(t,e)?"unlocked":null}const zt={outline:["M17.5 7.5V10h1V7.5C18.5 3.9102 15.5899 1 12 1 8.4102 1 5.5 3.9101 5.5 7.5V10h1V7.5C6.5 4.4624 8.9624 2 12 2s5.5 2.4624 5.5 5.5","M3 12c0-.5523.4477-1 1-1h16c.5523 0 1 .4477 1 1v8c0 1.6569-1.3431 3-3 3H6c-1.6569 0-3-1.3431-3-3zm1 8v-8h16v8c0 1.1046-.8954 2-2 2H6c-1.1046 0-2-.8954-2-2"],filled:["M3 12c0-.5523.4477-1 1-1h16c.5523 0 1 .4477 1 1v8c0 1.6569-1.3431 3-3 3H6c-1.6569 0-3-1.3431-3-3z","M17 10V7.5c0-2.7614-2.2386-5-5-5s-5 2.2386-5 5V10H5.5V7.5C5.5 3.9102 8.4101 1 12 1s6.5 2.9101 6.5 6.5V10z"]},Ht={outline:["M9.626 1.783c2.2366-2.2366 6.1195-1.8609 8.2328.2525 2.0312 2.0311 2.4572 5.6968.5018 7.9644h-1.3952l.4389-.4388c1.7803-1.7803 1.5393-5.0266-.2526-6.8185S12.1135.7097 10.3332 2.49l-2.374 2.374-.707-.7071z","M3 12c0-.5523.4477-1 1-1h16c.5523 0 1 .4477 1 1v8c0 1.6569-1.3431 3-3 3H6c-1.6569 0-3-1.3431-3-3zm1 8v-8h16v8c0 1.1046-.8954 2-2 2H6c-1.1046 0-2-.8954-2-2"],filled:["M9.4493 1.6064c2.3505-2.3506 6.3926-1.9412 8.5863.2525 2.0608 2.0608 2.5469 5.7528.6495 8.1413h-2.0733l.6157-.6157c1.6662-1.6663 1.4589-4.7534-.2526-6.465s-4.7987-1.9188-6.465-.2525l-2.374 2.374-1.0606-1.0607z","M3 12c0-.5523.4477-1 1-1h16c.5523 0 1 .4477 1 1v8c0 1.6569-1.3431 3-3 3H6c-1.6569 0-3-1.3431-3-3z"]},Dt={outline:["M13.6544 3.9738c-.7219.8228-1.3652 2.3777-1.5791 5.3026-.033.4507-.2684.8663-.6152 1.105-.3703.2548-.8883.3083-1.3241-.0504C9.1493 9.5188 8.7368 7.9102 9 4.9825c-.0032-.416-.0954-.7108-.2246-.917-.1294-.2068-.3142-.354-.552-.4475-.4942-.1942-1.2294-.1546-2.0406.164C4.5557 4.4214 3 6.0247 3 8.0043c0 .8148.1782 1.6473.9733 2.3451.8222.7218 2.3762 1.3651 5.2992 1.5793.4507.0331.8662.2685 1.1048.6153.2548.3702.3084.8882-.0502 1.3239-.8122.987-2.4208 1.3997-5.3488 1.1365-.416.0031-.7108.0953-.917.2244-.2068.1295-.354.3143-.4475.5521-.1942.4942-.1546 1.2294.164 2.0406.6393 1.6271 2.2426 3.1828 4.2222 3.1828.815 0 1.6477-.1783 2.3456-.9738.7219-.8228 1.3652-2.3778 1.5791-5.3026.033-.4508.2684-.8663.6152-1.105.3703-.2548.8883-.3083 1.3241.0504.9867.8122 1.3992 2.4208 1.1361 5.3484.0031.416.0953.7109.2245.9171.1294.2068.3142.3541.552.4475.4942.1942 1.2294.1546 2.0406-.1641C19.4443 19.5829 21 17.9796 21 16c0-.8148-.1782-1.6473-.9733-2.3452-.8222-.7217-2.3762-1.365-5.2992-1.5792-.4507-.0331-.8662-.2685-1.1048-.6153-.2548-.3702-.3084-.8882.0502-1.3239.8122-.987 2.4208-1.3997 5.3488-1.1365.4159-.003.7108-.0953.917-.2245.2068-.1294.3541-.3142.4475-.552.1942-.4942.1546-1.2294-.1641-2.0406C19.5829 4.5557 17.9796 3 16 3c-.815 0-1.6476.1783-2.3456.9738m-.7517-.6595C13.8595 2.2238 15.0214 2 16 2c2.5204 0 4.4171 1.9443 5.1529 3.8172.3688.9388.4855 1.9536.164 2.7719-.1644.4184-.4429.7806-.8474 1.0339C20.068 9.8744 19.5726 10 19 10h-.0227l-.0226-.002c-2.9236-.2658-4.0464.2108-4.5096.7738-.0292.0354-.0273.0517-.0273.0528-.0001.0064.0021.0303.0286.0688.0582.0846.1909.1729.3542.1848 3.0091.2206 4.8231.8923 5.8858 1.8251C21.7763 13.86 22 15.0216 22 16c0 2.5204-1.9443 4.4171-3.8172 5.1529-.9388.3688-1.9536.4855-2.7719.164-.4184-.1644-.7806-.4429-1.0339-.8474C14.1256 20.068 14 19.5726 14 19v-.0227l.0021-.0226c.2657-2.9233-.2108-4.0461-.7737-4.5095-.0341-.0281-.0505-.0274-.0526-.0273h-.0001c-.0065 0-.0303.0022-.0689.0287-.0845.0582-.1728.1908-.1847.3541-.2203 3.0109-.8919 4.8259-1.8248 5.8892-.9568 1.0905-2.1187 1.3143-3.0973 1.3143-2.5204 0-4.4171-1.9443-5.1529-3.8172-.3688-.9388-.4855-1.9537-.164-2.7719.1644-.4185.4429-.7806.8474-1.0339.4015-.2514.8969-.377 1.4695-.377h.0227l.0226.002c2.9237.2658 4.0464-.2108 4.5096-.7738.0281-.0341.0274-.0505.0274-.0526v-.0002c0-.0064-.0022-.0303-.0287-.0688-.0582-.0846-.1909-.1729-.3542-.1849-3.009-.2205-4.823-.8922-5.8858-1.825C2.2237 10.1442 2 8.9825 2 8.0042 2 5.4837 3.9443 3.587 5.8172 2.8513c.9388-.3688 1.9536-.4855 2.7719-.164.4184.1643.7806.4429 1.0339.8474.2514.4015.377.8969.377 1.4695v.0227l-.002.0225c-.2658 2.9234.2107 4.0462.7736 4.5096.0341.028.0505.0274.0526.0273h.0001c.0065 0 .0303-.0022.0689-.0287.0845-.0582.1728-.1908.1847-.3542.2203-3.0108.8919-4.8258 1.8248-5.889"],filled:["M12.9027 3.3143C13.8595 2.2238 15.0214 2 16 2c2.5204 0 4.4171 1.9443 5.1529 3.8172.3688.9388.4855 1.9536.164 2.7719-.1644.4184-.4429.7806-.8474 1.0339C20.068 9.8744 19.5726 10 19 10h-.0227l-.0226-.002c-2.9236-.2658-4.0464.2108-4.5096.7738-.0292.0354-.0273.0528-.0273.0528-.0001.0064.0021.0303.0286.0688.0582.0846.1909.1729.3542.1848 3.0091.2206 4.8231.8923 5.8858 1.8251C21.7763 13.86 22 15.0216 22 16c0 2.5204-1.9443 4.4171-3.8172 5.1529-.9388.3688-1.9536.4855-2.7719.164-.4184-.1644-.7806-.4429-1.0339-.8474C14.1256 20.068 14 19.5726 14 19v-.0227l.0021-.0226c.2657-2.9233-.2108-4.0461-.7737-4.5095-.0341-.0281-.0505-.0274-.0526-.0273-.0064 0-.0304.0022-.069.0287-.0845.0582-.1728.1908-.1847.3541-.2203 3.0109-.8919 4.8259-1.8248 5.8892-.9568 1.0905-2.1187 1.3143-3.0973 1.3143-2.5204 0-4.4171-1.9443-5.1529-3.8172-.3688-.9388-.4855-1.9537-.164-2.7719.1644-.4185.4429-.7806.8474-1.0339.4015-.2514.8969-.377 1.4695-.377h.0227l.0226.002c2.9237.2658 4.0464-.2108 4.5096-.7738.0281-.0341.0274-.0505.0274-.0526 0-.0064-.0022-.0305-.0287-.069-.0582-.0846-.1909-.1729-.3542-.1849-3.009-.2205-4.823-.8922-5.8858-1.825C2.2237 10.1442 2 8.9825 2 8.0042 2 5.4837 3.9443 3.587 5.8172 2.8513c.9388-.3688 1.9536-.4855 2.7719-.164.4184.1643.7806.4429 1.0339.8474.2514.4015.377.8969.377 1.4695v.0227l-.002.0225c-.2658 2.9234.2107 4.0462.7736 4.5096.0341.028.0505.0274.0526.0273.0064 0 .0304-.0022.069-.0287.0845-.0582.1728-.1908.1847-.3542.2203-3.0108.8919-4.8258 1.8248-5.889"]},Pt={outline:["M13.853 1.0645a1 1 0 0 1 .6318 1.1094l-1.2929 7.3262H17.5a1.0001 1.0001 0 0 1 .8542 1.52l-7 11.5a1 1 0 0 1-1.839-.6938l1.2929-7.3262H6.5a1 1 0 0 1-.8542-1.5199l7-11.5a1 1 0 0 1 1.2072-.4157M12 13.5l-1.5 8.5 7-11.5H12l1.5-8.5-7 11.5z"],filled:["M13.853 1.0645a1 1 0 0 1 .6318 1.1094l-1.2929 7.3262H17.5a1.0001 1.0001 0 0 1 .8542 1.52l-7 11.5a1 1 0 0 1-1.839-.6938l1.2929-7.3262H6.5a1 1 0 0 1-.8542-1.5199l7-11.5a1 1 0 0 1 1.2072-.4157"]},Nt={unlocked:"Unlocked",locked:"Locked",lock_unknown:"Lock unknown",scheduled:"Scheduled",paused:"Charging paused",low_battery:"Battery low, not plugged in",charging:"Charging",lock:"Lock",unlock:"Unlock",climate:"Climate",locking:"Locking…",unlocking:"Unlocking…",jammed:"Lock jammed",electric:"electric",fuel:"fuel",fuel_level:"Fuel",time_left:"left",start_car:"Start car",stop_car:"Stop car",more:"More",flash:"Flash",honk:"Honk",honk_flash:"Honk & flash",confirm:"Tap again to confirm",charge:"Charge",charge_done_at:"Done at",charge_plugged_in:"Plugged in",charge_not_plugged_in:"Unplugged",charge_fault:"Charging fault",charge_wont_finish:"Won't finish in time",mode_daily:"Daily",mode_long_trip:"Long trip",mode_custom:"Custom",limit_locked:"The car sets the limit in this mode. Choose Custom to set your own.",limit_to_custom:"Changing the limit switches to Custom.",waiting_for_car:"Waiting for car",waiting_car_offline:"Waiting for the car to come online",car_refused:"Car refused the change",edit_schedule:"Edit charge schedule",end:"End",same_times:"Start and end can't be the same",climate_settings:"Climate settings",temperature:"Temperature",heat_front_left:"Front left seat",heat_front_right:"Front right seat",heat_rear_left:"Rear left seat",heat_rear_right:"Rear right seat",heat_steering_wheel:"Steering wheel",heat_off:"Off",heat_on:"On",heat_level:"Level",next_start_only:"Changes apply the next time the climate starts.",cold:"Battery cold",cold_and_low_soc:"Battery cold and low",cold_predicted:"Battery may get cold",cold_and_low_soc_predicted:"Battery may get cold and low",trip:"trip",trips:"trips",this_month:"This month",cabin_air_filter:"Cabin air filter",filter_excellent:"Excellent",filter_good:"Good",filter_moderate:"Moderate",filter_poor:"Poor",climate_running:"Running",climate_not_running:"Not running",climate_off:"Off",close:"Close",limit_advice:"90% is recommended to preserve the lifespan of the battery",limit_advice_polestar:"90% is Polestar-recommended to preserve the lifespan of the battery",purifying:"Purifying",climate_starting:"Starting…",climate_stopping:"Stopping…",climate_failed:"Didn't start",climate_failed_warning:"Climate didn't start",driving:"Driving",climate_on:"Climate on",climate_is_starting:"Climate starting…",ready_to_use:"Ready to use",in_use:"In use",power:"Power",charging_done:"Charging done",cooling_to:"Cooling to",heating_to:"Heating to",ventilating:"Ventilating",heating:"Heating",cooling:"Cooling",initializing:"Initializing",exterior:"Exterior",location:"Location",limit:"limit",doors_closed:"Doors closed",all_windows:"All windows",parked_since:"Parked since",set_limits:"Set charge and amp. limit",schedule:"Schedule",start:"Start",stop:"Stop",back:"Back",open_map:"Open map",location_off:"Location off",location_off_help:"The car's location entities are off or missing in Home Assistant.",lock_reduced:"Lock with reduced alarm",windows:"Windows",unlock_boot_text:"This unlocks the boot only, while the doors stay locked.",cancel:"Cancel",air_quality_tab:"Air quality",pm25:"PM2.5",aq_good:"Good",aq_moderate:"Moderate",at:"at",lights_and_horn:"Lights and horn",horn:"Horn",more_options:"More options",statistics:"Statistics",last_trip:"Last trip",since_reset:"Since reset",distance:"Distance",average_speed:"Average speed",average_consumption:"Average consumption",car_status:"Car status",car_health:"Car health",no_issues:"No issues",issues:"issues",service:"Service",lights:"Lights",fluids:"Fluids",brake_fluid:"Brake fluid",washer_fluid:"Washer fluid",coolant:"Coolant",specifications:"Specifications",drivetrain:"Drivetrain",battery_capacity:"Battery",model_year:"Year model",software:"Software",lights_brake:"Brake lights",lights_fog:"Fog lights",lights_position:"Position lights",lights_high_beam:"High beam lights",lights_low_beam:"Low beam lights",lights_drl:"Daytime running lights",lights_turn:"Turn indicator lights",lights_plate:"Registration plate",lights_side_marker:"Side marker lights",parked_today:"Last parked today at",parked_yesterday:"Last parked yesterday at",parked_on:"Last parked",target_soc:"Charge limit",charge_current_limit:"Charge current",done:"Done",unlock_boot:"Unlock boot",purify_air:"Purify air",start_charging:"Start charging",stop_charging:"Stop charging",override_schedule:"Override charge schedule",charge_schedule:"Charge schedule",sending:"Sending",sent:"Sent",not_sent:"Didn't send",command_done:"Done",start_climate:"Start climate",stop_climate:"Stop climate",stop_purifying:"Stop purifying",on:"on",off:"off",starts_at:"Starts",warnings:"warnings",door_fl:"Front left door",door_fr:"Front right door",door_rl:"Rear left door",door_rr:"Rear right door",window_fl:"Front left window",window_fr:"Front right window",window_rl:"Rear left window",window_rr:"Rear right window",sunroof:"Sunroof",tailgate:"Boot",hood:"Bonnet",fuel_flap:"Fuel flap",charge_port:"Charge port",open:"open",tyre_fl:"Front left",tyre_fr:"Front right",tyre_rl:"Rear left",tyre_rr:"Rear right",tyre_low:"low",tyre_very_low:"very low",tyre_high:"high",days:"days",maintenance_overdue:"Maintenance overdue",maintenance_due:"Maintenance due",dismiss:"Dismiss",charging_error:"Charging change failed",offline:"Car offline",last_seen:"seen",ago:"ago",open_windows:"Open windows",close_windows:"Close windows",open_boot:"Open boot",close_boot:"Close boot",open_sunroof:"Open sunroof",close_sunroof:"Close sunroof",air_quality:"Air",climate_timers:"Climate timers",next_climate_timer:"Next",timer_pending:"Sending to car…",every_day:"Every day",add_timer:"Add",new_timer:"New climate timer",edit_timer:"Climate timer",ready_at:"Ready at",repeat_weekly:"Repeat weekly",timer_on:"On",save:"Save",delete:"Delete",delete_confirm:"Tap again to delete",pick_a_day:"Pick at least one day",no_free_slot:"All timer slots are in use",every:"Every",climate_info:"Runs for 30 minutes at {temp}. The air purifier runs for the last 5 minutes.",aq_bad:"Bad",aq_unknown:"Unknown",today:"Today",tomorrow:"Tomorrow",outside:"outside",am:"AM",pm:"PM",outside_air_quality:"Outside air quality",outside_pollen:"Outside pollen",aq_in:"In",aq_updated:"Updated",aq_info_title:"Air quality",aq_info_purify:"Air purification cleans the air in the car over a five minute cycle.",aq_info_purify_detail:"While the climate runs, the air inside the car is purified during the last five minutes of the cycle.",aq_info_pm25:"Fine particles you can breathe in, generally 2.5 micrometres across or smaller.",aq_info_indicators:"Indicators",aq_info_good:"Little or no risk from air pollution in the car.",aq_info_moderate:"Some pollutants in the car may be a moderate health risk for people very sensitive to air pollution.",aq_info_bad:"Everyone in the car may start to feel health effects, and people sensitive to air pollution may feel serious ones.",aq_info_unknown:"The air quality in the car is not known and may need cleaning.",aq_info_outside:"Air quality around the car, to help you understand current pollution and decide on ventilation and climate settings.",pollen_none:"None",pollen_very_low:"Very low",pollen_low:"Low",pollen_moderate:"Moderate",pollen_high:"High",pollen_very_high:"Very high"};function Bt(t,e){return t?.[e]??Nt[e]}function Ft(t,e,i){const s=t?.minutes;if(!s)return"min";if("string"==typeof s)return s;let a="other";try{a=new Intl.PluralRules(i).select(e)}catch(t){}return s[a]??s.other??s.many??Object.values(s)[0]??"min"}const Vt={cable_bottom:"64px",cable_width:"54%",pulse_left:"56%",pulse_top:"48%",port_x:0,port_y:0,port_angle:0,port_tilt:0,back_scale:1,back_raise:0,back_shift:0},Ut={p2:"polestar2",xc40recharge:"xc40",ex40:"xc40"};function Rt(t){return t.toLowerCase().replace(/[^a-z0-9]/g,"")}const Qt=Object.fromEntries(Object.entries({v60:{cable_bottom:"22px",cable_width:"58%",pulse_left:"60%",pulse_top:"59%"},xc90:{cable_bottom:"44px",cable_width:"58%",pulse_left:"58%",pulse_top:"55%"},xc40:{cable_bottom:"14.2%",cable_width:"58.6%",pulse_left:"61%",pulse_top:"49%",port_x:-19,port_y:-2,port_angle:12,port_tilt:14},"polestar 2":{back_scale:.72,back_raise:8.1,cable_bottom:"14.2%",cable_width:"60.9%",port_x:-7.5,port_y:0,port_angle:0,port_tilt:0}}).map(([t,e])=>[Rt(t),e]));function jt(t){if(!t)return;const e=Rt(t);return Qt[Ut[e]??e]}const Kt={2023:{back:{back_scale:.891,back_raise:-.24,back_shift:1.3},compactRear:{x:5.6,y:-12.2,width:231.3,height:130.1},overhead:{x:17,y:14.2,width:758.4,height:426.6,transform:"rotate(180 396.2 227.5)"}}};function Wt(t,e){const[,i,s]=/\/\/car-images\.polestar\.com\/534\/(\d{4})\/.*\/(\d)\.png/.exec(t??"")??[];return s===String(e)?i:void 0}function Gt(t){return jt(t)===Qt.polestar2}const Zt="translate(349 10.5) scale(0.07) translate(-880 -680)",Yt=[[27.6,33.18],[32.42,33.18],[32.2,35],[32.06,35.65],[31.85,36.32],[31.46,36.97],[30.44,38.01],[30.17,39.21],[29.96,40.01],[27.6,40.01]],Jt={2023:[[32,35.45],[35.89,35.45],[35.72,36.91],[35.61,37.44],[35.43,37.98],[35.12,38.5],[34.29,39.35],[34.08,40.32],[33.91,40.97],[32,40.97]],2026:Yt,2027:Yt};const Xt=-21402,te=-20766,ee=67103,ie=37757;function se(t,e,i){const s=jt(t)||{},a=Gt(t)?Kt[Wt(i,4)??""]?.back:void 0;return{...Vt,...s,...a,...e}}const ae="#fb6608";const ne={exterior_studio_front:[.334,.308,.67,.817],exterior_studio_three_quarters_front_left:[.153,.303,.83,.811],exterior_studio_three_quarters_rear_left:[.195,.286,.839,.814],exterior_front:[.255,.185,.744,.825],exterior_front_transparent:[.255,.185,.744,.825],exterior_front_three_quarters:[.194,.216,.831,.81],exterior_front_three_quarters_transparent:[.194,.216,.831,.81],exterior_rear_three_quarters:[.225,.217,.824,.848],exterior_rear_three_quarters_transparent:[.225,.217,.824,.848]};const re={battery:["sensor:battery_soc","sensor:battery_level"],distance_to_empty_battery:["sensor:range_km","sensor:range"],distance_to_empty_tank:["sensor:fuel_range"],fuel_level:["sensor:fuel_level"],fuel_amount:["sensor:fuel_amount"],charging_connection_status:["sensor:charger_connection"],charging_status:["sensor:charging_status"],charging_time_left:["sensor:time_to_full"],charging_power:["sensor:charging_power"],charging_type:["sensor:charging_type"],charge_schedule_start:["time:charge_schedule_start","time:charge_timer_start"],charge_schedule:["switch:charging_schedule","switch:charge_timer"],charge_schedule_end:["time:charge_schedule_stop","time:charge_timer_stop"],climate_target_temperature:["number:climate_target_temperature","number:climate_temperature"],heat_front_left:["select:front_left_seat","select:climate_front_left_seat"],heat_front_right:["select:front_right_seat","select:climate_front_right_seat"],heat_rear_left:["select:rear_left_seat","select:climate_rear_left_seat"],heat_rear_right:["select:rear_right_seat","select:climate_rear_right_seat"],heat_steering_wheel:["select:steering_wheel","select:climate_steering_wheel"],lock_reduced:["button:lock_reduced_alarm","button:lock_reduced_guard","button:reduced_alarm"],charging_switch:["switch:charging"],odometer:["sensor:odometer","sensor:odometer_km"],software_version:["sensor:software_version"],trip_auto:["sensor:trip_meter_auto","sensor:trip_auto_km"],trip_manual:["sensor:trip_meter_manual","sensor:trip_manual_km"],avg_consumption:["sensor:avg_consumption"],avg_speed:["sensor:avg_speed"],avg_speed_auto:["sensor:avg_speed_auto"],light_status:["binary_sensor:light_failure","binary_sensor:light_warning"],brake_fluid:["binary_sensor:brake_fluid_problem","binary_sensor:brake_fluid_warning"],washer_fluid:["binary_sensor:washer_fluid_problem","binary_sensor:washer_fluid_warning"],coolant:["binary_sensor:engine_coolant_problem","binary_sensor:engine_coolant_warning"],lock:["lock:lock"],unlock_boot:["lock:tailgate_lock","lock:boot_lock"],location:["device_tracker:location","device_tracker:parked_location"],location_address:["sensor:location_address"],climatisation:["switch:climatization","switch:climate"],climate_time_left:["sensor:climate_time_remaining"],climate_active:["binary_sensor:climate_active"],climate_action:["sensor:climate_action"],air_purification:["switch:air_purification"],next_climate_timer:["sensor:next_climate_timer"],flash:["button:flash"],honk:["button:honk"],honk_flash:["button:honk_flash"],start_engine:["button:engine_remote_start"],stop_engine:["button:engine_remote_stop"],engine_status:["sensor:engine_remote_start_status"],target_soc:["number:target_soc"],target_soc_mode:["select:target_soc_setting_type"],cold_battery:["sensor:cold_battery_status"],trips_this_month:["sensor:trips_this_month"],distance_this_month:["sensor:distance_this_month"],cabin_air_filter:["sensor:cabin_air_filter"],in_use:["binary_sensor:in_use"],usage_mode:["sensor:usage_mode","sensor:availability_usage_mode"],exterior_temperature:["sensor:exterior_temperature","sensor:outside_temperature"],charge_current_limit:["number:charge_current_limit","number:amp_limit"],door_fl:["binary_sensor:door_fl","binary_sensor:door_front_left"],door_fr:["binary_sensor:door_fr","binary_sensor:door_front_right"],door_rl:["binary_sensor:door_rl","binary_sensor:door_rear_left"],door_rr:["binary_sensor:door_rr","binary_sensor:door_rear_right"],window_fl:["binary_sensor:window_fl","binary_sensor:window_front_left"],window_fr:["binary_sensor:window_fr","binary_sensor:window_front_right"],window_rl:["binary_sensor:window_rl","binary_sensor:window_rear_left"],window_rr:["binary_sensor:window_rr","binary_sensor:window_rear_right"],sunroof:["binary_sensor:sunroof"],tailgate:["binary_sensor:tailgate"],hood:["binary_sensor:hood"],fuel_flap:["binary_sensor:fuel_filler_flap","binary_sensor:tank_lid"],charge_port:["binary_sensor:charge_port"],tyre_warning:["binary_sensor:tyre_warning"],tyre_pressure_fl:["sensor:fl_tyre_pressure"],tyre_pressure_fr:["sensor:fr_tyre_pressure"],tyre_pressure_rl:["sensor:rl_tyre_pressure"],tyre_pressure_rr:["sensor:rr_tyre_pressure"],days_to_service:["sensor:days_to_service"],distance_to_service:["sensor:distance_to_service"],charging_error:["sensor:charging_error"],last_command:["sensor:last_command"],connection:["sensor:connection"],online:["binary_sensor:online","binary_sensor:available"],air_quality:["sensor:air_quality_index"],vehicle_info:["sensor:vehicle_info"],open_windows:["button:window_open","button:open_windows"],close_windows:["button:window_close","button:close_windows"],open_boot:["button:tailgate_control","button:open_tailgate"],close_boot:["button:tailgate_close","button:close_tailgate"],open_sunroof:["button:sunroof_open"],close_sunroof:["button:sunroof_close"]},oe=["binary_sensor:alarm_triggered","binary_sensor:battery_thermal_event","binary_sensor:any_door_open","binary_sensor:hood","binary_sensor:tailgate","binary_sensor:tyre_warning","binary_sensor:low_voltage_battery_warning","binary_sensor:low_voltage_battery","binary_sensor:brake_fluid_warning","binary_sensor:brake_fluid_problem","binary_sensor:engine_coolant_warning","binary_sensor:engine_coolant_problem","binary_sensor:oil_level_warning","binary_sensor:washer_fluid_warning","binary_sensor:washer_fluid_problem","binary_sensor:light_warning","binary_sensor:light_failure","binary_sensor:cabin_air_filter_replace","binary_sensor:service_warning","binary_sensor:service_required","update:software_update"];function le(t,e){if(e)return e.includes(".")?t.entities?.[e]?.device_id??void 0:e}function ce(t,e){const i=le(t,e);if(!i)return{entities:{}};const s=function(t,e){const i=new Map;for(const s of Object.values(t.entities??{})){if(s.device_id!==e||!s.translation_key)continue;const t=`${s.entity_id.split(".")[0]}:${s.translation_key}`;i.has(t)||i.set(t,s.entity_id)}return i}(t,i),a={};for(const[t,e]of Object.entries(re)){const i=e.map(t=>s.get(t)).find(Boolean);i&&(a[t]=i)}return a.warnings=oe.map(t=>s.get(t)).filter(t=>!!t),{entities:a,carImages:s.get("sensor:car_images"),deviceId:i}}function de(t,e){const i=t.states[e],s=i?.attributes?.friendly_name||e,a=t.entities?.[e]?.device_id,n=a?t.devices?.[a]:void 0;for(const t of[n?.name_by_user,n?.name])if(t&&s.startsWith(`${t} `))return s.slice(t.length+1);return s}function he(t,e){return"on"===t.states[e]?.state}const pe={x:10.5,y:4,width:168,height:94.5},ue={x:5.25,y:-16,width:231,height:130},ge={x:28,y:-1,width:187,height:105.2},me={x:66.5,y:-21,width:70,height:150.7,turned:!0},fe={x:17.5,y:7.75,width:164.5},ve=r`
  ha-card.compact {
    --c-text: #e4e4e4;
    --c-warn: #ff8a3d;
    --c-bad: #ff6b62;
    --c-charge: #58c777;
    --c-climate: #7cc4f0;
    box-sizing: border-box;
    height: 100%;
    min-height: 116px;
    container-type: inline-size;
    border-radius: var(--ha-card-border-radius, 12px);
    color: var(--c-text);
    font-family: var(--volvo-font-family, var(--ha-font-family-body, inherit));
    -webkit-tap-highlight-color: transparent;
  }
  ha-card.compact.light {
    --c-text: #1c1c1c;
    --c-warn: #b84700;
    --c-bad: #b3201a;
    --c-charge: #1f7a3c;
    --c-climate: #1f618c;
  }
  ha-card.compact.tappable {
    cursor: pointer;
  }
  ha-card.compact:focus-visible {
    outline: 2px solid var(--c-climate);
    outline-offset: 2px;
  }
  /* Over the picture, so it can't be hidden by it, and inside the edge, so a neighbour can't cover it. */
  ha-card.compact.bad::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 4;
    border: 2px solid var(--c-bad);
    border-radius: inherit;
    pointer-events: none;
  }
  .c-info {
    position: absolute;
    z-index: 2;
    inset: 12px 16px 13px;
    display: flex;
    flex-direction: column;
    pointer-events: none;
  }
  .c-name,
  .c-status {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .c-name {
    max-width: 60%;
    font-size: 13px;
    line-height: 18px;
    opacity: 0.75;
  }
  .c-level {
    font-size: 32px;
    font-weight: 300;
    line-height: 37px;
    letter-spacing: -0.5px;
    white-space: nowrap;
  }
  .c-range {
    margin-left: 6px;
    font-size: 14px;
    font-weight: 400;
    letter-spacing: 0;
    opacity: 0.8;
  }
  .c-status {
    margin-top: auto;
    font-size: 14px;
    line-height: 20px;
  }
  .c-status.quiet {
    opacity: 0.65;
  }
  .c-status.warn,
  .c-status.bad,
  .c-status.charge,
  .c-status.climate {
    font-weight: 500;
  }
  .c-status.warn {
    color: var(--c-warn);
  }
  .c-status.bad {
    color: var(--c-bad);
  }
  .c-status.charge {
    color: var(--c-charge);
  }
  .c-status.climate {
    color: var(--c-climate);
  }
  /* The car keeps clear of the range on a narrow card by getting smaller. */
  .c-pic {
    position: absolute;
    z-index: 1;
    right: 0;
    top: calc(50% - 1px);
    transform: translateY(-50%);
    width: clamp(72px, calc(100cqw - 135px), 175px);
    aspect-ratio: 175 / 114;
    overflow: visible;
    pointer-events: none;
  }
  .c-pic .ps-open-line {
    stroke-width: 11;
  }
  .c-lane {
    stroke: var(--c-text);
    stroke-opacity: 0.35;
    stroke-width: 2;
    stroke-dasharray: 16 12;
  }
  .offline .c-pic {
    opacity: 0.35;
    filter: grayscale(1);
  }
  .offline .c-level {
    opacity: 0.5;
  }
  .c-bar {
    position: absolute;
    z-index: 3;
    inset: auto 0 0;
    height: 3px;
    background: color-mix(in srgb, var(--c-text) 14%, transparent);
  }
  .c-fill {
    height: 100%;
    background: color-mix(in srgb, var(--c-text) 60%, transparent);
  }
  .c-fill.charge {
    background: var(--c-charge);
  }
  .c-fill.warn {
    background: var(--c-warn);
  }
  .c-target {
    position: absolute;
    bottom: 0;
    width: 2px;
    height: 8px;
    margin-left: -1px;
    background: var(--c-text);
  }
`,be={buttons:{button_lock:"Lock",button_climate:"Climate",button_engine:"Remote start",button_more:"More (…)"},tiles:{tile_charge:"Charge",tile_climate:"Climate",tile_exterior:"Exterior",tile_location:"Location"},picture:{warnings:"Warnings",air_quality:"Cabin air quality",charge_target:"Charge target",openings:"What's open",offline:"Car offline"},below:{maintenance:"Maintenance banner",address:"Address",away_location:'Street address and "Away"',trips:"This month's trips"}},_e={flash:"Flash",honk:"Honk",honk_flash:"Honk and flash",lock_reduced:"Lock with reduced alarm",unlock_boot:"Unlock boot",open_boot:"Open boot",close_boot:"Close boot",open_windows:"Open windows",close_windows:"Close windows",open_sunroof:"Open sunroof",close_sunroof:"Close sunroof",air_purification:"Purify air"};function ye(t,e){return Array.isArray(t.hide)&&t.hide.includes(e)}function we(t){return(Array.isArray(t)?t:[]).map(t=>"string"==typeof t?{entity:t}:t).filter(t=>"string"==typeof t?.entity&&t.entity.includes("."))}const xe="sensor",ke="binary_sensor",$e=[{title:"Battery and charging",icon:"mdi:battery-charging",roles:[["battery","Battery level",[xe]],["distance_to_empty_battery","Electric range",[xe]],["charging_connection_status","Charging cable",[xe,ke]],["charging_status","Charging status",[xe]],["charging_time_left","Charging time left",[xe]],["charging_power","Charging power",[xe]],["charging_type","Charging type (AC or DC)",[xe]],["charging_switch","Start and stop charging",["switch"]],["target_soc","Charge limit",["number","input_number"]],["target_soc_mode","Charge limit mode",["select"]],["charge_current_limit","Charge current",["number","input_number"]],["charge_schedule","Charge schedule on or off",["switch"]],["charge_schedule_start","Charge schedule start",["time"]],["charge_schedule_end","Charge schedule end",["time"]],["charging_error","Last charging error",[xe]],["cold_battery","Cold battery",[xe]]]},{title:"Fuel and engine",icon:"mdi:gas-station",roles:[["fuel_level","Fuel level (%)",[xe]],["fuel_amount","Fuel amount",[xe]],["distance_to_empty_tank","Fuel range",[xe]],["start_engine","Remote start",["button"]],["stop_engine","Remote stop",["button"]],["engine_status","Engine running",[xe,ke]]]},{title:"Lock and commands",icon:"mdi:lock",roles:[["lock","Lock",["lock"]],["lock_reduced","Lock with reduced alarm",["button"]],["unlock_boot","Unlock boot",["lock","button"]],["open_boot","Open boot",["button"]],["close_boot","Close boot",["button"]],["open_windows","Open windows",["button"]],["close_windows","Close windows",["button"]],["open_sunroof","Open sunroof",["button"]],["close_sunroof","Close sunroof",["button"]],["flash","Flash",["button"]],["honk","Honk",["button"]],["honk_flash","Honk and flash",["button"]],["last_command","Last command",[xe]]]},{title:"Climate and air",icon:"mdi:fan",roles:[["climatisation","Climate switch",["switch"]],["start_climatisation","Start climate",["button"]],["stop_climatisation","Stop climate",["button"]],["climate_active","Climate running",[ke]],["climate_action","Heating or cooling",[xe]],["climate_time_left","Climate time left",[xe]],["climate_target_temperature","Climate temperature",["number"]],["heat_front_left","Front left seat heating",["select"]],["heat_front_right","Front right seat heating",["select"]],["heat_rear_left","Rear left seat heating",["select"]],["heat_rear_right","Rear right seat heating",["select"]],["heat_steering_wheel","Steering wheel heating",["select"]],["cabin_air_filter","Cabin air filter",[xe]],["next_climate_timer","Next climate timer",[xe]],["air_purification","Purify air",["switch"]],["air_quality","Cabin air quality",[xe]],["exterior_temperature","Outside temperature",[xe]],["weather_condition","Weather at the car",[xe]],["weather","Weather, if the car has none",["weather"]]]},{title:"Doors and windows",icon:"mdi:car-door",roles:[["door_fl","Front left door",[ke]],["door_fr","Front right door",[ke]],["door_rl","Rear left door",[ke]],["door_rr","Rear right door",[ke]],["window_fl","Front left window",[ke]],["window_fr","Front right window",[ke]],["window_rl","Rear left window",[ke]],["window_rr","Rear right window",[ke]],["sunroof","Sunroof",[ke]],["tailgate","Boot",[ke]],["hood","Bonnet",[ke]],["fuel_flap","Fuel flap",[ke]],["charge_port","Charge port",[ke]]]},{title:"Tyres and service",icon:"mdi:car-wrench",roles:[["tyre_warning","Tyre warning",[ke]],["tyre_pressure_fl","Front left tyre pressure",[xe]],["tyre_pressure_fr","Front right tyre pressure",[xe]],["tyre_pressure_rl","Rear left tyre pressure",[xe]],["tyre_pressure_rr","Rear right tyre pressure",[xe]],["days_to_service","Days to service",[xe]],["distance_to_service","Distance to service",[xe]],["light_status","Lights",[ke]],["brake_fluid","Brake fluid",[ke]],["washer_fluid","Washer fluid",[ke]],["coolant","Coolant",[ke]]]},{title:"Location, trips and car details",icon:"mdi:map-marker",roles:[["location","Location",["device_tracker"]],["location_address","Address",[xe]],["in_use","In use",[ke]],["usage_mode","Usage mode",[xe]],["online","Online",[ke]],["connection","Connection",[xe]],["odometer","Odometer",[xe]],["trip_auto","Last trip",[xe]],["trip_manual","Trip since reset",[xe]],["trips_this_month","Trips this month",[xe]],["distance_this_month","Distance this month",[xe]],["avg_speed_auto","Average speed, last trip",[xe]],["avg_speed","Average speed since reset",[xe]],["avg_consumption","Average consumption",[xe]],["software_version","Software version",[xe]],["vehicle_info","Vehicle info",[xe]]]}],Ce=["volvo_au","polestar","volvo"],Se=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i;function Ae(t){const e=Se.exec(t??"");if(!e)return;const i=3===e[1].length?e[1].replace(/./g,"$&$&"):e[1];return[0,2,4].map(t=>parseInt(i.slice(t,t+2),16))}function qe(t){return Array.isArray(t)?`#${t.map(t=>Number(t).toString(16).padStart(2,"0")).join("")}`:"string"==typeof t&&t?t:void 0}const Ie=[["cable_bottom","Cable height",0,50,.1,"%"],["cable_width","Cable length",30,90,.1,"%"],["port_x","Plug left or right",-80,80,1,""],["port_y","Plug up or down",-80,80,1,""],["port_angle","Plug angle",-90,90,1,"°"],["port_tilt","Flap angle",-90,90,1,"°"],["back_scale","Car size from behind",.5,1.5,.01,"×"]],Le=t=>"compact"===t?20:0;function Te(t){if("number"==typeof t)return t;const e=/^(-?[\d.]+)\s*(px|%)$/.exec(t??"");return e?Math.round(10*("px"===e[2]?Number(e[1])/340*100:Number(e[1])))/10:void 0}const Me=[["buttons","Button bar",be.buttons],["actions","Commands",_e],["tiles","Tiles",be.tiles],["picture","On the picture",be.picture],["below","Below the tiles",be.below]],Ee={device:"Car",name:"Name",layout:"Layout",tap_action:"Tap",header:"Header",appHeaderStat:"Big number",controls:"Button bar and tiles",show_actions:"Tap the picture for actions",show_climate_timers:"Climate timers",locale:"Language for plurals (e.g. en-GB)",background_mode:"Card background",charge_time:"Charging time",show_power:"Charging power",open_warn_minutes:"Warn when something is left open for",low_battery_warning:"Warn when unplugged at or below (0 for never)",custom_buttons:"Your buttons",custom_readings:"Your readings",warnings:"Warnings",climate_timers:"Climate timer switches",fuel_tank_capacity_l:"Fuel tank size",cable_custom:"Adjust the charging cable",model:"Model",...Object.fromEntries(Me.map(([t,e])=>[`shown_${t}`,e])),...Object.fromEntries($e.flatMap(t=>t.roles.map(([t,e])=>[`entity_${t}`,e]))),...Object.fromEntries(Ie.map(([t,e])=>[`cable_${t}`,e])),background_light:"Light mode colour",background_dark:"Dark mode colour",accent_mode:"Accent colour",accentColor:"Accent",font_mode:"Font",fontFamily:"Font (CSS font-family)",square_corners:"Square card corners",view_parked:"Parked",view_plugged_in:"Plugged in",view_driving:"Driving",view_climate:"Climate running",climate_effect:"Climate animation",show_openings:"Show open doors and windows on the overhead view",fallback:"Fallback picture URL"},Oe="'Polestar Unica', 'Hedvig Letters Sans', sans-serif",ze={climate_effect:"Automatic follows what the car is doing.",shown_actions:"Unticked commands are gone from the … menu and from the Polestar layout's pages.",open_warn_minutes:"Doors, the boot and the bonnet warn at once while the car is locked.",custom_buttons:"Buttons, scripts, scenes and switches ask for a second tap. Anything else, such as a select, opens.",custom_readings:"Tap one on the card for its history.",warnings:"Leave empty for the car's own.",climate_timers:"Leave empty for the car's own.",cable_custom:"For a car whose cable doesn't meet the charge port. Shows on the card while the car is plugged in.",model:"Leave empty for the car's own. It picks the cable's place and the accent colour.",layout:"Polestar app: big charge and range, the car from above, and four tiles that each open a page. Compact: one short card with the level, range and what the car is doing, and no controls.",tap_action:"What a tap on the card does. Opens the battery's history when not set.",background_mode:"Paint colour works it out from the car's paint (Volvo C3 only). CSS takes anything else, such as a gradient.",font_mode:"Polestar Unica isn't included: add your own copy as a dashboard resource, or the card shows Hedvig.",accent_mode:"Automatic is the Volvo app's orange, or Polestar orange on a Polestar. Paint colour needs Volvo C3.",view_climate:'"app" plays the Volvo app\'s heating and cooling animation (Volvo C3 only).',show_climate_timers:"The car's climate timers, with an editor, in the Climate tile's panel (Polestar layout: the Climate page). Needs the Climate timers option of Volvo C3 or Polestar C3.",show_openings:"Volvo C3 builds it from the car's own layers; on a Polestar 2 the card draws what's open in orange. Off keeps the usual picture.",fallback:"Shown when the car's own pictures can't be loaded."};let He=class extends ct{constructor(){super(...arguments),this.picked={}}setConfig(t){JSON.stringify(t)!==JSON.stringify(this.config)&&(this.picked={}),this.config=t}deviceId(t){if(t)return t.includes(".")?this.hass?.entities?.[t]?.device_id??void 0:t}pictureNames(t){return Object.entries(this.pictures(t)).filter(([t,e])=>"string"==typeof e&&/^https?:\/\//.test(e)&&!t.startsWith("top_view_component_")).map(([t])=>t).sort()}found(t){return this.hass&&t.device?ce(this.hass,t.device).entities:{}}shownOptions(t,e,i){const s=Object.entries(e);if("tiles"===t&&"polestar"!==i.layout)return s.filter(([t])=>"tile_charge"===t||"tile_climate"===t);if("below"===t&&"polestar"===i.layout)return s.filter(([t])=>"address"!==t);if("actions"!==t)return s;const a={...this.found(i),...i.entities??{}},n=s.filter(([t])=>a[t]);return n.length?n:s}pictures(t){if(!t||!this.hass)return{};const e=Object.values(this.hass.entities??{}).find(e=>e.device_id===t&&"car_images"===e.translation_key&&e.entity_id.startsWith("sensor."));return e?this.hass.states[e.entity_id]?.attributes??{}:{}}backPicture(t){if(t.images?.exterior_back)return;const e=this.pictures(this.deviceId(t.device))[t.images?.views?.plugged_in??"exterior_back"];return"string"==typeof e?e:void 0}carModel(t){const e=this.deviceId(t.device);return t.model||(e?this.hass?.devices?.[e]?.model??void 0:void 0)?.replace(/\s*\(\d{4}\)\s*$/,"")}extraForm(t){const e={charge_time:t.charge_time??"both",show_power:t.show_power??!0,open_warn_minutes:t.open_warn_minutes??10,low_battery_warning:t.low_battery_warning??Le(t.layout),warnings:t.entities?.warnings??[],climate_timers:t.entities?.climate_timers??[],fuel_tank_capacity_l:t.entities?.fuel_tank_capacity_l,model:t.model,cable_custom:this.picked.cable??!!Object.keys(t.overlay??{}).length};for(const[i,,s]of Me)e[`shown_${i}`]=this.shownOptions(i,s,t).map(([t])=>t).filter(e=>!ye(t,e));for(const i of["custom_buttons","custom_readings"]){const s=we(t[i]);e[i]=s.map(t=>t.entity),s.forEach((t,s)=>{e[`${i}_name_${s}`]=t.name,e[`${i}_icon_${s}`]=t.icon})}for(const i of $e)for(const[s]of i.roles)e[`entity_${s}`]=t.entities?.[s]||void 0;const i=se(this.carModel(t),t.overlay,this.backPicture(t));for(const[t]of Ie)e[`cable_${t}`]=Te(i[t]);return e}toForm(t){const e=t.background,i=t.images?.views??{},s=t=>void 0===t||Se.test(t),a="object"==typeof e?e.light:"car"===e?void 0:e,n="object"==typeof e?e.dark:"car"===e?void 0:e,r=this.picked.background??(e?"car"===e?"car":s(a)&&s(n)?"custom":"css":"theme"),o="car"===t.accentColor?void 0:t.accentColor,l=this.picked.accent??(t.accentColor?"car"===t.accentColor?"car":s(o)?"custom":"css":"auto");return{...this.extraForm(t),device:this.deviceId(t.device),name:t.name,layout:"polestar"===t.layout||"compact"===t.layout?t.layout:"default",tap_action:t.tap_action,header:t.header??"classic",appHeaderStat:t.appHeaderStat??"battery",controls:t.controls??!1,show_actions:t.show_actions??!0,show_climate_timers:t.show_climate_timers??!0,locale:t.locale,background_mode:r,background_light:"custom"===r?Ae(a):a,background_dark:"custom"===r?Ae(n):n,accent_mode:l,accentColor:"custom"===l?Ae(o):o,font_mode:this.picked.font??(t.fontFamily?t.fontFamily===Oe?"polestar":"custom":"default"),fontFamily:t.fontFamily,square_corners:t.square_corners??!0,view_parked:i.parked,view_plugged_in:i.plugged_in,view_driving:i.driving,view_climate:i.climate,climate_effect:t.images?.climate_effect??"auto",show_openings:t.images?.show_openings??!0,fallback:t.images?.fallback}}toConfig(t){const e=this.config??{type:"custom:volvo-car-card"},i={...e},s=(t,e)=>{void 0===e||""===e?delete i[t]:i[t]=e},a=this.deviceId(e.device);s("device",(t.device??"")===(a??"")?e.device:t.device),s("name",t.name),s("layout","polestar"===t.layout||"compact"===t.layout?t.layout:void 0),"compact"===t.layout&&s("tap_action",t.tap_action),s("header","classic"===t.header?void 0:t.header),s("appHeaderStat","app"===t.header&&"range"===t.appHeaderStat?"range":void 0),s("controls",!!t.controls||void 0),s("show_actions",!1!==t.show_actions&&void 0),s("show_climate_timers",!1!==t.show_climate_timers&&void 0),s("locale",t.locale);const[n,r]=[qe(t.background_light),qe(t.background_dark)];s("background","car"===t.background_mode?"car":"custom"!==t.background_mode&&"css"!==t.background_mode||!n&&!r?void 0:{...r?{dark:r}:{},...n?{light:n}:{}}),s("accentColor","car"===t.accent_mode?"car":"custom"===t.accent_mode||"css"===t.accent_mode?qe(t.accentColor):void 0),s("fontFamily","default"===t.font_mode?void 0:"polestar"===t.font_mode?Oe:t.fontFamily),s("square_corners",!1!==t.square_corners&&void 0);const o={...e.images??{}},l={...o.views??{}};for(const[e,i]of[["parked",t.view_parked],["plugged_in",t.view_plugged_in],["driving",t.view_driving],["climate",t.view_climate]])i?l[e]=i:delete l[e];return Object.keys(l).length?o.views=l:delete o.views,"heating"===t.climate_effect||"cooling"===t.climate_effect?o.climate_effect=t.climate_effect:delete o.climate_effect,!1===t.show_openings?o.show_openings=!1:delete o.show_openings,t.fallback?o.fallback=t.fallback:delete o.fallback,Object.keys(o).length?i.images=o:delete i.images,this.extraConfig(t,e,i,s),i}extraConfig(t,e,i,s){s("charge_time","both"===t.charge_time?void 0:t.charge_time),s("show_power",!1!==t.show_power&&void 0),s("open_warn_minutes",10===t.open_warn_minutes?void 0:t.open_warn_minutes),t.low_battery_warning!==(e.low_battery_warning??Le(e.layout))&&s("low_battery_warning",t.low_battery_warning===Le(i.layout)?void 0:t.low_battery_warning),s("model",t.model);const a=Me.flatMap(([t,,i])=>this.shownOptions(t,i,e).map(([e])=>[t,e])),n=a.map(([,t])=>t),r=[...(e.hide??[]).filter(t=>!n.includes(t)),...a.filter(([e,i])=>!(t[`shown_${e}`]??[]).includes(i)).map(([,t])=>t)];s("hide",r.length?r:void 0);for(const i of["custom_buttons","custom_readings"]){const a=we(e[i]),n=(t[i]??[]).filter(Boolean),r=n.length===a.length&&n.every((t,e)=>t===a[e].entity),o=n.map((e,s)=>{const n=r?{name:t[`${i}_name_${s}`],icon:t[`${i}_icon_${s}`]}:a.find(t=>t.entity===e);return{entity:e,...n?.name?{name:n.name}:{},...n?.icon?{icon:n.icon}:{}}});s(i,o.length?o:void 0)}const o={...e.entities??{}},l=(t,e)=>{const i=!e||Array.isArray(e)&&!e.length,s=o[t];i?""===s||Array.isArray(s)&&!s.length||delete o[t]:o[t]=e};for(const e of $e)for(const[i]of e.roles)l(i,t[`entity_${i}`]);l("warnings",t.warnings),l("climate_timers",t.climate_timers),l("fuel_tank_capacity_l",t.fuel_tank_capacity_l),Object.keys(o).length||!i.device?i.entities=o:delete i.entities;const c={...e.overlay??{}};if(t.cable_custom){const s=se(this.carModel(i),void 0,this.backPicture(i)),a=se(this.carModel(e),e.overlay,this.backPicture(e));for(const[e,,,,,i]of Ie){const n=t[`cable_${e}`];void 0!==n&&n!==Te(a[e])&&(n===Te(s[e])?delete c[e]:c[e]="%"===i?`${n}%`:n)}}t.cable_custom&&Object.keys(c).length?i.overlay=c:delete i.overlay}schema(t){const e="compact"===t.layout,i=this.config,s=this.pictureNames(t.device),a=(t=[])=>({select:{mode:"dropdown",custom_value:!0,options:[...t,...s.map(t=>({value:t,label:t}))]}}),n=t=>({select:{mode:"dropdown",options:t.map(([t,e])=>({value:t,label:e}))}}),r=(t,e,i)=>({type:"expandable",name:"",title:t,icon:e,schema:i}),o=t=>"custom"===t?{color_rgb:{}}:{text:{}},l=(e,i)=>[{name:e,selector:{entity:{multiple:!0,reorder:!0,...i}}},...(t[e]??[]).map((t,i)=>({type:"grid",name:"",schema:[{name:`${e}_name_${i}`,selector:{text:{}}},{name:`${e}_icon_${i}`,selector:{icon:{}}}]}))];return[{name:"device",selector:{device:{filter:Ce.map(t=>({integration:t}))}}},{name:"name",selector:{text:{}}},{name:"layout",selector:n([["default","Volvo app"],["polestar","Polestar app"],["compact","Compact"]])},...e?[{name:"tap_action",selector:{ui_action:{actions:["more-info","navigate","url","none"]}}}]:[],..."polestar"===t.layout||e?[]:[{type:"grid",name:"",schema:[{name:"header",selector:n([["app","App"],["classic","Classic"]])},..."app"===t.header?[{name:"appHeaderStat",selector:n([["battery","Battery %"],["range","Range"]])}]:[]]},{type:"grid",name:"",schema:[{name:"controls",selector:{boolean:{}}},{name:"show_actions",selector:{boolean:{}}}]}],r("What's shown","mdi:eye",[...Me.filter(([i])=>(!e||"picture"===i)&&("buttons"!==i||"polestar"!==t.layout&&t.controls)&&("tiles"!==i||"polestar"===t.layout||t.controls)&&("actions"!==i||"polestar"===t.layout||t.controls)).map(([t,,e])=>({name:`shown_${t}`,selector:{select:{multiple:!0,mode:"list",options:this.shownOptions(t,e,i).map(([t,e])=>({value:t,label:e}))}}})),...e?[]:[{name:"show_climate_timers",selector:{boolean:{}}}]]),r("Charging and alerts","mdi:ev-station",[{name:"charge_time",selector:n([["both","Time left and finish time"],["left","Time left"],["done","Finish time"],["none","Neither"]])},...e?[]:[{name:"show_power",selector:{boolean:{}}}],{name:"open_warn_minutes",selector:{number:{min:0,max:120,step:1,mode:"slider",unit_of_measurement:"min"}}},{name:"low_battery_warning",selector:{number:{min:0,max:80,step:5,mode:"slider",unit_of_measurement:"%"}}}]),...e?[]:[r("Your own buttons and readings","mdi:plus-box-multiple",[...l("custom_buttons",{filter:{domain:["button","input_button","script","scene","automation","switch","input_boolean","light","fan","select","input_select","number","input_number","cover","climate"]}}),...l("custom_readings",{})])],{type:"expandable",name:"",title:"Look",icon:"mdi:palette",schema:[{name:"background_mode",selector:n([["theme","Theme default"],["car","Paint colour"],["custom","Custom"],["css","CSS"]])},..."custom"===t.background_mode||"css"===t.background_mode?[{type:"grid",name:"",schema:[{name:"background_light",selector:o(t.background_mode)},{name:"background_dark",selector:o(t.background_mode)}]}]:[],{name:"accent_mode",selector:n([["auto","Automatic"],["car","Paint colour"],["custom","Custom"],["css","CSS"]])},..."custom"===t.accent_mode||"css"===t.accent_mode?[{name:"accentColor",selector:o(t.accent_mode)}]:[],{name:"font_mode",selector:n([["default","Default (Volvo Novum or Hedvig)"],["polestar","Polestar Unica"],["custom","Custom"]])},..."custom"===t.font_mode?[{name:"fontFamily",selector:{text:{}}}]:[],..."polestar"===t.layout?[{name:"square_corners",selector:{boolean:{}}}]:[],{name:"locale",selector:{text:{}}}]},{type:"expandable",name:"",title:"Pictures",icon:"mdi:car-side",schema:[...e?[]:[{name:"view_parked",selector:a()},{name:"view_plugged_in",selector:a()},{name:"view_driving",selector:a()},{name:"view_climate",selector:a([{value:"app",label:"app (Volvo app animation)"}])}],..."app"!==t.view_climate||e?[]:[{name:"climate_effect",selector:n([["auto","Automatic"],["heating","Heating"],["cooling","Cooling"]])}],{name:"show_openings",selector:{boolean:{}}},{name:"fallback",selector:{text:{}}},{name:"model",selector:{text:{}}},...e?[]:[{name:"cable_custom",selector:{boolean:{}}}],...t.cable_custom&&!e?Ie.map(([t,,e,i,s,a])=>({name:`cable_${t}`,selector:{number:{min:e,max:i,step:s,mode:"slider",...a?{unit_of_measurement:a}:{}}}})):[]]},r("Entities","mdi:format-list-bulleted",[...$e.map(t=>r(t.title,t.icon,[...t.roles.map(([t,,e])=>({name:`entity_${t}`,selector:{entity:{filter:{domain:e}}}})),..."Fuel and engine"===t.title?[{name:"fuel_tank_capacity_l",selector:{number:{min:0,max:150,step:1,mode:"box",unit_of_measurement:"L"}}}]:[],..."Climate and air"===t.title?[{name:"climate_timers",selector:{entity:{multiple:!0,filter:{domain:"switch"}}}}]:[],..."Tyres and service"===t.title?[{name:"warnings",selector:{entity:{multiple:!0,filter:{domain:["binary_sensor","update"]}}}}]:[]]))])]}changed(t){t.stopPropagation();const e=t.detail.value;this.picked={background:e.background_mode,accent:e.accent_mode,cable:!!e.cable_custom,font:e.font_mode};const i=this.toConfig(e);this.config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}label(t){const e=/^(custom_buttons|custom_readings)_(name|icon)_(\d+)$/.exec(t);if(!e)return Ee[t]??t;const i=we(this.config?.[e[1]])[Number(e[3])]?.entity??"",s=this.hass?.states[i]?.attributes?.friendly_name??i;return`${"name"===e[2]?"Name":"Icon"}: ${s}`}helper(t){if(!t.startsWith("entity_")||!this.config)return ze[t];const e=t.slice(7),i=this.found(this.config)[e];return""===this.config.entities?.[e]?"Turned off in YAML":"string"==typeof i?`Found: ${i}`:void 0}render(){if(!this.hass||!this.config)return K;const t=this.toForm(this.config);return R`<ha-form
      .hass=${this.hass}
      .data=${t}
      .schema=${this.schema(t)}
      .computeLabel=${t=>this.label(t.name)}
      .computeHelper=${t=>this.helper(t.name)}
      @value-changed=${this.changed}
    ></ha-form>`}};t([gt({attribute:!1})],He.prototype,"hass",void 0),t([mt()],He.prototype,"config",void 0),t([mt()],He.prototype,"picked",void 0),He=t([ht("volvo-car-card-editor")],He);const De=/^switch\..+_climate_timer(?:_(\d+))?$/,Pe=new Set(["climate_timer","climate_timer_single"]);function Ne(t,e,i){let s;if(i?.length)s=[...i];else{if(!e)return[];s=Object.values(t.entities??{}).filter(t=>{return t.device_id===e&&(i=t.entity_id,s=t.translation_key,!!i.startsWith("switch.")&&(!(!s||!Pe.has(s))||De.test(i)));var i,s}).map(t=>t.entity_id)}const a=e=>{const i=Number(t.states[e]?.attributes?.slot);if(Number.isFinite(i)&&i>0)return i;const s=De.exec(e);return s?.[1]?Number(s[1]):1};return s.sort((t,e)=>a(t)-a(e)||t.localeCompare(e))}function Be(t,e){const i=[];for(const s of e){const e=t.states[s];if(!e)continue;const a=e.attributes??{};if(!0===a.empty||"unknown"===e.state)continue;const n="unavailable"===e.state;n&&!a.ready_at||i.push({entity:s,slot:Number(a.slot)||i.length+1,readyAt:"string"==typeof a.ready_at?a.ready_at:void 0,weekdays:Array.isArray(a.weekdays)?a.weekdays.map(t=>String(t).toLowerCase()):[],repeat:!!a.repeat,pending:"pending"===a.sync_status,on:"on"===e.state,unavailable:n})}return i}const Fe=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function Ve(t,e,i="short"){const s=new Date(2024,0,1+t);try{return s.toLocaleDateString(e,{weekday:i})}catch(t){return s.toLocaleDateString(void 0,{weekday:i})}}const Ue=Fe;function Re(t){const e=/^(\d{1,2}):(\d{2})/.exec(t??"");return e?60*Number(e[1])+Number(e[2]):1440}const Qe=r`
  /* One weight and two sizes, as Polestar's identity has it. */
  ha-card.ps * {
    font-weight: 400 !important;
  }
  ha-card.ps {
    --ps-display: 30px;
    --ps-text-size: 15px;
    font-size: var(--ps-text-size);
    letter-spacing: -0.02em;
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
  ha-card.ps.square {
    --ha-card-border-radius: 0;
    border-radius: 0;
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
    font-size: var(--ps-display);
    line-height: 1.1;
    letter-spacing: -0.04em;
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
  /* The charge limit: a thin tick standing a little proud of the bar, like the app's. */
  .ps-limit {
    position: absolute;
    top: -4px;
    bottom: -4px;
    width: 2px;
    margin-left: -1px;
    background: var(--ps-text);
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
    font-size: var(--ps-text-size);
    color: var(--ps-sub);
  }
  .ps-status {
    font-size: var(--ps-text-size);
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
    font-size: var(--ps-text-size);
    padding-right: 24px;
  }
  .ps-tile-value {
    font-size: var(--ps-text-size);
    color: var(--volvo-accent-color);
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  /* A command under way reads plain, like the app's "Unlocking" and "Starting". */
  .ps-tile-value.pending {
    color: var(--ps-text);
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
    font-size: var(--ps-text-size);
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
    font-size: var(--ps-text-size);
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
    font-size: var(--ps-display);
  }
  .ps-subline {
    font-size: var(--ps-display);
    color: var(--ps-sub);
  }
  .ps-small {
    font-size: var(--ps-text-size);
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
    font-size: var(--ps-text-size);
    cursor: pointer;
  }
  .ps-action.big {
    min-height: 72px;
    font-size: var(--ps-display);
  }
  .ps-action.stop {
    background: var(--volvo-accent-color);
    color: var(--ps-on-accent);
  }
  .ps-climate-info {
    margin: 6px 16px 0;
    font-size: var(--ps-text-size);
    color: var(--ps-sub);
  }
  .ps-timers {
    padding: 0 16px 12px;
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
    font-size: var(--ps-text-size);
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
    font-size: var(--ps-display);
    line-height: 1.1;
  }
  .ps-section {
    padding: 14px 16px 4px;
    font-size: var(--ps-text-size);
  }
  .ps-row {
    display: grid;
    grid-template-columns: 44px 1fr 44px;
    align-items: center;
    padding: 6px 16px;
    border-bottom: 1px solid var(--ps-track);
    font-size: var(--ps-text-size);
    text-align: center;
  }
  .ps-row.plain {
    grid-template-columns: 1fr auto;
    text-align: left;
  }
  .ps-notes {
    padding: 4px 16px 0;
  }
  .ps-notes:empty {
    display: none;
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
`,je=r`
  .ps-toast {
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 8px 10px 16px;
    border-radius: 18px;
    background: #1f1f1f;
    color: #fff;
    border: 1px solid rgba(255, 255, 255, 0.18);
    z-index: 4;
  }
  .ps-toast button {
    margin-left: auto;
    width: 32px;
    height: 32px;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 20px;
    cursor: pointer;
  }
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
    font-size: var(--ps-text-size);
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
  }
  .ps-dialog-text {
    font-size: var(--ps-text-size);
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
    font-size: var(--ps-text-size);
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
    font-size: var(--ps-text-size);
  }
  .ps-page-body .ps-kv {
    padding: 0;
    border: 0;
  }
  .ps-kv.big {
    font-size: var(--ps-display);
  }
  .ps-kv > div:last-child {
    text-align: right;
  }
  .ps-kv.big > div:last-child {
    text-align: left;
  }
  .ps-section-title {
    padding: 22px 16px 4px;
    font-size: var(--ps-display);
  }
  .ps-section-title.small {
    padding-top: 28px;
    font-size: var(--ps-text-size);
  }
  .ps-dim {
    color: var(--ps-sub);
  }
  .ps-kv > div.ps-left {
    text-align: left;
  }
  .ps-bad {
    color: var(--error-color, #e5533d);
  }
  .ps-kv.ps-aq {
    font-size: var(--ps-text-size);
    padding: 12px 16px;
  }
  .ps-aq-val {
    color: var(--ps-sub);
    font-size: var(--ps-text-size);
  }
  .ps-aq-text {
    font-size: var(--ps-text-size);
    line-height: 1.35;
  }
  .ps-aq-foot {
    padding: 22px 16px 16px;
    font-size: var(--ps-text-size);
    color: var(--ps-sub);
  }
  .ps-aq-info .ps-headline {
    font-size: var(--ps-display);
    line-height: 1.15;
    margin-bottom: 12px;
  }
  .ps-info {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 1px solid var(--ps-track);
    background: transparent;
    color: inherit;
    font: italic 600 16px/1 serif;
    cursor: pointer;
    padding: 0;
    justify-self: end;
  }
  .ps-meta {
    text-align: right;
    font-size: var(--ps-text-size);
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
`;var Ke;const We=18e4,Ge=9e5,Ze="88% center / auto 108%",Ye="–",Je="Hedvig Letters Sans";"undefined"!=typeof FontFace&&document.fonts&&([...document.fonts].some(t=>t.family.replace(/"/g,"")===Je)||document.fonts.add(new FontFace(Je,'url(data:font/woff2;base64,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) format("woff2")',{display:"swap"})));const Xe="volvo-car-card:dismissed-maintenance",ti="volvo-car-card-dismissed";function ei(){try{const t=JSON.parse(localStorage.getItem(Xe)??"[]");return Array.isArray(t)?t.filter(t=>"string"==typeof t):[]}catch{return[]}}const ii=[["door_fl","door_fl"],["door_fr","door_fr"],["door_rl","door_rl"],["door_rr","door_rr"],["tailgate","tailgate"],["hood","hood"],["window_fl","window_fl"],["window_fr","window_fr"],["window_rl","window_rl"],["window_rr","window_rr"],["sunroof","sunroof"],["fuel_flap","fuel_flap"],["charge_port","charge_port"]],si={any_door_open:"mdi:car-door-lock-open",tyre_warning:"mdi:car-tire-alert",low_voltage_battery_warning:"mdi:battery-alert",low_voltage_battery:"mdi:battery-alert",brake_fluid_warning:"mdi:car-brake-fluid-level",brake_fluid_problem:"mdi:car-brake-fluid-level",engine_coolant_warning:"mdi:coolant-temperature",engine_coolant_problem:"mdi:coolant-temperature",oil_level_warning:"mdi:oil",oil_level_problem:"mdi:oil",washer_fluid_warning:"mdi:wiper-wash",washer_fluid_problem:"mdi:wiper-wash",light_warning:"mdi:car-light-alert",light_failure:"mdi:car-light-alert",service_warning:"mdi:car-wrench",service_required:"mdi:car-wrench",alarm_triggered:"mdi:alarm-light",battery_thermal_event:"mdi:fire-alert",cabin_air_filter_replace:"mdi:air-filter",software_update:"mdi:update"};function ai(t){return"fuel_flap"===t?"mdi:gas-station":"charge_port"===t?"mdi:ev-plug-type2":"sunroof"===t||ri.includes(t)?"mdi:window-open":"tailgate"===t?"mdi:car-back":"hood"===t?"mdi:car":"mdi:car-door-lock-open"}const ni=new Set(["door_fl","door_fr","door_rl","door_rr","tailgate","hood"]),ri=["window_fl","window_fr","window_rl","window_rr"],oi=["heat_front_left","heat_front_right","heat_rear_left","heat_rear_right","heat_steering_wheel"];function li(t){const e="object"==typeof t&&t&&"message"in t?t.message:t;return String(e??"")||"Error"}let ci=Ke=class extends ct{constructor(){super(...arguments),this.actionsOpen=!1,this.climateOn=!1,this.moreOpen=!1,this.chargeSettingsOpen=!1,this.climatePanelOpen=!1,this.timerEdit=null,this.scheduleEdit=null,this.sliderDraft={},this.draftSeq=0,this.stepTimers=new Map,this.pendingIds=new Set,this.limitAdvice=!1,this.armed=null,this.warningsOpen=!1,this.dismissed=ei(),this.onDismissed=()=>this.dismissed=ei(),this.watched=[],this.armedLabel="",this.confirmedLabel="",this.feedback=null,this.announcement="",this.psPage=null,this.psMenu=null,this.psWindows=!1,this.psTab="climate",this.psAirInfo=!1,this.psDialog=null,this.psLoaded="",this.climateFailedAt=null,this.startAttemptAt=null,this.lastTryingAt=0,this.keyTap=t=>{"Enter"!==t.key&&" "!==t.key||t.target!==t.currentTarget||(t.preventDefault(),t.currentTarget.click())},this.stoppingClimate=!1}setConfig(t){if(!t||!t.entities&&!t.device)throw new Error("volvo-car-card: set `device` (the car) or `entities` in the card config");this.config=t}get deviceSetup(){const t=this.hass?.entities,e=this.deviceCache;if(e&&e.entities===t&&e.device===this.config.device)return e.setup;const i=this.config.device?ce(this.hass,this.config.device):{entities:{}};return this.deviceCache={entities:t,device:this.config.device,setup:i},i}get ents(){const t={...this.deviceSetup.entities,...this.config.entities??{}};if(void 0===t.fuel_tank_capacity_l){const e=this.vehicleInfo(t),i=[e.tank_size_l,e.fuel_tank_volume,e.propulsion_fuel_tank_volume].map(Number).find(t=>t>0);i&&(t.fuel_tank_capacity_l=i)}for(const e of Object.keys(_e))"air_purification"!==e&&this.hides(e)&&delete t[e];return t}hides(t){return ye(this.config,t)}vehicleInfo(t){return t.vehicle_info&&this.hass.states[t.vehicle_info]?.attributes||{}}get model(){if(this.config.model)return this.config.model;const t=this.deviceSetup.deviceId,e=t?this.hass.devices?.[t]?.model:void 0;return e?e.replace(/\s*\(\d{4}\)\s*$/,""):void 0}vehicleKind(t){const e=function(t){const e=!(!t.battery||!t.distance_to_empty_battery),i=!(!t.fuel_amount&&!t.fuel_level||!t.distance_to_empty_tank);return e&&i?"hybrid":e?"bev":i?"ice":"unknown"}(t),i=String(this.vehicleInfo(t).powertrain??"").toLowerCase();if(!i||"unknown"===e)return e;const s=!(!t.battery||!t.distance_to_empty_battery),a=!!t.distance_to_empty_tank;return i.includes("hybrid")?s&&a?"hybrid":e:i.includes("electric")?s?"bev":e:(i.includes("petrol")||i.includes("diesel"))&&a?"ice":e}get carImagesEntity(){return this.config.images?.car_images??this.deviceSetup.carImages}getCardSize(){return"compact"===this.config?.layout?3:"polestar"===this.config?.layout||this.config?.controls?12:7}getGridOptions(){if("compact"===this.config?.layout)return{columns:12,rows:2,min_columns:6,min_rows:2};return{columns:12,rows:"auto",min_columns:6,min_rows:"polestar"===this.config?.layout||!!this.config?.controls?9:5}}static async getConfigElement(){const t=await(window.loadCardHelpers?.()),e=t?.createCardElement({type:"entities",entities:[]});return await(e?.constructor.getConfigElement?.()),document.createElement("volvo-car-card-editor")}static getStubConfig(t){const e=function(t){const e=Object.values(t?.entities??{}).filter(t=>t.entity_id.startsWith("lock.")&&Ce.includes(t.platform??"")),i=t=>("polestar"===t.platform?2:0)+("lock"===t.translation_key?0:1);return[...e].sort((t,e)=>i(t)-i(e))[0]?.entity_id}(t);return e?{type:"custom:volvo-car-card",device:e,header:"app",controls:!0}:{type:"custom:volvo-car-card",entities:{battery:"sensor.volvo_xxx_battery",distance_to_empty_battery:"sensor.volvo_xxx_distance_to_empty_battery",distance_to_empty_tank:"sensor.volvo_xxx_distance_to_empty_tank",fuel_amount:"sensor.volvo_xxx_fuel_amount",fuel_tank_capacity_l:50,charging_connection_status:"sensor.volvo_xxx_charging_connection_status",charging_status:"sensor.volvo_xxx_charging_status",lock:"lock.volvo_xxx_lock",location:"device_tracker.volvo_xxx_location",start_climatisation:"button.volvo_xxx_start_climatisation",stop_climatisation:"button.volvo_xxx_stop_climatisation"},images:{exterior_back:"sensor.volvo_xxx_images",exterior_side_left:"sensor.volvo_xxx_images"}}}get rangeFirst(){return this.appHeader&&"range"===this.config.appHeaderStat}headerMain(t,e){const i=this.ents,s=$t(this.hass,i.distance_to_empty_battery),a=$t(this.hass,i.distance_to_empty_tank),n=$t(this.hass,i.battery),r=t=>void 0===t?null:qt(t),o=i.distance_to_empty_battery&&void 0===s||i.distance_to_empty_tank&&void 0===a?null:qt((s??0)+(a??0)),l=Et(this.hass,i.distance_to_empty_tank),c=Et(this.hass,i.distance_to_empty_battery);return"ice"===t?{value:r(a),unit:l}:this.rangeFirst&&"hybrid"!==t?{value:o,unit:c}:"scheduled"===e||"paused"===e||this.appHeader?{value:r(n),unit:"%"}:{value:o,unit:c}}headerSub1(t,e){const i=this.ents,s=$t(this.hass,i.distance_to_empty_battery),a=$t(this.hass,i.battery),n=$t(this.hass,i.fuel_amount),r=i.fuel_tank_capacity_l,o=$t(this.hass,i.fuel_level),l=Et(this.hass,i.distance_to_empty_battery),c=()=>{let t;if(void 0!==o)t=qt(o);else{if(void 0===n||!r)return null;t=qt(n/r*100)}return{icon:"mdi:gas-station",value:`${t}%`,label:Bt(this.config.labels,"fuel_level")}};return"ice"===t?c():"hybrid"===t?"charging"!==e||this.appHeader?{icon:"lightning",value:`${this.intOrDash(s)} ${l}`,label:Bt(this.config.labels,"electric")}:c():this.rangeFirst?{icon:"none",value:`${this.intOrDash(a)}%`,label:""}:"scheduled"===e||"paused"===e||this.appHeader?{icon:"lightning",value:`${this.intOrDash(s)} ${l}`,label:Bt(this.config.labels,"electric")}:null}headerSub2(t,e){if("hybrid"!==t||"charging"===e&&!this.appHeader)return null;const i=$t(this.hass,this.ents.distance_to_empty_tank),s=Et(this.hass,this.ents.distance_to_empty_tank);return`${this.intOrDash(i)} ${s} ${Bt(this.config.labels,"fuel")}`}get locale(){return this.config.locale||this.hass.locale?.language||"en"}int(t){return qt(t).toLocaleString(this.locale)}intOrDash(t){return void 0===t?Ye:this.int(t)}oneDecimal(t){return t.toLocaleString(this.locale,{maximumFractionDigits:1})}minutesLeft(){const t=this.ents.charging_time_left;if(!t)return null;const e=Number(wt(this.hass,t));if(!Number.isFinite(e)||e<=0)return null;const i=this.hass.states[t]?.attributes?.unit_of_measurement;return Math.round("h"===i?60*e:"s"===i?e/60:e)}chargeEnd(){const t=this.ents.charging_time_left,e=this.minutesLeft();if(!t||null===e)return null;const i=Date.now(),s=Date.parse(this.hass.states[t]?.last_changed??""),a=(Number.isFinite(s)?Math.min(s,i):i)+6e4*e;return a>i?a:null}chargeDoneAt(){const t=this.chargeEnd();return null===t?null:this.timeText(new Date(t))}chargeTimeText(){const t=this.config.charge_time??"both";if("none"===t)return null;if("left"===t)return this.chargingTimeLeft();const e=this.chargeDoneAt();return e?`${Bt(this.config.labels,"charge_done_at")} ${e}`:null}get appHeader(){return"app"===this.config.header}chargingTimeLeft(){const t=this.ents.charging_time_left;if(!Number.isFinite(Number(wt(this.hass,t))))return this.timeLeftText(t);const e=this.chargeEnd();return null===e?null:this.minutesLeftText(Math.ceil((e-Date.now())/6e4))}minutesLeftText(t){const e=Math.floor(t/60),i=t%60;return`${e>0?`${e} h ${i} min`:`${i} ${Ft(this.config.labels,i,this.locale)}`} ${Bt(this.config.labels,"time_left")}`.trim()}timeLeftText(t){if(!t)return null;const e=wt(this.hass,t);if(void 0===e||""===e||"unknown"===e||"unavailable"===e)return null;const i=Number(e);if(!Number.isFinite(i))return`${e} ${Bt(this.config.labels,"time_left")}`.trim();const s=this.hass.states[t]?.attributes?.unit_of_measurement,a=Math.round("h"===s?60*i:"s"===s?i/60:i);return a>0?this.minutesLeftText(a):null}chargingType(){const t=(wt(this.hass,this.ents.charging_type)||"").toLowerCase();return"ac"===t||"dc"===t?t.toUpperCase():"wireless"===t?"Wireless":null}scheduleStartText(){const t=this.ents;if(!t.charge_schedule_start)return null;if(t.charge_schedule&&"on"!==wt(this.hass,t.charge_schedule))return null;const e=/^(\d{1,2}):(\d{2})/.exec(wt(this.hass,t.charge_schedule_start)||"");if(!e)return null;const i=new Date;return i.setHours(Number(e[1]),Number(e[2]),0,0),`${Bt(this.config.labels,"starts_at")} ${this.timeText(i)}`}chargeTarget(t,e){if(!t||"ice"===e)return null;const i=$t(this.hass,this.ents.target_soc),s=$t(this.hass,this.ents.battery);return void 0===i||void 0===s||Math.round(s)>=Math.round(i)?null:Math.round(i)}chargingPower(){const t=this.ents.charging_power;if(!t||!1===this.config.show_power)return null;const e=wt(this.hass,t);if(void 0===e||""===e||"unknown"===e||"unavailable"===e)return null;const i=Number(e);if(!Number.isFinite(i))return e;return`${("kw"===(this.hass.states[t]?.attributes?.unit_of_measurement||"W").toLowerCase()?i:i/1e3).toFixed(1)} kW`}accentColor(){const t=function(t){if(!t)return;const e=Rt(t);return e.startsWith("polestar")||/^p\d$/.test(e)?"#fe7c0c":ae}(this.model)??ae,e=this.config.accentColor;return"car"===e?this.paintColour()??t:e||t}appClimateFrames(){const t=this.config.images??{};if("app"!==t.views?.climate)return;const e=this.ents;let i;if(this.climateIsOn(e)){i=t.climate_effect??"auto";const s=this.climateAction(e);if("auto"!==i||"heating"!==s&&"cooling"!==s||(i=s),"auto"===i){const t=$t(this.hass,e.exterior_temperature),s=xt(this.hass,e.exterior_temperature,"unit_of_measurement"),a=void 0===t?void 0:"°F"===s?5*(t-32)/9:t;i=void 0!==a&&a>=18?"cooling":"heating"}}else{if(!e.air_purification||"on"!==wt(this.hass,e.air_purification))return;i="aircleaning"}const s=xt(this.hass,this.carImagesEntity,`top_view_component_${i}`);if(!Array.isArray(s))return;const a=s.filter(t=>"string"==typeof t&&t.length>0);return a.length?a:void 0}topLayer(t){const e=xt(this.hass,this.carImagesEntity,`top_view_component_${t}`),i=Array.isArray(e)?e[0]:e;return"string"==typeof i&&i?i:void 0}cableLayers(t){if(!t)return{cable:[]};const e=[Tt(this.hass,this.ents)?this.topLayer("chargingcable_charging"):void 0,this.topLayer("chargingcable_plugged")].filter(t=>!!t);return{cable:e,port:e.length&&"bev"===this.vehicleKind(this.ents)?this.topLayer("fuelportopen"):void 0}}overheadBackground(t,e){const{cable:i,port:s}=this.cableLayers(e),a=[...i,s,t].filter(t=>!!t);return`${a.map(t=>`url('${t}') ${Ze} no-repeat`).join(", ")} transparent`}openingMarks(t,e){if(!/\b(xc|ex)40\b/i.test(this.model??"")||!t&&!e)return;const i=this.accentColor(),s=i&&!i.includes("var(")?i:ae;return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1248" height="2687" viewBox="0 0 1248 2687">${(t?`<path d="M 300 590 Q 318 488 450 474 Q 624 458 800 474 Q 932 488 950 590" fill="none" stroke="${s}" stroke-width="30" stroke-linecap="round"/>`:"")+(e?`<path d="M 365 2420 Q 620 2470 875 2420" fill="none" stroke="${s}" stroke-width="30" stroke-linecap="round"/>`:"")}</svg>`)}`}openingLayers(t){if(!1===this.config.images?.show_openings)return;const e=this.ents,i=t=>!!t&&"on"===wt(this.hass,t),s=[["lf",e.door_fl,e.window_fl],["rf",e.door_fr,e.window_fr],["lb",e.door_rl,e.window_rl],["rb",e.door_rr,e.window_rr]],a=this.openingMarks(i(e.hood),i(e.tailgate));if(!(s.some(([,t,e])=>i(t)||i(e))||i(e.tailgate)||i(e.sunroof)||!!a))return;const n=this.topLayer("basecar");if(!n)return;const{cable:r,port:o}=this.cableLayers(t),l=[a,...r];for(const[t,e,a]of s)i(a)&&l.push(this.topLayer(`window_window${t}d${i(e)?"o":"c"}`));i(e.sunroof)&&l.push(this.topLayer("window_windowroof")),l.push(this.topLayer(i(e.tailgate)?"bdo":"bdc"));for(const[t,e]of s)l.push(this.topLayer(`${t}d${i(e)?"o":"c"}`));return l.push(o,this.topLayer("roof"),n),l.filter(t=>!!t)}carImageStyle(t){const e=this.config.images??{},i=e.views??{};if(this.isDriving()&&(!i.driving||/^(exterior_top|top_view)/.test(i.driving))){if(this.drawsCar())return{style:{background:"none",marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!0,overhead:!0,drawn:!0,road:!0};const t=kt(this.hass,this.carImagesEntity,"top_view_complete_default");if(t)return{style:{background:`url('${t}') ${Ze} no-repeat transparent`,marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!0,overhead:!0,road:!0}}const s=!!i.driving&&this.isDriving(),a=s?void 0:this.appClimateFrames(),n=s?void 0:this.openingLayers(t);if(n){const t=n.map(t=>`url('${t}') ${Ze} no-repeat`).join(", ");return{style:{background:`${t} transparent`,marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!0,frames:a,overhead:!0}}if(!s&&this.drawsOpenings())return{style:{background:"none",marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!0,overhead:!0,drawn:!0};if(a){const e=kt(this.hass,this.carImagesEntity,"top_view_complete_default");if(e)return{style:{background:this.overheadBackground(e,t),marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!0,frames:a,overhead:!0}}const r=t?"exterior_back":"exterior_side_left";let o=t?i.plugged_in:i.parked,l=!0;i.driving&&this.isDriving()?o=i.driving:!t&&i.climate&&"app"!==i.climate&&this.climateIsOn(this.ents)?o=i.climate:l=!1;const c=l?void 0:e[r],d=c&&kt(this.hass,c,r)||kt(this.hass,this.carImagesEntity,o||r)||e.fallback||"",h=d?`url('${d}')`:"none";if(o?.startsWith("top_view"))return{style:{background:d?this.overheadBackground(d,t):"none",marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!!d,overhead:!0};const p=function(t){const e=t?ne[t]:void 0;if(!e)return;const[i,s,a,n]=e,r=9/16,o=Math.min(.42/((n-s)*r),.84/(a-i)),l=o*r,c=(.5-(i+a)/2*o)/(1-o)*100,d=(.64-(s+n)/2*l)/(1-l)*100;return{size:`${(100*o).toFixed(1)}% auto`,position:`${c.toFixed(1)}% ${d.toFixed(1)}%`}}(o);if(p)return{style:{background:`${h} ${p.position} / ${p.size} no-repeat transparent`,marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!!d};if(o?.startsWith("exterior_top"))return{style:{background:`${h} center 60% / 129% auto no-repeat transparent`,marginLeft:"0",marginTop:"0",marginBottom:"0"},hasImage:!!d};const u=t?"185% 100%":"182% 100%",g=t?"-17.65%":"-14.12%",m=t?"-10%":"-2.94%",{back_scale:f,back_raise:v,back_shift:b}=t?se(this.model,this.config.overlay,d):{back_scale:1,back_raise:0,back_shift:0};return{style:{background:`${h} left center / ${u} no-repeat transparent`,marginLeft:g,marginTop:m,marginBottom:"-8.82%",transform:[v||b?`translate(${(b/1.1765).toFixed(2)}%, ${(-v/1.1882).toFixed(2)}%)`:"",1!==f?`scale(${f})`:""].filter(Boolean).join(" ")||"none"},hasImage:!!d,rear:t?d:void 0}}effectiveBackground(t){const e=this.config.background;if(!e)return;const i="string"==typeof e?e:t?e.dark:e.light;return"car"===i?this.paintBackground(t):i}paintColour(){const t=xt(this.hass,this.carImagesEntity,"paint_colour");return"string"==typeof t&&/^#[0-9a-f]{6}$/i.test(t)?t:void 0}paintBackground(t){const e=this.paintColour();if(!e)return;const i=t?0:255,s=t?.65:.78,a=[1,3,5].map(t=>{const a=parseInt(e.slice(t,t+2),16);return Math.round(a*(1-s)+i*s).toString(16).padStart(2,"0")});return`#${a.join("")}`.toUpperCase()}static isLightHexColor(t){const e=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t.trim());if(!e)return null;const i=3===e[1].length?e[1].split("").map(t=>t+t).join(""):e[1];return(.299*parseInt(i.slice(0,2),16)+.587*parseInt(i.slice(2,4),16)+.114*parseInt(i.slice(4,6),16))/255>.6}render(){if(!this.hass||!this.config)return R``;const t=this.ents,{name:e}=this.config,i=this.vehicleKind(t);if("unknown"===i)return R`
        <ha-card>
          <div class="warning">
            volvo-car-card: no battery or fuel entities configured — nothing to show.
          </div>
        </ha-card>
      `;const s=function(t,e,i){if("ice"===i)return"idle";if(!It(t,e))return"idle";if(Tt(t,e))return"charging";const s=(wt(t,e.charging_status)||"").toLowerCase();return!e.charging_status||s&&"unknown"!==s&&"unavailable"!==s?/paused/.test(s)?"paused":/schedul/.test(s)?"scheduled":/\bdone\b|complete|finished|good_to_go/.test(s)?"done":/\bidle\b|discharg|error|fault/.test(s)?"idle":"scheduled":"idle"}(this.hass,t,i),a=this.warningItems(t),n=this.offlineText(t),r="ice"!==i&&It(this.hass,t);if("polestar"===this.config.layout)return this.renderPolestar(t,i,s,r,a);if("compact"===this.config.layout)return this.renderCompact(t,i,s,r);const o=this.hides("warnings")?[]:a.filter(t=>!t.service),l=this.hides("maintenance")?[]:a.filter(t=>t.service),c="ice"!==i&&Tt(this.hass,t),d=this.headerMain(i,s),h=this.headerSub1(i,s),p=this.headerSub2(i,s),u=function(t,e,i,s){const a=At(t,e.lock),n="locked"===a,r=Ot(t,e),o=e.lock&&"unknown"===a?"lock_unknown":"";if("ice"===s)return r??(n?"locked":o);if("charging"===i)return"charging";if(r)return r;const l=($t(t,e.battery)??0)>=100;return"scheduled"===i?l&&n?"locked":"scheduled":"paused"===i?"paused":n?"locked":o}(this.hass,t,s,i),g=this.isDriving()?Bt(this.config.labels,"in_use"):u?Bt(this.config.labels,u):"",m=this.hides("openings")?"":this.openingsText(t,2,new Set(o.map(t=>t.entity))),f="charging"===u?Ot(this.hass,t):null,v=Mt(this.hass,t,i),b=[v&&Bt(this.config.labels,v),f&&Bt(this.config.labels,f),m].filter(Boolean).join(" · "),_="charging"===s?this.pictureChargeTime():"scheduled"===s?this.scheduleStartText():null,y="charging"===s&&!1!==this.config.show_power&&[this.chargingType(),this.chargingPower()].filter(Boolean).join(" ")||null,w="%"!==d.unit||this.hides("charge_target")?null:this.chargeTarget(r,i),{style:x,frames:k,overhead:$,drawn:C,road:S,rear:A}=this.carImageStyle(r),q=this.hass.themes?.darkMode??!0,I=this.effectiveBackground(q),L=I?Ke.isLightHexColor(I):null,T=L??!q?"theme-text":"",M="ice"===i?t.distance_to_empty_tank:this.rangeFirst&&"hybrid"!==i?t.distance_to_empty_battery:"scheduled"===s||"paused"===s||this.appHeader?t.battery:t.distance_to_empty_battery,E=h?"lightning"===h.icon?t.distance_to_empty_battery:"none"===h.icon?t.battery:t.fuel_level??t.fuel_amount:void 0,O="idle"===s||"done"===s?t.lock:t.charging_status||t.charging_connection_status,z=L??!q,H=(I?`background:${I};`:"")+(I?`--volvo-controls-auto:color-mix(in srgb, ${I} 90%, ${z?"black":"white"});`:"")+(I&&z?`--volvo-tile-auto:color-mix(in srgb, ${I} 30%, white);`:"")+`--volvo-accent-color:${this.accentColor()};`+(this.config.fontFamily?`--volvo-font-family:${this.config.fontFamily};`:""),D=`background:${x.background};margin-left:${x.marginLeft};margin-top:${x.marginTop};margin-bottom:${x.marginBottom};transform:${x.transform??"none"};`,P=r&&!$&&Gt(this.model),N=P?function(t){const e=Jt[Wt(t,4)??""];if(!e)return;const i=t=>t.map(([t,e])=>`${(1.85*t).toFixed(2)}% ${e.toFixed(2)}%`).join(", "),s=e[0][0],a=e.map(([t,e])=>[t>s?t+.3:t,e]);return{mirror:`polygon(${i(a)})`,car:`polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${i([...e,e[0]])})`}}(A):void 0;return R`
      <ha-card class=${z?"light":""} style=${H}>
        <div class="volvo-card ${!1===this.config.show_actions?"":"clickable"}" @click=${this.openActions}>
          ${N?R`<div class="car-image mirror" style=${`${D}clip-path:${N.mirror};`}></div>`:K}
          ${P?this.renderPolestar2Flap(A):K}
          ${c&&!$?this.renderChargeGlow():K}
          <div
            class="car-image"
            style=${`${D}${N?`clip-path:${N.car};`:""}`}
          ></div>
          ${k?this.renderClimateFrames(k):K}
          ${S?R`<div class="road ${C?"":"volvo"}" aria-hidden="true">${[-1.5,-.5,.5].map(t=>R`<div class="lane ${t<-1?"outer":""}" style=${`--at:${t}`}></div>`)}</div>`:K}
          ${C?R`<div class="drawn-top ${S?"on-road":""}">${this.renderPsCar(t,!0,!0)}</div>`:K}
          ${r&&!$?this.renderCable():K}
          <div class="header ${T}">
            ${e?R`<div class="vehicle-name">${e}</div>`:K}
            <div class="row main-row" @click=${this.moreInfoStop(M)}>
              <span class="main-value"
                >${null===d.value?Ye:R`${d.value.toLocaleString(this.locale)}<span class="main-unit"> ${d.unit}</span>`}</span
              >
              ${null!==w?R`<span class="main-target" @click=${this.moreInfoStop(t.target_soc)}>→ ${w}%</span>`:K}
            </div>
            ${h?R`
                  <div class="row sub-row" @click=${this.moreInfoStop(E)}>
                    ${"lightning"===h.icon?this.renderLightningIcon():"none"===h.icon?K:R`<ha-icon icon=${h.icon}></ha-icon>`}
                    <span class="sub-value ${"none"===h.icon?"sub-value-plain":""}">${h.value}</span>
                    ${h.label?R`<span class="sub-label">${h.label}</span>`:K}
                  </div>
                `:K}
            ${p?R`<div class="row sub-row-2" @click=${this.moreInfoStop(t.distance_to_empty_tank)}>${p}</div>`:K}
            ${n?R`<div class="row offline-row" @click=${this.moreInfoStop(t.connection??t.online)}>
                  <ha-icon icon="mdi:cloud-off-outline"></ha-icon><span>${n}</span>
                </div>`:K}
          </div>
          ${this.renderTopChips(t,o)}
          ${g||b?R`<div class="status ${T} ${$?"beside-car":""} ${_?"beside-time":""} ${_&&y?"with-power":""} ${b&&r&&!$?"under-cable":""}">
                ${b?R`<div class="status-open">${b}</div>`:K}
                <div class="status-line">
                  ${g?R`<span @click=${this.moreInfoStop(O)}>${g}</span>`:K}
                  ${y?R`<span class="power" @click=${this.moreInfoStop(t.charging_power)}>${y}</span>`:K}
                </div>
              </div>`:K}
          ${_?R`<div class="status-right ${T}" @click=${this.moreInfoStop(t.charging_time_left)}>${_}</div>`:K}
          ${this.actionsOpen?this.renderActionsDialog(t,q):K}
          ${this.renderConfirmHint()}
        </div>
        <div class="sr-only" aria-live="polite">${this.announcement}</div>
        ${this.warningsOpen&&o.length>1?this.renderWarningList(o):K}
        ${this.config.controls?this.renderControls(t,i,s,r,this.renderMaintenanceBanner(l)):this.renderMaintenanceBanner(l)}
        ${this.renderCustom()}
        ${t.location_address&&!this.hides("address")?this.renderAddress(t):K} ${this.renderMonth(t)}
        ${this.renderTimerEditor()} ${this.renderScheduleEditor()}
      </ha-card>
    `}pictureChargeTime(){const t=this.config.charge_time??"both";return"none"===t?null:"done"===t?this.config.controls&&!this.hides("tile_charge")?null:this.chargeTimeText():this.chargingTimeLeft()}offlineText(t){if(this.isDriving()||this.hides("offline"))return null;const e=t=>Bt(this.config.labels,t),i=xt(this.hass,t.connection,"offline_since")??xt(this.hass,t.online,"last_seen");if(!("off"===wt(this.hass,t.online)||!!xt(this.hass,t.connection,"offline_since")))return null;const s=Date.parse("string"==typeof i?i:"");if(!Number.isFinite(s))return e("offline");const a=Math.max(0,Math.round((Date.now()-s)/6e4)),n=a<60?`${a} ${Ft(this.config.labels,a,this.hass.locale?.language??"en")} ${e("ago")}`:a<2880?`${Math.round(a/60)} h ${e("ago")}`:new Date(s).toLocaleDateString(this.hass.locale?.language,{day:"numeric",month:"short"});return`${e("offline")} · ${e("last_seen")} ${n}`}renderTopChips(t,e){const i=!!t.air_purification&&"on"===wt(this.hass,t.air_purification)&&!this.hides("air_quality")?$t(this.hass,t.air_quality):void 0;if(!e.length&&void 0===i)return K;const s=xt(this.hass,t.air_quality,"unit_of_measurement")??"";return R`<div class="top-chips">
      ${e.length?this.renderWarningChip(e):K}
      ${void 0!==i?R`<button class="info-chip" @click=${this.moreInfoStop(t.air_quality)}>
            <ha-icon icon="mdi:air-filter"></ha-icon><span>${Bt(this.config.labels,"air_quality")} ${Math.round(i)} ${s}</span>
          </button>`:K}
    </div>`}openingWarns(t,e,i){if(this.isDriving())return!1;if((!i||ni.has(i))&&"locked"===wt(this.hass,t.lock))return!0;if("charge_port"===i&&It(this.hass,t))return!1;const s=Date.parse(this.hass.states[e]?.last_changed??""),a=Number(this.config.open_warn_minutes??10);return Number.isFinite(s)&&Date.now()-s>=6e4*(a>=0?a:10)}openingsText(t,e=1,i){const s=t=>Bt(this.config.labels,t),a=this.psOpenRoles(t).filter(e=>!i?.has(t[e]));if(!a.length)return"";const n=ri.every(t=>a.includes(t)),r=t=>a.filter(t).map(t=>{return s((e=t,ii.find(([t])=>t===e)[1]));var e}),o=n?[...r(t=>ni.has(t)),s("all_windows"),...r(t=>!ni.has(t)&&!ri.includes(t))]:r(()=>!0),l=o.slice(0,e),c=l.map((t,e)=>e?t.charAt(0).toLocaleLowerCase(this.locale)+t.slice(1):t).join(", "),d=o.length-l.length;return`${c} ${s("open")}${d?` +${d}`:""}`}warningItems(t){const e=t=>Bt(this.config.labels,t),i=t=>!!t&&"on"===wt(this.hass,t),s=ii.filter(([e])=>t[e]),a=[];for(const i of t.warnings??[]){if(!he(this.hass,i))continue;const n=this.hass.entities?.[i]?.translation_key;if(("any_door_open"===n||i===t.hood||i===t.tailgate)&&(s.length||!this.openingWarns(t,i)))continue;let r=de(this.hass,i);const o=i===t.tailgate?ai("tailgate"):i===t.hood?ai("hood"):i===t.tyre_warning?si.tyre_warning:si[n??""]??"mdi:alert-circle-outline";if("service_warning"===n||"service_required"===n){const{overdue:s,detail:n}=this.serviceDue(t);r=e(s?"maintenance_overdue":"maintenance_due"),a.push({text:n?`${r} · ${n}`:r,icon:o,entity:i,service:!0,detail:n,overdue:s});continue}i!==t.tyre_warning&&"tyre_warning"!==n||(r+=this.tyreDetail(t,i)),"light_warning"!==n&&"light_failure"!==n||(r+=this.lightDetail(i)),a.push({text:r,icon:o,entity:i})}for(const[n,r]of s){const s=t[n];i(s)&&this.openingWarns(t,s,n)&&a.push({text:`${e(r)} ${e("open")}`,icon:ai(n),entity:s})}null!==this.climateFailedAt&&a.push({text:e("climate_failed_warning"),icon:"mdi:fan-alert",entity:t.climatisation??t.climate_active});const n=wt(this.hass,t.cold_battery);"cold"!==n&&"cold_and_low_soc"!==n&&"cold_predicted"!==n&&"cold_and_low_soc_predicted"!==n||a.push({text:e(n),icon:"mdi:snowflake-thermometer",entity:t.cold_battery,note:!0});const r=Number(this.config.low_battery_warning),o=$t(this.hass,t.battery),l=wt(this.hass,t.charging_connection_status),c=!!l&&"unknown"!==l&&"unavailable"!==l&&!It(this.hass,t);r>0&&void 0!==o&&o<=r&&c&&!this.isDriving()&&a.push({text:`${e("low_battery")} · ${qt(o)}%`,icon:"mdi:battery-low",entity:t.battery});const d=Date.parse(wt(this.hass,t.charging_error)??"");return Number.isFinite(d)&&Date.now()-d<864e5&&a.push({text:e("charging_error"),icon:"mdi:ev-station",entity:t.charging_error}),a}tyreDetail(t,e){const i=t=>Bt(this.config.labels,t),s=this.hass.states[e]?.attributes??{},a=[["front_left","fl"],["front_right","fr"],["rear_left","rl"],["rear_right","rr"]].flatMap(([e,a])=>{const n=s[`${e}_warning`];if("low"!==n&&"very_low"!==n&&"high"!==n)return[];const r=t[`tyre_pressure_${a}`],o=Number(s[`${e}_pressure_kpa`]),l=$t(this.hass,r),c=void 0!==l?`${Math.round(l)} ${xt(this.hass,r,"unit_of_measurement")??""}`.trim():Number.isFinite(o)&&o>0?`${Math.round(o)} kPa`:"";return[`${i(`tyre_${a}`)} ${i(`tyre_${n}`)}${c?` (${c})`:""}`]});return a.length?` · ${a.join(", ")}`:""}lightDetail(t){const e=this.hass.states[t]?.attributes??{},i=Object.entries(e).filter(([,t])=>"failure"===t).map(([t])=>{const e=t.replace(/_/g," ").trim().toLowerCase();return e.charAt(0).toUpperCase()+e.slice(1)});if(!i.length)return"";return` · ${i.slice(0,2).join(", ")}${i.length>2?" +"+(i.length-2):""}`}serviceDue(t){const e=$t(this.hass,t.days_to_service),i=$t(this.hass,t.distance_to_service);if(void 0!==e&&Math.round(e)<=0||void 0!==i&&Math.round(i)<=0)return{overdue:!0,detail:""};const s=[];return void 0!==e&&s.push(`${this.int(e)} ${Bt(this.config.labels,"days")}`),void 0!==i&&s.push(`${this.int(i)} ${Et(this.hass,t.distance_to_service)}`),{overdue:!1,detail:s.join(" · ")}}dismissKey(t){return`${t.entity}@${t.overdue?"overdue":"due"}`}renderMaintenanceBanner(t){const e=t.filter(t=>!this.dismissed.includes(this.dismissKey(t)));if(!e.length)return K;const i=t=>Bt(this.config.labels,t),s=t=>e=>{e.stopPropagation(),this.saveDismissed([...ei().filter(e=>!e.startsWith(`${t.entity}@`)),this.dismissKey(t)])};return R`${e.map(t=>R`<div class="maint-banner">
        <button class="maint-text" @click=${()=>this.moreInfo(t.entity)}>
          <div class="maint-title">${i(t.overdue?"maintenance_overdue":"maintenance_due")}</div>
          ${t.detail?R`<div class="maint-sub">${t.detail}</div>`:K}
        </button>
        <button class="maint-close" aria-label=${i("dismiss")} title=${i("dismiss")} @click=${s(t)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" /></svg>
        </button>
      </div>`)}`}saveDismissed(t){this.dismissed=t;try{localStorage.setItem(Xe,JSON.stringify(t)),window.dispatchEvent(new Event(ti))}catch{}}forgetCleared(){const t=t=>"off"===this.hass.states[t.slice(0,t.lastIndexOf("@"))]?.state;this.dismissed.some(t)&&this.saveDismissed(ei().filter(e=>!t(e)))}renderWarningChip(t){const e=1===t.length?t[0].text:`${t.length} ${Bt(this.config.labels,"warnings")}`;return R`<button class="warning-chip" title=${e} @click=${e=>{e.stopPropagation(),1===t.length?this.moreInfo(t[0].entity):this.warningsOpen=!this.warningsOpen}}>
      <ha-icon icon="mdi:alert-circle-outline"></ha-icon><span>${e}</span>
    </button>`}renderWarningList(t){return R`<div class="warning-list">
      ${t.map(t=>R`<button class="chip warning" @click=${()=>this.moreInfo(t.entity)}><ha-icon icon=${t.icon}></ha-icon><span>${t.text}</span></button>`)}
    </div>`}openActions(t){t.stopPropagation(),!1!==this.config.show_actions&&(this.actionsOpen=!0)}moreInfoStop(t){return e=>{t&&(e.stopPropagation(),this.moreInfo(t))}}closeActions(){this.actionsOpen=!1}async withPending(t,e,{what:i="",quiet:s=!1}={}){this.hass.states[t]&&(this.announcement=`${de(this.hass,t)}…`);const a=this.confirmedLabel;this.confirmedLabel="";const n=t=>Bt(this.config.labels,t),r=Date.now(),o=(t,e,i=0)=>this.showFeedback({text:t,tone:e,since:r,what:a},i);a&&o(`${n("sending")}: ${a}`,"sending");const l=new Set(this.pendingIds);l.add(t),this.pendingIds=l;try{return await e(),a&&o(`${n("sent")}: ${a}`,"ok",4e3),{ok:!0}}catch(e){const r=function(t){const e="object"==typeof t&&t&&"message"in t?String(t.message??""):"",i=/\(([^()]+)\)\s*$/.exec(e);return(i?i[1]:e).trim().slice(0,80)}(e),l=a||i||de(this.hass,t);return s||o(`${n("not_sent")}: ${l}${r?` · ${r}`:""}`,"fail",8e3),{ok:!1,error:e}}finally{const e=450-(Date.now()-r);e>0&&await new Promise(t=>setTimeout(t,e));const i=new Set(this.pendingIds);i.delete(t),this.pendingIds=i}}showFeedback(t,e=0){window.clearTimeout(this.feedbackTimer),this.feedback=t,this.announcement=t.text,e&&(this.feedbackTimer=window.setTimeout(()=>this.feedback=null,e))}send(t,e){this.withPending(t,e)}callLock(t){const e=this.ents.lock;e&&this.confirm(t?"lock":"unlock",Bt(this.config.labels,t?"lock":"unlock"))&&(this.send(e,()=>this.hass.callService("lock",t?"lock":"unlock",{entity_id:e})),this.closeActions())}pressButton(t){t&&this.send(t,()=>this.hass.callService("button","press",{entity_id:t}))}runExtra(t){if(this.arm(`extra:${t.id}`,t.text))if("press"!==t.kind){if("switch"===t.kind){const e="on"===wt(this.hass,t.id);return void this.send(t.id,()=>this.hass.callService("switch",e?"turn_off":"turn_on",{entity_id:t.id}))}t.id.startsWith("lock.")?this.send(t.id,()=>this.hass.callService("lock","unlock",{entity_id:t.id})):this.pressButton(t.id)}else this.pressButton(t.id)}setClimate(t){const{start_climatisation:e,stop_climatisation:i,climatisation:s}=this.ents;this.stoppingClimate=!t;const a=s??(t?e:i);if(!a)return;const n=s?()=>this.hass.callService("switch",t?"turn_on":"turn_off",{entity_id:s}):()=>this.hass.callService("button","press",{entity_id:a});this.withPending(a,n).then(({ok:e})=>{t&&!e&&this.failClimate(Date.now())}),s||(this.climateOn=t)}onClimateControl(t){const e=t=>Bt(this.config.labels,t);if(t){if(!this.arm("climate",e("stop_climate")))return;return this.resetClimateStart(),void this.setClimate(!1)}this.arm("climate",e("start_climate"))&&(this.resetClimateStart(),this.setClimate(!0))}isDriving(){const t=this.ents,e=wt(this.hass,t.in_use);return"on"===e||"off"===e?"on"===e:"driving"===wt(this.hass,t.usage_mode)}climateRequested(t){return t.climatisation?"on"===wt(this.hass,t.climatisation):this.climateOn}climateIsOn(t){const e=wt(this.hass,t.climate_active);return"on"===e||"off"!==e&&this.climateRequested(t)}climateStarting(t){return this.climateRequested(t)&&"off"===wt(this.hass,t.climate_active)}climateSending(t){return[t.climatisation,t.start_climatisation,t.stop_climatisation].some(t=>!!t&&this.pendingIds.has(t))}climateAction(t){const e=t=>"heating"===t||"cooling"===t||"ventilating"===t?t:void 0;if(t.climate_action){const i=wt(this.hass,t.climate_action);if("off"===i)return;if(e(i))return e(i)}return t.climatisation?e(xt(this.hass,t.climatisation,"action")):void 0}climateTarget(t){const e=t.climatisation?xt(this.hass,t.climatisation,"target_temperature"):void 0;if("number"==typeof e)return{value:e,unit:"°C"};const i=$t(this.hass,t.climate_target_temperature);return void 0!==i?{value:i,unit:xt(this.hass,t.climate_target_temperature,"unit_of_measurement")??"°C"}:{value:22,unit:"°C"}}climatePhase(t){return this.climateIsOn(t)?"on":null!==this.climateFailedAt?"failed":null!==this.startAttemptAt||this.climateStarting(t)||this.climateSending(t)?"starting":"off"}trackClimateStart(){if(!this.hass||!this.config)return;const t=this.ents,e=Date.now();this.climateIsOn(t)?(this.startAttemptAt=null,this.climateFailedAt=null):null!==this.climateFailedAt?e-this.climateFailedAt>Ge&&(this.climateFailedAt=null):this.climateStarting(t)||this.climateSending(t)&&!this.stoppingClimate?(this.startAttemptAt??=e,this.lastTryingAt=e,e-this.startAttemptAt>We&&this.failClimate(e)):null!==this.startAttemptAt&&e-this.lastTryingAt>9e4&&this.failClimate(e),this.scheduleClimateCheck(e)}failClimate(t){this.startAttemptAt=null,this.climateFailedAt=t,this.announcement=Bt(this.config.labels,"climate_failed_warning")}scheduleClimateCheck(t){clearTimeout(this.climateTimer);const e=null!==this.climateFailedAt?this.climateFailedAt+Ge:null!==this.startAttemptAt?Math.min(this.startAttemptAt+We,this.lastTryingAt+9e4):void 0;void 0!==e&&(this.climateTimer=setTimeout(()=>{this.trackClimateStart(),this.requestUpdate()},Math.max(1e3,e-t+250)))}resetClimateStart(){this.startAttemptAt=null,this.climateFailedAt=null,clearTimeout(this.climateTimer)}shouldUpdate(t){if(1!==t.size||!t.has("hass"))return!0;const e=t.get("hass"),i=this.hass;return!e||!i||(e.entities!==i.entities||e.devices!==i.devices||e.locale!==i.locale||e.config!==i.config||e.themes!==i.themes||this.watched.some(t=>e.states[t]!==i.states[t]))}willUpdate(){this.trackLimitAdvice(),this.hass&&this.config&&(this.settleDrafts(),this.trackClimateStart(),this.forgetCleared())}updated(){this.hass&&this.config&&(this.watched=this.watchList())}watchList(){const t=this.ents;return[...Object.values(t).flat(),...Object.values(this.config.images??{}),this.carImagesEntity,...this.timerIds(t),this.nextTimerSensor(t),this.weatherConditionSensor(t)??this.weatherEntity(t),...[...we(this.config.custom_buttons),...we(this.config.custom_readings)].map(t=>t.entity),"zone.home"].filter(t=>"string"==typeof t&&/^[a-z_]+\.[a-z0-9_]+$/.test(t))}connectedCallback(){super.connectedCallback(),this.onDismissed(),window.addEventListener(ti,this.onDismissed),clearInterval(this.tick),this.tick=setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.climateTimer),clearInterval(this.tick),window.removeEventListener(ti,this.onDismissed);for(const{timer:t,send:e}of[...this.stepTimers.values()])window.clearTimeout(t),e()}confirm(t,e){return this.arm(t,e)}arm(t,e=""){return this.armed===t?(this.confirmedLabel=this.armedLabel,this.disarm(),!0):(window.clearTimeout(this.feedbackTimer),this.feedback=null,this.armed=t,this.armedLabel=e,this.announcement=this.confirmText(),window.clearTimeout(this.armTimer),this.armTimer=window.setTimeout(()=>this.disarm(),4e3),!1)}disarm(){window.clearTimeout(this.armTimer),this.armed=null}moreInfo(t){t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}numberValue(t){const e=this.hass.states[t];if(!e||"unavailable"===e.state)return;const i=[e.attributes?.pending_target,e.attributes?.saved_setting].find(t=>"number"==typeof t),s=i??parseFloat(e.state);return Number.isNaN(s)?void 0:s}numberAttrs(t){if(!t)return null;const e=this.numberValue(t);if(void 0===e)return null;const i=this.hass.states[t].attributes||{};return{value:this.sliderDraft[t]?.value??e,min:i.min??0,max:i.max??100,step:i.step??1}}setDraft(t,e){const i={...this.sliderDraft};e?i[t]=e:delete i[t],this.sliderDraft=i}settleDrafts(){if(this.hass)for(const[t,e]of Object.entries(this.sliderDraft)){if(e.queued||void 0!==e.seq&&!("after"in e))continue;("after"in e&&this.hass.states[t]!==e.after||this.numberValue(t)===e.value)&&this.setDraft(t,void 0)}}async setNumber(t,e,i){const s=++this.draftSeq;this.setDraft(t,{value:e,seq:s});const{ok:a}=await this.withPending(t,()=>this.hass.callService(t.split(".")[0],"set_value",{entity_id:t,value:e}),{what:i}),n=()=>this.sliderDraft[t]?.seq===s;if(n()){if(!a)return this.setDraft(t,void 0);this.setDraft(t,{value:e,seq:s,after:this.hass.states[t]}),window.setTimeout(()=>n()&&this.setDraft(t,void 0),6e4)}}stepNumber(t,e,i){window.clearTimeout(this.stepTimers.get(t)?.timer),this.setDraft(t,{value:e,queued:!0});const s=()=>{this.stepTimers.delete(t),this.setNumber(t,e,i)};this.stepTimers.set(t,{timer:window.setTimeout(s,700),send:s})}stepped(t,e){const i=Math.round(1e3*(t.value+e*t.step))/1e3;return Math.max(t.min,Math.min(t.max,i))}onSliderInput(t,e){this.setDraft(t,{value:Number(e.target.value)})}renderSliderRow(t,e,i){const s=this.numberAttrs(t);return t&&s?R`
      <div class="ctl-slider-row">
        <div class="ctl-slider-label">${e}</div>
        <input
          class="ctl-slider"
          type="range"
          aria-label=${e}
          min=${s.min}
          max=${s.max}
          step=${s.step}
          .value=${String(s.value)}
          @input=${e=>this.onSliderInput(t,e)}
          @change=${i=>{this.setNumber(t,Number(i.target.value),e)}}
        />
        <div class="ctl-slider-value">${qt(s.value)}${i}</div>
      </div>
    `:K}lockView(t){const e=At(this.hass,t.lock);return{state:e,closed:"locked"===e||"locking"===e,alert:"unlocked"===e||"jammed"===e,moving:"locking"===e||"unlocking"===e,usable:Ct(this.hass,t.lock),text:Bt(this.config.labels,"unknown"===e?"lock_unknown":e)}}renderLockIcon(t){return"unknown"===t.state?R`<ha-icon class="lock-unknown" icon="mdi:lock-question"></ha-icon>`:this.renderIcon(t.closed?zt:Ht)}plugText(t,e){return t.charging_connection_status&&!St(this.hass,t.charging_connection_status)?Ye:Bt(this.config.labels,e?"charge_plugged_in":"charge_not_plugged_in")}onLockControl(t){const e=t=>Bt(this.config.labels,t);if(!this.arm(t?"unlock":"lock",e(t?"unlock":"lock")))return;const i=this.ents.lock;i&&this.send(i,()=>this.hass.callService("lock",t?"unlock":"lock",{entity_id:i}))}onEngineControl(t){const{start_engine:e,stop_engine:i}=this.ents,s=t=>Bt(this.config.labels,t);if(t){if(!this.arm("stop",s("stop_car")))return;this.pressButton(i)}else this.arm("start",s("start_car"))&&this.pressButton(e)}setCharging(t,e,i){const s=t=>Bt(this.config.labels,t);this.confirm("charging:"+(e?"on":"off"),i??s(e?"start_charging":"stop_charging"))&&this.send(t,()=>this.hass.callService("switch",e?"turn_on":"turn_off",{entity_id:t}))}setSchedule(t,e){const i=t=>Bt(this.config.labels,t);this.confirm("schedule",`${i("charge_schedule")} ${i(e?"on":"off")}`)&&this.send(t,()=>this.hass.callService("switch",e?"turn_on":"turn_off",{entity_id:t}))}renderSwitch(t,e,i,s,a){return R`<span class="switch-wrap ${this.armed===i?"armed":""} ${this.pendingIds.has(t)?"pending":""}">
      <ha-switch
        .checked=${e}
        aria-label=${s}
        @change=${t=>{t.target.checked=e,a()}}
      ></ha-switch>
    </span>`}refused(t,e,i){const s=Date.parse(wt(this.hass,t.charging_error)??"");if(!Number.isFinite(s)||Date.now()-s>864e5)return!1;if(xt(this.hass,t.charging_error,"setting")!==e)return!1;return!(Date.parse(xt(this.hass,i,"updated_at")??"")>s)}renderNote(t,e=""){return R`<div class="ctl-note ${e}">
      ${"wait"===e?R`<ha-icon class="timer-sync" icon="mdi:cloud-sync-outline"></ha-icon>`:K}<span>${t}</span>
    </div>`}renderLimitNotes(t){const e=t=>Bt(this.config.labels,t),i="number"==typeof xt(this.hass,t.target_soc,"pending_target"),s=wt(this.hass,t.target_soc_mode),a="daily"===s||"long_trip"===s;return R`${i?this.renderNote(e("waiting_for_car"),"wait"):this.refused(t,"target_soc",t.target_soc)?this.renderNote(e("car_refused"),"bad"):K}
    ${a&&t.target_soc?this.renderNote(e(this.numberAttrs(t.target_soc)?"limit_to_custom":"limit_locked")):K}`}renderScheduleNote(t){const e=t=>Bt(this.config.labels,t),i=xt(this.hass,t.charge_schedule,"sync_status");return"error"===i||this.refused(t,"global_charge_timer",t.charge_schedule)?this.renderNote(e("car_refused"),"bad"):"retrying_car_offline"===i?this.renderNote(e("waiting_car_offline"),"wait"):"syncing"===i||"retrying"===i||"pending"===i?this.renderNote(e("waiting_for_car"),"wait"):K}renderLimitMode(t){const e=t.target_soc_mode;if(!Ct(this.hass,e))return K;const i=t=>Bt(this.config.labels,t),s=wt(this.hass,e),a={daily:i("mode_daily"),long_trip:i("mode_long_trip"),custom:i("mode_custom")},n=xt(this.hass,e,"options")??Object.keys(a);return R`<div class="segments ${this.pendingIds.has(e)?"pending":""}" role="group" aria-label=${i("target_soc")}>
      ${n.map(t=>R`<button
          class=${t===s?"on":""}
          aria-pressed=${t===s?"true":"false"}
          @click=${()=>t!==s&&this.selectOption(e,t,`${i("target_soc")} ${a[t]??t}`)}
        >
          ${a[t]??t}
        </button>`)}
    </div>`}selectOption(t,e,i){this.withPending(t,()=>this.hass.callService("select","select_option",{entity_id:t,option:e}),{what:i})}heatRoles(t){return oi.filter(e=>Ct(this.hass,t[e]))}hasClimateSettings(t){return this.heatRoles(t).length>0||null!==this.numberAttrs(t.climate_target_temperature)}renderClimateSettings(t){if(!this.hasClimateSettings(t))return K;const e=t=>Bt(this.config.labels,t),i=t.climate_target_temperature,s=this.numberAttrs(i),a=xt(this.hass,i,"unit_of_measurement")??"°C",n=this.heatRoles(t).map(i=>{const s=t[i],a=wt(this.hass,s),n=(xt(this.hass,s,"options")??["off","level1","level2","level3"]).filter(t=>"unspecified"!==t),r=n.indexOf(a??""),o=2===n.length,l=r<0?Ye:0===r?e("heat_off"):o?e("heat_on"):`${e("heat_level")} ${r}`,c=n[(Math.max(r,0)+1)%n.length];return R`<button
        class="heat ${r>0?"on":""} ${this.pendingIds.has(s)?"pending":""}"
        aria-label=${`${e(i)}: ${l}`}
        @click=${()=>this.selectOption(s,c,e(i))}
      >
        <ha-icon icon=${"heat_steering_wheel"===i?"mdi:steering":"mdi:car-seat-heater"}></ha-icon>
        <span class="heat-text"><span>${e(i)}</span><span class="heat-level">${l}</span></span>
        <span class="heat-dots" aria-hidden="true">${n.slice(1).map((t,e)=>R`<i class=${e<r?"lit":""}></i>`)}</span>
      </button>`}),r=t[this.heatRoles(t)[0]]??i,o=this.climateIsOn(t)&&"volvo_au"===this.hass.entities?.[r??""]?.platform,l=t=>s&&i&&this.stepNumber(i,this.stepped(s,t),e("temperature"));return R`<div class="climate-settings">
      <div class="timers-title">${e("climate_settings")}</div>
      ${s?R`<div class="ctl-row">
            <span class="ctl-row-label">${e("temperature")}</span>
            <span class="stepper">
              <button aria-label=${`${e("temperature")} −`} ?disabled=${s.value<=s.min} @click=${()=>l(-1)}>−</button>
              <span class="stepper-value">${this.oneDecimal(s.value)}${a}</span>
              <button aria-label=${`${e("temperature")} +`} ?disabled=${s.value>=s.max} @click=${()=>l(1)}>+</button>
            </span>
          </div>`:K}
      ${n.length?R`<div class="heats">${n}</div>`:K}
      ${o?this.renderNote(e("next_start_only")):K}
    </div>`}filterText(t){if(!St(this.hass,t.cabin_air_filter))return"";const e=wt(this.hass,t.cabin_air_filter),i=`filter_${e}`;return i in Nt?Bt(this.config.labels,i):e}c3Domain(t){const e=this.hass.entities?.[t??""]?.platform;return"polestar"===e||"volvo_au"===e?e:void 0}renderScheduleTimes(t,e){const i=this.psScheduleText(t);if(!(!!this.c3Domain(t.charge_schedule)||Ct(this.hass,t.charge_schedule_start)&&Ct(this.hass,t.charge_schedule_end)))return i?R`<div class=${e}>${i}</div>`:K;const s=(t,e)=>/^\d{2}:\d{2}/.exec(wt(this.hass,t)??"")?.[0]??e;return R`<button class="${e} times-edit" aria-label=${`${Bt(this.config.labels,"edit_schedule")} ${i}`} @click=${()=>{this.scheduleEdit={start:s(t.charge_schedule_start,"23:00"),end:s(t.charge_schedule_end,"06:00"),busy:!1,error:""}}}>
      ${i||Ye}<ha-icon icon="mdi:pencil-outline"></ha-icon>
    </button>`}patchScheduleEdit(t){this.scheduleEdit&&(this.scheduleEdit={...this.scheduleEdit,...t})}async saveSchedule(t){const e=this.scheduleEdit;if(!e||e.busy)return;if(e.start===e.end)return this.patchScheduleEdit({error:Bt(this.config.labels,"same_times")});this.patchScheduleEdit({busy:!0,error:""});const i=this.c3Domain(t.charge_schedule),{ok:s,error:a}=await this.withPending(t.charge_schedule??t.charge_schedule_start,async()=>i?this.hass.callService(i,"set_charge_timer",{entity_id:t.charge_schedule,start_time:`${e.start}:00`,stop_time:`${e.end}:00`}):(await this.hass.callService("time","set_value",{entity_id:t.charge_schedule_start,time:`${e.start}:00`}),this.hass.callService("time","set_value",{entity_id:t.charge_schedule_end,time:`${e.end}:00`})),{quiet:!0});s?this.scheduleEdit=null:this.patchScheduleEdit({busy:!1,error:li(a)})}renderScheduleEditor(){const t=this.scheduleEdit;if(!t)return K;const e=t=>Bt(this.config.labels,t),i=()=>this.scheduleEdit=null;return R`<div class="timer-dialog-back" @click=${i}>
      <div
        class="timer-dialog"
        role="dialog"
        aria-modal="true"
        aria-label=${e("edit_schedule")}
        @click=${t=>t.stopPropagation()}
      >
        <div class="timer-dialog-title">${e("charge_schedule")}</div>
        <div class="timer-field">
          <span>${e("start")}</span>
          ${this.renderTimePicker(t.start,t=>this.patchScheduleEdit({start:t,error:""}))}
        </div>
        <div class="timer-field">
          <span>${e("end")}</span>
          ${this.renderTimePicker(t.end,t=>this.patchScheduleEdit({end:t,error:""}))}
        </div>
        ${t.error?R`<div class="timer-error" role="alert">${t.error}</div>`:K}
        <button class="timer-btn primary" ?disabled=${t.busy} @click=${()=>{this.saveSchedule(this.ents)}}>${e("save")}</button>
        <button class="timer-btn" @click=${i}>${e("cancel")}</button>
      </div>
    </div>`}renderScheduleRow(t,e){const i=t=>Bt(this.config.labels,t),s="on"===wt(this.hass,e);return R`<div class="ctl-row">
        <div class="ctl-row-label">
          <div>${i("charge_schedule")}</div>
          ${this.renderScheduleTimes(t,"ctl-row-sub")}
        </div>
        ${this.renderSwitch(e,s,"schedule",i("charge_schedule"),()=>this.setSchedule(e,!s))}
      </div>
      ${this.renderScheduleNote(t)}`}renderClimatePanel(t,e,i,s,a){const n=t=>Bt(this.config.labels,t),r=t.air_purification??"",o=this.renderOutside(t),l=this.filterText(t);return R`<div class="charge-settings climate-panel">
      ${o!==K?R`<div class="climate-outside">${o} ${n("outside")}</div>`:K}
      <div class="ctl-more charge-buttons">
        <button
          class="chip ${"climate"===this.armed?"armed":""} ${i?"pending":""}"
          @click=${()=>this.onClimateControl(e)}
        >
          ${n(e?"stop_climate":"start_climate")}
        </button>
        ${a?R`<button
              class="chip ${"purify"===this.armed?"armed":""} ${this.pendingIds.has(r)?"pending":""}"
              @click=${()=>this.confirm("purify",n(s?"stop_purifying":"purify_air"))&&this.send(r,()=>this.hass.callService("switch",s?"turn_off":"turn_on",{entity_id:r}))}
            >
              ${n(s?"stop_purifying":"purify_air")}
            </button>`:K}
      </div>
      ${l?R`<button class="ctl-row filter-row" @click=${()=>this.moreInfo(t.cabin_air_filter)}>
            <span class="ctl-row-label">${n("cabin_air_filter")}</span><span class="ctl-row-sub">${l}</span>
          </button>`:K}
      ${this.renderClimateSettings(t)}
      ${this.renderClimateTimers(t,"panel")}
    </div>`}renderChargingButtons(t,e,i){const s=t=>Bt(this.config.labels,t),a=(e,i)=>R`<button
      class="chip ${this.armed==="charging:"+(e?"on":"off")?"armed":""} ${this.pendingIds.has(t)?"pending":""}"
      @click=${()=>this.setCharging(t,e,i)}
    >
      ${i}
    </button>`;return R`<div class="ctl-more charge-buttons">
      ${e?a(!0,s("override_schedule")):i?K:a(!0,s("start_charging"))}
      ${i?a(!1,s("stop_charging")):K}
    </div>`}renderControls(t,e,i,s,a=K){const n=t=>Bt(this.config.labels,t),r=this.lockView(t),o=!!(t.start_climatisation||t.stop_climatisation||t.climatisation),l=this.climatePhase(t),c="on"===l,d="starting"===l,h=c||d,p=this.isPurifying(t),u=!(!t.start_engine&&!t.stop_engine),g="on"===(m=wt(this.hass,t.engine_status))||"running"===m||"starting"===m;var m;const f=(...t)=>t.some(t=>t&&this.pendingIds.has(t)),v=f(t.lock),b=r.closed?n("unlock"):n("lock"),_=this.climateSending(t),y=d||_,w=f(t.start_engine,t.stop_engine),x=t=>!!t&&!!this.hass.states[t]&&"unavailable"!==this.hass.states[t].state,k=x(t.charging_switch)&&s?t.charging_switch:void 0,$=x(t.charge_schedule)?t.charge_schedule:void 0,C=!!(t.target_soc||t.target_soc_mode||t.charge_current_limit||k||$),S=x(t.air_purification)&&!this.hides("air_purification"),A=this.timerIds(t).length>0,q=o&&(S||A||this.hasClimateSettings(t)||!!this.filterText(t)),I=this.extraActions(t).filter(e=>!(q&&S&&e.id===t.air_purification)),L=c?this.timeLeftText(t.climate_time_left):null,T=c?this.climateAction(t):void 0,M=n(T||"climate_running"),E=L?`${M} · ${L}`:M;let O="";if("ice"!==e){O="charging"===i?this.chargeTimeText()??n("charging"):"done"===i?n("done"):"scheduled"===i&&this.scheduleStartText()?this.scheduleStartText():"paused"===i?n("paused"):"scheduled"===i?n("scheduled"):this.plugText(t,s);const a=Mt(this.hass,t,e);a&&(O=n(a))}const z=!!t.lock&&!this.hides("button_lock"),H=o&&!this.hides("button_climate"),D=u&&!this.hides("button_engine"),P=I.length>0&&!this.hides("button_more"),N="ice"!==e&&!this.hides("tile_charge"),B=o&&!this.hides("tile_climate");return R`
      ${z||H||D||P?R`<div class="controls">
        ${z?R`<button
              class="ctl ${"unlock"===this.armed||"lock"===this.armed?"armed":""} ${v||r.moving?"pending":""} ${r.moving&&!v?"starting":""} ${r.alert?"on":""}"
              title=${r.usable?b:r.text}
              aria-label=${r.usable?b:r.text}
              ?disabled=${!r.usable}
              @click=${()=>this.onLockControl(r.closed)}
            >
              ${this.renderLockIcon(r)}
            </button>`:K}
        ${H?R`<button
              class="ctl ${"climate"===this.armed?"armed":""} ${y?"pending":""} ${d?"starting":""}"
              title=${n("climate")}
              aria-label=${n("climate")}
              @click=${()=>this.onClimateControl(h)}
            >
              ${this.renderIcon(Dt,c?"spin":"",c)}
            </button>`:K}
        ${D?R`<button
              class="ctl ${g?"on":""} ${"start"===this.armed||"stop"===this.armed?"armed":""} ${w?"pending":""}"
              title=${n(g?"stop_car":"start_car")}
              aria-label=${n(g?"stop_car":"start_car")}
              @click=${()=>this.onEngineControl(g)}
            >
              ${this.renderStrokeIcon('<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>')}
            </button>`:K}
        ${P?R`<button
              class="ctl ${this.moreOpen?"open":""}"
              title=${n("more")}
              aria-label=${n("more")}
              @click=${()=>this.moreOpen=!this.moreOpen}
            >
              ${this.renderStrokeIcon('<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>')}
            </button>`:K}
      </div>`:K}
      ${this.moreOpen&&P?R`<div class="ctl-more">
            ${I.map(t=>R`<button
                  class="chip ${this.pendingIds.has(t.id)?"pending":""} ${this.armed===`extra:${t.id}`?"armed":""}"
                  @click=${()=>this.runExtra(t)}
                >
                  ${t.text}
                </button>`)}
          </div>`:K}
      ${a}
      ${N||B?R`<div class="tiles ${N&&B?"":"one"}">
        ${N?R`<button
              class="tile"
              aria-expanded=${C?String(this.chargeSettingsOpen):K}
              @click=${()=>{if(!C)return this.moreInfo(t.charging_status||t.battery);this.chargeSettingsOpen=!this.chargeSettingsOpen,this.chargeSettingsOpen&&(this.climatePanelOpen=!1)}}
            >
              ${this.renderIcon(Pt)}
              <div class="tile-title">${n("charge")}</div>
              <div class="tile-sub">${O}</div>
            </button>`:K}
        ${B?R`<button
              class="tile ${c||p?"on":""}"
              aria-expanded=${q?String(this.climatePanelOpen):K}
              @click=${()=>{if(!q)return this.onClimateControl(h);this.climatePanelOpen=!this.climatePanelOpen,this.climatePanelOpen&&(this.chargeSettingsOpen=!1)}}
            >
              ${this.renderIcon(Dt,c||p?"spin":"",c||p)}
              <div class="tile-title">${n("climate")}</div>
              <div class="tile-sub">
                ${c?_?n("climate_stopping"):E:y?n("climate_starting"):"failed"===l?n("climate_failed"):p?n("purifying"):this.nextTimerDay(t)??n("climate_not_running")}
              </div>
            </button>`:K}
      </div>`:K}
      ${this.chargeSettingsOpen&&C&&N?R`<div class="charge-settings">
            ${this.renderLimitMode(t)}
            ${this.renderSliderRow(t.target_soc,n("target_soc"),"%")}
            ${this.renderLimitNotes(t)}
            ${this.renderSliderRow(t.charge_current_limit,n("charge_current_limit"),"A")}
            ${this.refused(t,"amp_limit",t.charge_current_limit)?this.renderNote(n("car_refused"),"bad"):K}
            ${$?this.renderScheduleRow(t,$):K}
            ${k?this.renderChargingButtons(k,!!$&&"on"===wt(this.hass,$),"charging"===i):K}
          </div>`:K}
      ${this.climatePanelOpen&&q&&B?this.renderClimatePanel(t,h,y,p,S):K}
    `}extraActions(t){const e=t=>Bt(this.config.labels,t);return[{id:t.flash,text:e("flash"),kind:"press"},{id:t.honk,text:e("honk"),kind:"press"},{id:t.honk_flash,text:e("honk_flash"),kind:"press"},{id:t.lock_reduced,text:e("lock_reduced"),kind:"press"},{id:t.unlock_boot,text:e("unlock_boot"),kind:"unlock"},{id:t.open_boot,text:e("open_boot"),kind:"press",confirm:!0},{id:t.close_boot,text:e("close_boot"),kind:"press",confirm:!0},{id:t.open_windows,text:e("open_windows"),kind:"press",confirm:!0},{id:t.close_windows,text:e("close_windows"),kind:"press",confirm:!0},{id:t.open_sunroof,text:e("open_sunroof"),kind:"press",confirm:!0},{id:t.close_sunroof,text:e("close_sunroof"),kind:"press",confirm:!0},{id:this.hides("air_purification")?void 0:t.air_purification,text:e("purify_air"),kind:"switch"}].filter(t=>{const e=t.id?this.hass.states[t.id]?.state:void 0;return void 0!==e&&"unavailable"!==e})}psPicture(){const t=this.config.images?.views?.parked??"exterior_top_transparent";if(/^(https?:)?\/|^data:/.test(t))return t;const e=xt(this.hass,this.carImagesEntity,t);return"string"==typeof e?e:void 0}psNumeral(){return/(\d+)\D*$/.exec(this.model??"")?.[1]??""}psOpenRoles(t){return ii.filter(([e])=>"on"===wt(this.hass,t[e])).map(([t])=>t)}drawsOpenings(){return!(!1===this.config.images?.show_openings||!this.drawsCar())&&this.psOpenRoles(this.ents).length>0}drawsCar(){return/polestar\s*2\b/i.test(this.model??"")&&!!this.topPicture()}topPicture(){const t=xt(this.hass,this.carImagesEntity,"exterior_top_transparent");return"string"==typeof t?t:void 0}overheadImage(t,e){const{x:i,y:s,width:a,height:n,transform:r}=(o=t,Kt[Wt(o,5)??""]?.overhead??{x:0,y:0,width:800,height:450,transform:"rotate(0)"});var o;return Q`<image href=${t} x=${i} y=${s} width=${a} height=${n} transform=${r} @load=${e??K}></image>`}renderPsCar(t,e=!1,i=!1){const s=i?this.topPicture():this.psPicture(),a=this.psNumeral(),n=!!s&&this.psLoaded===s,r=!n&&a?R`<div class="ps-numeral">${a}</div>`:K;if(!s)return R`${r}`;const o=()=>this.psLoaded=s;if(!(i||/exterior_top/.test(this.config.images?.views?.parked??"exterior_top_transparent")))return R`${r}<img class=${n?"":"hidden"} src=${s} alt="" @load=${o} />`;const l=/polestar\s*2\b/i.test(this.model??""),c=l&&!1!==this.config.images?.show_openings,d="DC"===this.chargingType(),h=l&&"ice"!==this.vehicleKind(t)&&It(this.hass,t)?Q`<defs>
              <linearGradient id="ps-cable-fade" gradientUnits="userSpaceOnUse" x1="590" y1="0" x2="700" y2="0">
                <stop offset="0" stop-color="#fff"></stop>
                <stop offset="1" stop-color="#fff" stop-opacity="0"></stop>
              </linearGradient>
              <mask id="ps-cable-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="450">
                <rect x="0" y="0" width="800" height="450" fill="url(#ps-cable-fade)"></rect>
              </mask>
            </defs>
            <path class="ps-cable" mask="url(#ps-cable-mask)" d="M 556 336 C 562 372 600 384 720 386"
              style=${d?"stroke-width:9":""}></path>
            ${d?Q`<rect class="ps-plug" x="541" y="325" width="30" height="19" rx="5"></rect>`:Q`<rect class="ps-plug" x="545" y="328" width="22" height="13" rx="4"></rect>`}`:K,p=c?this.psOpenMarks(t):K;return R`${r}<svg
        class=${n?"":"hidden"}
        viewBox="25 95 400 600"
        role="img"
        aria-label=${this.model??""}
        style=${e?"":"height:270px"}
      >
        <g transform="translate(450 0) rotate(90)">
          ${this.overheadImage(s,o)}
          ${h}${p}
        </g>
      </svg>`}psOpenMarks(t){const e=new Set(this.psOpenRoles(t)),i=(t,e,i)=>Q`<rect class="ps-open" x=${t} y=${i?113:328} width=${e} height="9" rx="4"
        transform=${`rotate(${i?-32:32} ${t} ${i?117:332})`}></rect>`,s=(t,e,i)=>Q`<line class="ps-open-line" x1=${t} x2=${e} y1=${i?136:314} y2=${i?136:314}></line>`;return Q`
          ${e.has("door_fl")?i(318,100,!1):K}
          ${e.has("door_fr")?i(318,100,!0):K}
          ${e.has("door_rl")?i(425,95,!1):K}
          ${e.has("door_rr")?i(425,95,!0):K}
          ${e.has("window_fl")?s(330,410,!1):K}
          ${e.has("window_fr")?s(330,410,!0):K}
          ${e.has("window_rl")?s(435,505,!1):K}
          ${e.has("window_rr")?s(435,505,!0):K}
          ${e.has("tailgate")?Q`<path class="ps-open-area" d="M 540 151 L 612 149 Q 657 152 659 225 Q 657 298 612 301 L 540 299 Q 533 225 540 151 Z"></path>`:K}
          ${e.has("hood")?Q`<path class="ps-open-area" d="M 268 141 Q 248 225 268 309 L 168 312 Q 122 302 126 225 Q 122 148 168 138 Z"></path>`:K}`}psStatus(t,e,i){const s=t=>Bt(this.config.labels,t);if(this.isDriving())return s("in_use");if("on"===this.climatePhase(t)){const e=this.climateAction(t);if("ventilating"===e)return s("ventilating");const{value:i,unit:a}=this.climateTarget(t),n=$t(this.hass,t.exterior_temperature);return`${s((e?"heating"===e:void 0!==n&&n<i)?"heating_to":"cooling_to")} ${this.oneDecimal(i)}${a}`}if(this.isPurifying(t))return s("purifying");if("charging"===e){const t=this.chargeTimeText();return t?`${s("charging")} · ${t.charAt(0).toLocaleLowerCase(this.locale)}${t.slice(1)}`:s("charging")}const a=Mt(this.hass,t,this.vehicleKind(t));return a?s(a):"done"===e?s("charging_done"):"scheduled"===e?this.scheduleStartText()??s("scheduled"):s("paused"===e?"paused":i?"charge_plugged_in":"ready_to_use")}psScheduleText(t){const e=t=>{const e=wt(this.hass,t);return e&&/^\d{1,2}:\d{2}/.test(e)?this.readyText(e):""},i=e(t.charge_schedule_start),s=e(t.charge_schedule_end);return i&&s?`${i}–${s}`:i}psPlace(t){const e=this.hides("away_location"),i=e?void 0:wt(this.hass,t.location_address);if(i&&"unknown"!==i&&"unavailable"!==i)return i;const s=wt(this.hass,t.location);return s&&"unknown"!==s&&"unavailable"!==s?"home"===s?this.hass.states["zone.home"]?.attributes?.friendly_name??"Home":"not_home"===s?e?"":"Away":s:""}awayHidden(t){return this.hides("away_location")&&"not_home"===wt(this.hass,t.location)}psOutside(t){const e=$t(this.hass,t.exterior_temperature);return void 0===e?"":`${qt(e)}${xt(this.hass,t.exterior_temperature,"unit_of_measurement")??"°C"}`}weatherConditionSensor(t){if(void 0!==t.weather_condition)return t.weather_condition||void 0;const e=this.timerDeviceId;return e?Object.values(this.hass.entities??{}).find(t=>t.device_id===e&&t.entity_id.startsWith("sensor.")&&("weather_condition"===t.translation_key||t.entity_id.endsWith("_weather_condition")))?.entity_id:void 0}weatherEntity(t){if(void 0!==t.weather)return t.weather||void 0;const e=Object.keys(this.hass.states).filter(t=>t.startsWith("weather.")).sort();return e.find(t=>!/hourly|twice_daily/.test(t))??e[0]}weatherIcon(t){const e=this.weatherConditionSensor(t);if(e){const t=this.hass.states[e];if(!t||"unknown"===t.state||"unavailable"===t.state||!t.state)return;const i={cloudy:"mdi:weather-cloudy",partly_cloudy:"mdi:weather-partly-cloudy",sunny:"mdi:weather-sunny",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy"},s=t.attributes?.icon;return"string"==typeof s&&s.startsWith("mdi:")?s:i[t.state]}const i=wt(this.hass,this.weatherEntity(t));if(!i)return;return{"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",exceptional:"mdi:alert-circle-outline",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant"}[i]}renderOutside(t){const e=this.psOutside(t);if(!e)return K;const i=this.weatherIcon(t);return R`<span class="outside">${i?R`<ha-icon class="wx" icon=${i}></ha-icon>`:K}${e}</span>`}isPurifying(t){return!!t.air_purification&&"on"===wt(this.hass,t.air_purification)}psOpen(t){if("climate"===t){const t=this.ents;this.psTab=this.isPurifying(t)&&"off"===this.climatePhase(t)?"air":"climate"}this.disarm(),this.psMenu=null,this.psWindows=!1,this.psDialog=null,this.psPage=t}compactStatus(t,e,i,s){const a=t=>Bt(this.config.labels,t),n=this.hides("warnings")?void 0:(t.warnings??[]).find(t=>he(this.hass,t)&&["alarm_triggered","battery_thermal_event"].includes(this.hass.entities?.[t]?.translation_key??""));if(n)return{text:de(this.hass,n),tone:"bad"};const r=this.offlineText(t);if(r)return{text:r,tone:""};const o=this.hides("openings")?"":this.openingsText(t,1,new Set(s?[t.charge_port]:[]));if(o)return{text:o,tone:"warn"};if(this.isDriving())return{text:a("driving"),tone:""};const l=At(this.hass,t.lock);if("unlocked"===l||"jammed"===l)return{text:a(l),tone:"warn"};if("locking"===l||"unlocking"===l)return{text:a(l),tone:""};const c=Mt(this.hass,t,e);if(c)return{text:a(c),tone:"warn"};if("charging"===i)return{text:this.compactChargeText(s,e),tone:"charge"};const d=this.climatePhase(t);if("failed"===d)return{text:a("climate_failed_warning"),tone:"warn"};if("starting"===d)return{text:a("climate_is_starting"),tone:"climate"};if("on"===d){const e=this.timeLeftText(t.climate_time_left);return{text:e?`${a("climate_on")} · ${e}`:a("climate_on"),tone:"climate"}}return this.isPurifying(t)?{text:a("purifying"),tone:"climate"}:"scheduled"===i?{text:this.scheduleStartText()??a("scheduled"),tone:""}:"paused"===i?{text:a("paused"),tone:""}:"done"===i?{text:a("charging_done"),tone:""}:s?{text:a("charge_plugged_in"),tone:""}:"locked"===l?{text:a("locked"),tone:"quiet"}:{text:t.lock?a("lock_unknown"):"",tone:"quiet"}}compactChargeText(t,e){const i=t=>Bt(this.config.labels,t),s=this.chargeTarget(t,e),a=this.chargeDoneAt(),n=this.config.charge_time??"both";return"none"!==n&&"left"!==n&&null!==s&&a?`${s}% ${i("at")} ${a}`:this.chargeTimeText()??i("charging")}renderCompactCar(t,e){const i=(t,e)=>Q`<image href=${t} x=${e.x} y=${e.y} width=${e.width} height=${e.height}
      transform=${e.turned?`rotate(-90 ${e.x+e.width/2} ${e.y+e.height/2})`:"rotate(0)"}></image>`,s=t=>R`<svg class="c-pic" viewBox="0 0 175 114" aria-hidden="true">${t}</svg>`,a=this.isDriving()?Q`<path class="c-lane" d="M 14 14 H 175 M 14 94 H 175"></path>`:K,n=this.psOpenRoles(t).some(t=>"charge_port"!==t||!e),r=n?this.openingLayers(!1):void 0,o=n&&this.drawsOpenings();if(r){const e=this.compactDoorMarks(t);return s(Q`${a}${[...e?[e]:[],...r].reverse().map(t=>i(t,me))}`)}if(o||this.isDriving()&&this.drawsCar()){const{x:e,y:i,width:n}=fe;return s(Q`${a}<g transform=${`translate(${e} ${i}) scale(${n/800})`}>
          ${this.overheadImage(this.topPicture())}${o?this.psOpenMarks(t):K}
        </g>`)}if(this.isDriving()){const t=kt(this.hass,this.carImagesEntity,"top_view_complete_default");if(t)return s(Q`${a}${i(t,me)}`)}const l=e?"exterior_back":"exterior_side_left",c=this.config.images??{},d=kt(this.hass,c[l],l)||kt(this.hass,this.carImagesEntity,l)||c.fallback;if(!d)return K;if(!e)return s(i(d,pe));const h=/polestar/i.test(this.model??""),p=h?function(t){return Kt[Wt(t,4)??""]?.compactRear}(d)??ge:ue;return s(Q`<defs>
        <linearGradient id="c-lead" gradientUnits="userSpaceOnUse" x1="0" y1="54" x2="0" y2="74">
          <stop offset="0" stop-color="#8a7a6c"></stop>
          <stop offset="1" stop-color="#8a7a6c" stop-opacity="0"></stop>
        </linearGradient>
      </defs>
      ${i(d,p)}
      <g fill="none" stroke-linecap="round">
        <path stroke="url(#c-lead)" stroke-width="1.8" d="M 78 47 C 70 47 70 56 70 74"></path>
        <path stroke="#6b6f76" stroke-width="4" d=${`M 77 47 L ${h?84:86} 46`}></path>
      </g>`)}compactDoorMarks(t){if(!/\b(xc|ex)40\b/i.test(this.model??""))return;const e=t=>!!t&&"on"===wt(this.hass,t),i=(t,e)=>{const i=t=>e?1248-t:t;return`M ${i(239)} ${t} L ${i(78)} ${t+339}`},s=[e(t.door_fl)&&i(1102,!1),e(t.door_fr)&&i(1102,!0),e(t.door_rl)&&i(1590,!1),e(t.door_rr)&&i(1590,!0)].filter(Boolean);if(!s.length)return;const a=this.accentColor(),n=a.includes("var(")?ae:a;return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1248" height="2687" viewBox="0 0 1248 2687"><path d="${s.join(" ")}" fill="none" stroke="${n}" stroke-width="45" stroke-linecap="round"/></svg>`)}`}renderCompact(t,e,i,s){const a=this.hass.themes?.darkMode??!0,n=this.effectiveBackground(a),r=(n?Ke.isLightHexColor(n):null)??!a,o=(n?`background:${n};`:"")+`--volvo-accent-color:${this.accentColor()};`+(this.config.fontFamily?`--volvo-font-family:${this.config.fontFamily};`:""),l="ice"===e,c=$t(this.hass,t.fuel_amount),d=l?$t(this.hass,t.fuel_level)??(void 0!==c&&t.fuel_tank_capacity_l?c/t.fuel_tank_capacity_l*100:void 0):$t(this.hass,t.battery),h=l?t.distance_to_empty_tank:t.distance_to_empty_battery,p=void 0===d?Ye:`${qt(d)}%`,u=`${this.intOrDash($t(this.hass,h))} ${Et(this.hass,h)}`,{text:g,tone:m}=this.compactStatus(t,e,i,s),f="bad"!==m&&!!this.offlineText(t),v=this.hides("charge_target")?null:this.chargeTarget(s,e),b=Number(this.config.low_battery_warning??20),_="charging"===i?"charge":void 0!==d&&!s&&b>0&&d<=b?"warn":"",y=this.config.tap_action?.action??"more-info",w="none"!==y,x=[this.config.name??this.model,p,u,g].filter(Boolean).join(", ");return R`
      <ha-card
        class="compact ${r?"light":""} ${"bad"===m?"bad":""} ${f?"offline":""} ${w?"tappable":""}"
        style=${o}
        role=${w?"more-info"===y?"button":"link":"group"}
        tabindex=${w?"0":K}
        aria-label=${x}
        @click=${w?()=>this.compactTap(l?t.fuel_level??t.fuel_amount??h:t.battery):K}
        @keydown=${w?this.keyTap:K}
      >
        ${this.renderCompactCar(t,s)}
        <div class="c-info">
          ${this.config.name?R`<div class="c-name">${this.config.name}</div>`:K}
          <div class="c-level">${p}<span class="c-range">${u}</span></div>
          <div class="c-status ${m}">${g}</div>
        </div>
        ${void 0===d?K:R`<div class="c-bar">
              <div class="c-fill ${_}" style=${`width:${Math.max(0,Math.min(100,d))}%`}></div>
              ${null!==v?R`<div class="c-target" style=${`left:${v}%`}></div>`:K}
            </div>`}
      </ha-card>
    `}compactTap(t){const e=this.config.tap_action;if("navigate"===e?.action){if(!e.navigation_path)return;history.pushState(null,"",e.navigation_path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}else"url"===e?.action?e.url_path&&window.open(e.url_path,"_blank","noopener"):this.moreInfo(e?.entity??t)}renderPolestar(t,e,i,s,a){const n=this.hass.themes?.darkMode??!0,r=this.effectiveBackground(n),o=(r?Ke.isLightHexColor(r):null)??!n,l=this.accentColor(),c=(r?`--volvo-ps-background:${r};`:"")+(r?`--volvo-ps-tile:color-mix(in srgb, ${r} 88%, ${o?"black":"white"});`:"")+(l?`--volvo-accent-color:${l};`:"")+(this.config.fontFamily?`--volvo-font-family:${this.config.fontFamily};`:""),d=this.psPage;return R`
      <ha-card class="ps ${o?"light":""} ${!1===this.config.square_corners?"":"square"}" style=${c}>
        ${"exterior"===d?this.renderPsExterior(t):"charge"===d?this.renderPsCharge(t,e,i,s):"climate"===d?this.renderPsClimate(t):"location"===d?this.renderPsLocation(t):"car"===d?this.renderPsCarPage(t,a):this.renderPsHome(t,e,i,s,a)}
        <div class="sr-only" aria-live="polite">${this.announcement}</div>
        ${this.renderTimerEditor()} ${this.renderScheduleEditor()} ${this.renderLimitAdvice()}
      </ha-card>
    `}psClimateOff(){return this.config.labels?.climate_not_running??Bt(this.config.labels,"climate_off")}renderLimitAdvice(){if(!this.limitAdvice)return K;const t=t=>Bt(this.config.labels,t),e=/polestar/i.test(this.model??"");return R`<div class="ps-toast" role="status">
      <span>${t(e?"limit_advice_polestar":"limit_advice")}</span>
      <button aria-label=${t("close")} @click=${()=>this.limitAdvice=!1}>×</button>
    </div>`}trackLimitAdvice(){if("polestar"!==this.config?.layout||!this.hass)return;const t=$t(this.hass,this.ents.target_soc);void 0!==t&&(void 0!==this.lastLimit&&this.lastLimit<=90&&t>90&&(this.limitAdvice=!0),this.lastLimit=t)}renderPsHome(t,e,i,s,a){const n=t=>Bt(this.config.labels,t),r=a.filter(t=>!this.hides(t.service?"maintenance":"warnings")),o=$t(this.hass,t.battery),l=$t(this.hass,t.distance_to_empty_battery),c=$t(this.hass,t.target_soc),d="charging"===i,h=this.lockView(t),p=this.psOpenRoles(t).some(t=>ni.has(t)),u=p&&!this.hides("openings")?this.openingsText(t):"",g=this.stoppingClimate&&this.climateSending(t),m=g?"on":this.climatePhase(t),f="starting"===m&&this.climateStarting(t),v=g?n("climate_stopping").replace("…",""):"on"===m?this.timeLeftText(t.climate_time_left)??n("climate_running"):f?n("initializing"):"starting"===m?n("climate_starting").replace("…",""):"failed"===m?n("climate_failed"):this.isPurifying(t)?n("purifying"):this.nextTimerDay(t)??this.psClimateOff();let b;b=d?this.chargeTimeText()??n("charging"):"scheduled"===i&&this.scheduleStartText()?this.scheduleStartText():"paused"===i?n("paused"):void 0!==c?`${qt(c)}% ${n("limit")}`:this.plugText(t,s);const _=xt(this.hass,t.target_soc,"pending_target"),y="number"==typeof _||[t.target_soc,t.target_soc_mode].some(t=>!!t&&this.pendingIds.has(t));y&&!d&&(b=`${qt(Number(_??c))}% ${n("limit")}`);const w=!y&&void 0!==c&&c>90,x=h.moving||!!t.lock&&this.pendingIds.has(t.lock),k=Mt(this.hass,t,e);k&&(b=n(k));const $=!!(t.start_climatisation||t.stop_climatisation||t.climatisation),C=(t,e,i,s,a,n=K,r=!1)=>R`<button class="ps-tile ${s?"active":""}" @click=${()=>this.psOpen(t)} aria-label=${`${e}: ${i}`}>
      <div class="ps-tile-title">${e}</div>
      <div class="ps-tile-value ${r?"pending":""}">${i}</div>
      <span class="ps-dots" aria-hidden="true">···</span>
      <div class="ps-tile-icon">${a}${n}</div>
    </button>`,S=this.config.charge_time??"both",A=!d||"both"!==S&&"done"!==S?null:this.chargeDoneAt(),q=d&&"left"===S?this.chargingTimeLeft():null,I=d?this.chargingPower():null,L=[...A?[[n("done"),A,t.charging_time_left]]:[],...q?[[n("charging"),q,t.charging_time_left]]:[],...I?[[n("power"),I,t.charging_power]]:[]],T=this.psPlace(t).split(",")[0],M=this.psOutside(t);return R`
      <div class="ps-top">
        <div class="ps-stats" @click=${()=>this.moreInfo(t.battery)}>
          ${void 0!==o?R`<div class="ps-big ${d?"charging":""}">${qt(o)}%</div>`:K}
          ${void 0!==l?R`<div class="ps-big ${d?"charging":""}">${this.int(l)} ${Et(this.hass,t.distance_to_empty_battery)}</div>`:K}
          ${void 0!==o?R`<div class="ps-bar">
                <div class="ps-fill ${d?"charging":""}" style=${`width:${Math.max(0,Math.min(100,o))}%`}></div>
                ${void 0!==c&&c<100&&!this.hides("charge_target")?R`<div class="ps-limit" style=${`left:${c}%`}></div>`:K}
              </div>`:K}
          ${r.length?R`<div class="ps-chips">${this.renderTopChips(t,r)}</div>`:K}
          <div
            class="ps-namebox"
            role="button"
            tabindex="0"
            @keydown=${this.keyTap}
            @click=${t=>{t.stopPropagation(),this.psOpen("car")}}
          >
            ${L.length?L.map(([t,e,i])=>R`<div class="ps-fact" @click=${this.moreInfoStop(i)}>
                      <div class="ps-name">${t}</div>
                      <div class="ps-status">${e}</div>
                    </div>`):R`${this.config.name?R`<div class="ps-name">${this.config.name}</div>`:K}
                  <div class="ps-status">${this.offlineText(t)??this.psStatus(t,i,s)}</div>`}
          </div>
        </div>
        <div class="ps-car" @click=${()=>this.psOpen("exterior")}>
          ${this.isDriving()?R`<div class="road ps-road" aria-hidden="true">
                ${[-.5,.5].map(t=>R`<div class="lane" style=${`--at:${t}`}></div>`)}
              </div>`:K}
          ${this.renderPsCar(t)}
        </div>
        ${this.renderConfirmHint()}
      </div>
      ${this.warningsOpen&&r.length>1?this.renderWarningList(r):K}
      <div class="ps-tiles">
        ${t.lock&&!this.hides("tile_exterior")?C("exterior",n("exterior"),x?h.text.replace("…",""):u||h.text,h.alert||p||"locking"===h.state,x?R`<div class="ps-spinner"></div>`:this.renderLockIcon(h),K,x):K}
        ${$&&!this.hides("tile_climate")?C("climate",n("climate"),v,"on"===m||f||"off"===m&&this.isPurifying(t),g||"starting"===m&&!f?R`<div class="ps-spinner"></div>`:this.renderIcon(Dt),K,g||"starting"===m):K}
        ${"ice"===e||this.hides("tile_charge")?K:C("charge",n("charge"),b,d||w,y?R`<div class="ps-spinner"></div>`:R`<div class="ps-ring">${this.renderIcon(Pt)}</div>`,K,y)}
        ${(T||t.flash||t.location||t.location_address)&&!this.hides("tile_location")?C("location",n("location"),T||(this.awayHidden(t)?"":n("location_off")),!1,R`<ha-icon icon="mdi:car-light-high"></ha-icon>`,M?R`<span class="ps-corner">${this.renderOutside(t)}</span>`:K):K}
      </div>
      ${this.renderCustom()}
    `}renderPsHead(t,e){return R`<div class="ps-page-head">
      <button class="ps-back" aria-label=${Bt(this.config.labels,"back")} @click=${()=>{this.disarm(),this.psMenu=null,this.psWindows=!1,this.psDialog=null,this.psAirInfo=!1,this.psPage=null}}>←</button>
      <div class="ps-page-title">${t}</div>
      ${e?R`<button class="ps-info" aria-label=${Bt(this.config.labels,"aq_info_title")} @click=${e}>i</button>`:R`<span></span>`}
    </div>`}renderPsChips(t){return t.length?R`<div class="ps-chips-row">
      ${t.map(t=>R`<button
          class="ps-chip ${this.pendingIds.has(t.id)?"pending":""} ${this.armed===`extra:${t.id}`?"armed":""}"
          @click=${()=>this.runExtra(t)}
        >
          ${t.text}
        </button>`)}
    </div>`:K}renderPsStepper(t,e,i){const s=this.numberAttrs(t);if(!t||!s)return K;const a=e=>this.stepNumber(t,this.stepped(s,e),i);return R`<div class="ps-row">
      <button class="ps-step" aria-label=${`${i} −`} ?disabled=${s.value<=s.min} @click=${()=>a(-1)}>−</button>
      <div>${this.oneDecimal(s.value)}${e}</div>
      <button class="ps-step" aria-label=${`${i} +`} ?disabled=${s.value>=s.max} @click=${()=>a(1)}>+</button>
    </div>`}renderPsCharge(t,e,i,s){const a=t=>Bt(this.config.labels,t),n=$t(this.hass,t.battery),r=$t(this.hass,t.distance_to_empty_battery),o=$t(this.hass,t.target_soc),l="charging"===i,c=this.plugText(t,s),d=this.psStatus(t,i,s),h="on"===wt(this.hass,t.charge_schedule),p=l?this.chargingPower():null,u=l&&"both"===(this.config.charge_time??"both")?this.chargingTimeLeft():null,g=[p?[this.chargingType(),p].filter(Boolean).join(" "):"",u].filter(Boolean).join(" · ");return R`<div class="ps-page">
      ${this.renderPsHead(a("charge"))}
      <div class="ps-charge-block" @click=${()=>this.moreInfo(t.battery)}>
        <div class="ps-fill ${l?"charging":""}" style=${`width:${Math.max(0,Math.min(100,n??0))}%`}></div>
        ${void 0!==o&&o<100?R`<div class="ps-limit" style=${`left:${o}%`}></div>`:K}
        <div class="ps-charge-text">
          ${void 0!==n?R`<div>${qt(n)}%</div>`:K}
          ${void 0!==r?R`<div>${this.int(r)} ${Et(this.hass,t.distance_to_empty_battery)}</div>`:K}
        </div>
      </div>
      <div class="ps-page-body">
        <div class="ps-headline">${c}</div>
        ${d!==c?R`<div class="ps-subline">${d}</div>`:K}
        ${g?R`<div class="ps-small">${g}</div>`:K}
      </div>
      ${"ice"!==e&&(t.target_soc||t.charge_current_limit)?R`<div class="ps-section">${a("set_limits")}</div>
            <div class="ps-notes">${this.renderLimitMode(t)}</div>
            ${this.renderPsStepper(t.target_soc,"%",a("target_soc"))}
            <div class="ps-notes">${this.renderLimitNotes(t)}</div>
            ${this.renderPsStepper(t.charge_current_limit," A",a("charge_current_limit"))}
            ${this.refused(t,"amp_limit",t.charge_current_limit)?R`<div class="ps-notes">${this.renderNote(a("car_refused"),"bad")}</div>`:K}`:K}
      ${t.charge_schedule?R`<div class="ps-row plain">
            <div>
              <div>${a("schedule")}</div>
              ${this.renderScheduleTimes(t,"ps-small")}
            </div>
            ${this.renderSwitch(t.charge_schedule,h,"schedule",a("schedule"),()=>this.setSchedule(t.charge_schedule,!h))}
          </div>
          <div class="ps-notes">${this.renderScheduleNote(t)}</div>`:K}
      ${t.charging_switch&&s&&this.hass.states[t.charging_switch]&&"unavailable"!==this.hass.states[t.charging_switch].state?R`<div class="ps-bottom">
            ${this.renderPsBar("",a(l?"stop_charging":h?"override_schedule":"start_charging"),()=>l||!h?this.setCharging(t.charging_switch,!l):this.setCharging(t.charging_switch,!0,a("override_schedule")),this.pendingIds.has(t.charging_switch),l&&h?[{text:a("override_schedule"),run:()=>this.setCharging(t.charging_switch,!0,a("override_schedule")),pending:this.pendingIds.has(t.charging_switch),armKey:"charging:on"}]:[],"bar",l?"charging:off":"charging:on")}
          </div>`:K}
      ${this.renderConfirmHint()}
    </div>`}renderPsBar(t,e,i,s,a,n,r="",o=""){const l=this.psMenu===t&&a.length>0;return R`
      ${l?R`<div class="ps-options ${n}">
            ${a.map(t=>R`<button class="ps-option ${t.pending?"pending":""} ${t.armKey&&this.armed===t.armKey?"armed":""}" @click=${()=>{t.run(),t.armKey&&this.armed===t.armKey||(this.psMenu=null)}}>${t.text}</button>`)}
          </div>`:K}
      <div class="ps-action-wrap">
        <button class="ps-action ${o} ${s?"pending":""} ${r&&this.armed===r?"armed":""}" @click=${i}>${e}</button>
        ${a.length?R`<button
              class="ps-chevron ${l?"open":""}"
              aria-label=${Bt(this.config.labels,"more_options")}
              aria-expanded=${l?"true":"false"}
              @click=${()=>this.psMenu=l?null:t}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" /></svg>
            </button>`:K}
      </div>
    `}renderPsBootDialog(t){if("boot"!==this.psDialog||!t.unlock_boot)return K;const e=t=>Bt(this.config.labels,t),i=t.unlock_boot;return R`<div class="ps-dialog-back" @click=${()=>this.psDialog=null}>
      <div class="ps-dialog" role="dialog" aria-modal="true" @click=${t=>t.stopPropagation()}>
        <div class="ps-dialog-title">${e("unlock_boot")}</div>
        <div class="ps-dialog-text">${e("unlock_boot_text")}</div>
        <button class="ps-dialog-btn primary" @click=${()=>{this.psDialog=null,this.confirmedLabel=e("unlock_boot"),this.send(i,()=>i.startsWith("lock.")?this.hass.callService("lock","unlock",{entity_id:i}):this.hass.callService("button","press",{entity_id:i}))}}>${e("unlock_boot")}</button>
        <button class="ps-dialog-btn" @click=${()=>this.psDialog=null}>${e("cancel")}</button>
      </div>
    </div>`}renderPsExterior(t){const e=t=>Bt(this.config.labels,t),i=this.lockView(t),s=this.extraActions(t),a=t=>s.find(e=>e.id===t),n=a(t.open_windows),r=a(t.close_windows),o=[...t.lock&&"unknown"===i.state?[{text:e("unlock"),run:()=>this.callLock(!1),pending:this.pendingIds.has(t.lock),armKey:"unlock"}]:[],...t.lock?[{text:e("lock"),run:()=>this.callLock(!0),pending:this.pendingIds.has(t.lock),armKey:"lock"}]:[],...t.lock_reduced&&"unavailable"!==this.hass.states[t.lock_reduced]?.state?[{text:e("lock_reduced"),run:()=>this.confirm("lock_reduced",e("lock_reduced"))&&this.pressButton(t.lock_reduced),pending:this.pendingIds.has(t.lock_reduced),armKey:"lock_reduced"}]:[]],l=s.filter(e=>![t.flash,t.honk,t.honk_flash,t.air_purification,t.open_windows,t.close_windows,t.unlock_boot,t.lock_reduced].includes(e.id));return R`<div class="ps-page">
      ${this.renderPsHead(e("exterior"))}
      <div class="ps-hero">
        ${this.renderPsCar(t,!0)}
        ${t.unlock_boot&&"unavailable"!==this.hass.states[t.unlock_boot]?.state?R`<button class="ps-boot" aria-label=${e("unlock_boot")} @click=${()=>this.psDialog="boot"}>
              ${this.renderIcon("unlocked"===wt(this.hass,t.unlock_boot)?Ht:zt)}
            </button>`:K}
        ${this.renderConfirmHint()}
      </div>
      <div class="ps-page-body ps-split">
        <div>
          <div class="ps-headline">${i.text}</div>
          <div class="ps-subline">${this.openingsText(t,3)||e("doors_closed")}</div>
        </div>
        ${n||r?R`<div class="ps-pill ${this.psWindows?"open":""}">
              ${this.psWindows?R`<!-- Like a car's window switch: up closes, down opens. -->
                    ${r?R`<button
                          class="ps-pill-btn ${this.armed===`extra:${r.id}`?"armed":""}"
                          aria-label=${e("close_windows")}
                          @click=${()=>this.runExtra(r)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" /></svg>
                        </button>`:K}
                    ${n?R`<button
                          class="ps-pill-btn ${this.armed===`extra:${n.id}`?"armed":""}"
                          aria-label=${e("open_windows")}
                          @click=${()=>this.runExtra(n)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
                        </button>`:K}`:K}
              <button
                class="ps-pill-btn"
                aria-label=${e("windows")}
                aria-expanded=${this.psWindows?"true":"false"}
                @click=${()=>{this.disarm(),this.psWindows=!this.psWindows}}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17h16M6 17l3-8h9v8M9 9l-1 4h10" /></svg>
              </button>
            </div>`:K}
      </div>
      ${this.renderPsChips(l)}
      <div class="ps-bottom">
        ${t.lock&&i.usable?this.renderPsBar("lock",i.closed?e("unlock"):e("lock"),()=>this.onLockControl(i.closed),this.pendingIds.has(t.lock)||i.moving,o,"accent",i.closed?"unlock":"lock"):K}
      </div>
      ${this.renderPsBootDialog(t)}
    </div>`}outsideAir(t){const e=t=>Bt(this.config.labels,t),i=this.weatherConditionSensor(t),s=(i?this.hass.states[i]?.attributes:void 0)??{},a={pm25:"PM2.5",no2:"NO₂",o3:"O₃",pm10:"PM10",co:"CO",so2:"SO₂"},n={good:"aq_good",moderate:"aq_moderate",bad:"aq_bad"},r=[...Object.keys(a),...Object.keys(s).filter(t=>t.endsWith("_level")).map(t=>t.slice(0,-6))].filter((t,e,i)=>i.indexOf(t)===e&&"number"==typeof s[t]),o=r.map(t=>{const i=s[`${t}_level`],r=s[`${t}_unit`]??s.pollutant_unit??"µg/m³";return{name:a[t]??t.toUpperCase(),rating:e("string"==typeof i&&n[i]?n[i]:"aq_unknown"),value:`${qt(s[t])} ${r}`}}),l=Object.keys(s).filter(t=>t.startsWith("pollen_")&&"string"==typeof s[t]).map(t=>{const i=t.slice(7),a=`pollen_${s[t]}`;return{name:i.charAt(0).toUpperCase()+i.slice(1),level:a in Nt?e(a):String(s[t])}}),c="string"==typeof s.air_quality_time?new Date(s.air_quality_time):void 0;return{pollutants:o,pollen:l,updated:c&&!Number.isNaN(c.getTime())?c:void 0}}psSuburb(t){const e=this.psPlace(t),i=e.indexOf(",");return(i>0?e.slice(i+1):e).split(",")[0].trim().replace(/\s+[A-Z]{2,3}\s+\d{4}$/,"").trim()}renderPsOutsideAir(t){const e=t=>Bt(this.config.labels,t),i=this.outsideAir(t);if(!i.pollutants.length&&!i.pollen.length)return K;const s=this.psSuburb(t);return R`${i.pollutants.length?R`<div class="ps-section-title small">${e("outside_air_quality")}</div>
            ${i.pollutants.map(t=>R`<div class="ps-kv ps-aq"><div class="ps-dim">${t.name}</div><div class="ps-left">${t.rating}<div class="ps-aq-val">${t.value}</div></div></div>`)}`:K}
      ${i.pollen.length?R`<div class="ps-section-title small">${e("outside_pollen")}</div>
            ${i.pollen.map(t=>R`<div class="ps-kv ps-aq"><div class="ps-dim">${t.name}</div><div class="ps-left">${t.level}</div></div>`)}`:K}
      ${s||i.updated?R`<div class="ps-aq-foot">
            ${s?R`<div>${e("aq_in")} ${s}</div>`:K}
            ${i.updated?R`<div>${e("aq_updated")} ${this.timeText(i.updated)}</div>`:K}
          </div>`:K}`}renderPsAirInfo(){const t=t=>Bt(this.config.labels,t),e=(t,e,i,s="")=>R`<div class="ps-kv ps-aq"><div class=${s}>${t}</div><div class="ps-left">${e?R`<div>${e}</div>`:K}<div class="ps-dim">${i}</div></div></div>`;return R`<div class="ps-page-body ps-aq-info">
        <div class="ps-headline">${t("aq_info_purify")}</div>
        <div class="ps-aq-text">${t("aq_info_purify_detail")}</div>
      </div>
      ${e(t("pm25"),"",t("aq_info_pm25"))}
      <div class="ps-section-title small ps-dim">${t("aq_info_indicators")}</div>
      ${e(t("aq_good"),"0–15 µg/m³",t("aq_info_good"))}
      ${e(t("aq_moderate"),"16–49 µg/m³",t("aq_info_moderate"))}
      ${e(t("aq_bad"),"50+ µg/m³",t("aq_info_bad"),"ps-bad")}
      ${e(t("aq_unknown"),"",t("aq_info_unknown"))}
      <div class="ps-section-title">${t("outside_air_quality")}</div>
      <div class="ps-page-body"><div class="ps-aq-text">${t("aq_info_outside")}</div></div>`}psAirRating(t){const e=t=>Bt(this.config.labels,t);return e(void 0===t?"aq_unknown":t<15.5?"aq_good":t<49.5?"aq_moderate":"aq_bad")}psClimateInfo(t){const e=t.climatisation??t.start_climatisation??t.climate_active;if(!e||"polestar"!==this.hass.entities?.[e]?.platform)return"";const{value:i,unit:s}=this.climateTarget(t),a=`${this.oneDecimal(i)}${s}`;return Bt(this.config.labels,"climate_info").replace("{temp}",a)}renderPsClimate(t){const e=t=>Bt(this.config.labels,t),i=this.climatePhase(t),s="on"===i||"starting"===i,a=xt(this.hass,this.carImagesEntity,"interior_1")??xt(this.hass,this.carImagesEntity,"interior_2"),n=this.outsideAir(t),r=!!(t.air_quality||t.air_purification||n.pollutants.length||n.pollen.length),o=r?this.psTab:"climate",l="on"===i?this.timeLeftText(t.climate_time_left)??e("climate_running"):"starting"===i?this.climateStarting(t)?e("initializing"):e("climate_starting"):"failed"===i?e("climate_failed"):this.isPurifying(t)?e("purifying"):this.psClimateOff(),c=this.psOutside(t),d=this.psPlace(t),h=$t(this.hass,t.air_quality),p=t.air_quality?this.hass.states[t.air_quality]:void 0,u=p?new Date(p.last_updated??p.last_changed??""):void 0,g="on"===wt(this.hass,t.air_purification),m=r?R`<div class="ps-tabs" role="tablist">
          <button role="tab" aria-selected=${"climate"===o?"true":"false"} class=${"climate"===o?"on":""} @click=${()=>this.psTab="climate"}>
            ${e("climate")}
          </button>
          <button role="tab" aria-selected=${"air"===o?"true":"false"} class=${"air"===o?"on":""} @click=${()=>this.psTab="air"}>
            ${e("air_quality_tab")}
          </button>
        </div>`:K,f=R`<div class="ps-page-body">
        <div class="ps-headline">${l}</div>
        ${"on"===i?R`<div class="ps-subline">${this.psStatus(t,"idle",!1)}</div>`:K}
        ${c||d?R`<div class="ps-small">${this.renderOutside(t)}${c&&d?" · ":""}${d}</div>`:K}
      </div>
      <div class="ps-bottom">
        ${this.renderPsBar(s?"":"climate",e(s?"stop":"start"),()=>this.onClimateControl(s),this.climateSending(t),[],"bar","climate",s?"big stop":"big")}
        ${this.psClimateInfo(t)?R`<div class="ps-climate-info">${this.psClimateInfo(t)}</div>`:K}
      </div>
      <div class="ps-timers">${this.renderClimateSettings(t)} ${this.renderClimateTimers(t,"ps")}</div>`,v=R`<div class="ps-page-body">
        ${g?R`<div class="ps-headline">${e("purifying")}</div>`:K}
        <div class="ps-kv big">
          <div>${e("pm25")}</div>
          <div>
            ${void 0!==h?R`<div>${this.psAirRating(h)}</div>
                  <div class="ps-subline">${qt(h)} ${xt(this.hass,t.air_quality,"unit_of_measurement")??"µg/m³"}</div>
                  ${u&&!Number.isNaN(u.getTime())?R`<div class="ps-small">${e("at")} ${this.timeText(u)}</div>`:K}`:R`<div>${this.psAirRating(void 0)}</div>`}
          </div>
        </div>
      </div>
      ${t.air_purification&&!this.hides("air_purification")?R`<div class="ps-bottom">
            ${this.renderPsBar("",e(g?"stop":"start"),()=>this.confirm("purify",e(g?"stop_purifying":"purify_air"))&&this.send(t.air_purification,()=>this.hass.callService("switch",g?"turn_off":"turn_on",{entity_id:t.air_purification})),this.pendingIds.has(t.air_purification),[],"bar","purify")}
          </div>`:K}
      ${this.renderPsOutsideAir(t)}`;return R`<div class="ps-page">
      ${this.renderPsHead("air"===o&&this.psAirInfo?e("aq_info_title"):e("climate"),"air"===o?()=>this.psAirInfo=!this.psAirInfo:void 0)}
      ${"air"===o&&this.psAirInfo?this.renderPsAirInfo():R`${"string"==typeof a?R`<div class="ps-hero"><img src=${a} alt="" /></div>`:K}
            ${m}
            ${"air"===o?v:f}`}
      ${this.renderConfirmHint()}
    </div>`}renderPsLocation(t){const e=t=>Bt(this.config.labels,t),i=this.psPlace(t),s=i.indexOf(","),a=s>0?i.slice(0,s):i,n=s>0?i.slice(s+1).trim():"",r=xt(this.hass,t.location_address,"parked_since"),o=r?new Date(r):void 0,l=this.psOutside(t),c=o&&!Number.isNaN(o.getTime())?`${e("parked_since")} ${this.timeText(o)}`:"",d=c||l?R`${c}${c&&l?", ":""}${this.renderOutside(t)}`:"",h=t=>!!t&&void 0!==this.hass.states[t]&&"unavailable"!==this.hass.states[t].state,p=[...h(t.honk_flash)?[{text:e("lights_and_horn"),run:()=>this.confirm("honk_flash",e("lights_and_horn"))&&this.pressButton(t.honk_flash),pending:this.pendingIds.has(t.honk_flash),armKey:"honk_flash"}]:[],...h(t.honk)?[{text:e("horn"),run:()=>this.confirm("honk",e("horn"))&&this.pressButton(t.honk),pending:this.pendingIds.has(t.honk),armKey:"honk"}]:[]];return R`<div class="ps-page">
      ${this.renderPsHead(e("location"))}
      <div class="ps-page-body">
        ${this.awayHidden(t)?K:R`<div class="ps-headline">${a||e("location_off")}</div>`}
        ${n?R`<div class="ps-headline">${n}</div>`:K}
        ${d?R`<div class="ps-small">${d}</div>`:K}
        ${i||this.awayHidden(t)?K:R`<div class="ps-small">${e("location_off_help")}</div>`}
      </div>
      ${(i||this.awayHidden(t))&&(t.location||t.location_address)?R`<div class="ps-chips-row">
            <button class="ps-chip" @click=${()=>this.moreInfo(t.location||t.location_address)}>${e("open_map")}</button>
          </div>`:K}
      <div class="ps-bottom">
        ${h(t.flash)?this.renderPsBar("lights",e("flash"),()=>this.confirm("flash",e("flash"))&&this.pressButton(t.flash),this.pendingIds.has(t.flash),p,"bar","flash"):K}
      </div>
      ${this.renderConfirmHint()}
    </div>`}psLightGroups(t){const e=t=>Bt(this.config.labels,t),i=t.light_status&&this.hass.states[t.light_status]?.attributes||{},s=[[/brake/,"lights_brake"],[/fog/,"lights_fog"],[/position/,"lights_position"],[/high_beam/,"lights_high_beam"],[/low_beam/,"lights_low_beam"],[/daytime/,"lights_drl"],[/turn_indicator/,"lights_turn"],[/registration|plate/,"lights_plate"],[/side_mark/,"lights_side_marker"]],a=[];for(const[t,n]of s){const s=Object.entries(i).filter(([e,i])=>t.test(e)&&("ok"===i||"failure"===i)).map(([,t])=>t);s.length&&a.push({name:e(n),ok:s.filter(t=>"ok"===t).length,total:s.length})}return a}renderPsCarPage(t,e){const i=t=>Bt(this.config.labels,t),s=St(this.hass,t.trips_this_month)||St(this.hass,t.distance_this_month),a=i("trips").charAt(0).toLocaleUpperCase(this.locale)+i("trips").slice(1),n=e.filter(t=>!t.note).length,r=this.vehicleInfo(t),o=(t,e=0)=>{const i=$t(this.hass,t);if(void 0===i)return"";const s=xt(this.hass,t,"unit_of_measurement")??"";return`${i.toLocaleString(this.locale,{maximumFractionDigits:e})}${s?` ${s}`:""}`},l=xt(this.hass,this.carImagesEntity,"exterior_side_transparent")??xt(this.hass,this.carImagesEntity,"exterior_side_left"),c=r.c3_model_year??r.model_year??/\((\d{4})\)/.exec(this.hass.devices?.[this.deviceSetup.deviceId??""]?.model??"")?.[1],d=wt(this.hass,t.software_version)??r.c3_consumer_software_version??r.consumer_software_version,h=(t,e)=>e?R`<div class="ps-kv"><div>${t}</div><div>${e}</div></div>`:K,p=$t(this.hass,t.days_to_service),u=$t(this.hass,t.distance_to_service),g=[void 0!==p?`${this.int(p)} ${i("days")}`:"",void 0!==u?`${this.int(u)} ${Et(this.hass,t.distance_to_service)}`:""].filter(Boolean).join(" / "),m=this.psLightGroups(t),f=[[t.brake_fluid,"brake_fluid"],[t.washer_fluid,"washer_fluid"],[t.coolant,"coolant"]].filter(([t])=>t&&this.hass.states[t]&&"unavailable"!==this.hass.states[t].state),v=(t,e="")=>R`<span class="ps-check ${t?"":"bad"}">${e}${e?" ":""}${t?"✓":"!"}</span>`,b=String(r.c3_propulsion_drivetrain_type??r.drivetrain??"").toUpperCase(),_=Number(r.c3_propulsion_battery_capacity_kwh??r.battery_capacity_kwh);return R`<div class="ps-page">
      ${this.renderPsHead(this.config.name??this.model??"")}
      <div class="ps-hero side">
        ${"string"==typeof l?R`<img src=${l} alt="" />`:K}
      </div>
      <div class="ps-page-body ps-split">
        <div>
          <div class="ps-headline">${this.config.name??this.model??""}</div>
          ${t.odometer?R`<div class="ps-subline">${o(t.odometer)}</div>`:K}
        </div>
        <div class="ps-meta">
          ${c?R`<div class="ps-small">${i("model_year")}</div><div>${c}</div>`:K}
          ${d?R`<div class="ps-small">${i("software")}</div><div>${d}</div>`:K}
        </div>
      </div>
      ${t.trip_auto||t.trip_manual||t.avg_consumption||s?R`<div class="ps-section-title">${i("statistics")}</div>
            ${t.trip_auto?R`<div class="ps-section">${i("last_trip")}</div>`:K}
            ${h(i("distance"),o(t.trip_auto,1))} ${h(i("average_speed"),o(t.avg_speed_auto))}
            ${t.trip_manual||t.avg_consumption?R`<div class="ps-section">${i("since_reset")}</div>`:K}
            ${h(i("distance"),o(t.trip_manual,1))} ${h(i("average_speed"),o(t.avg_speed))}
            ${h(i("average_consumption"),o(t.avg_consumption,1))}
            ${s?R`<div class="ps-section">${i("this_month")}</div>`:K}
            ${h(i("distance"),o(t.distance_this_month))} ${h(a,o(t.trips_this_month))}`:K}
      <div class="ps-section-title">${i("car_status")}</div>
      <div class="ps-kv">
        <div>${i("car_health")}</div>
        <div class=${n?"ps-warn":""}>
          ${n?`${n} ${i("issues")}`:i("no_issues")}
        </div>
      </div>
      ${h(i("service"),g)} ${h(i("cabin_air_filter"),this.filterText(t))}
      ${m.length?R`<div class="ps-section">${i("lights")}</div>
            ${m.map(t=>R`<div class="ps-kv"><div>${t.name}</div><div>${v(t.ok===t.total,t.total>1?`${t.ok}/${t.total}`:"")}</div></div>`)}`:K}
      ${f.length?R`<div class="ps-section">${i("fluids")}</div>
            ${f.map(([t,e])=>R`<div class="ps-kv"><div>${i(e)}</div><div>${v("on"!==wt(this.hass,t))}</div></div>`)}`:K}
      ${b||Number.isFinite(_)||c?R`<div class="ps-section-title">${i("specifications")}</div>
            ${h(i("drivetrain"),b)}
            ${h(i("battery_capacity"),Number.isFinite(_)?`${_.toFixed(1)} kWh`:"")}
            ${h(i("model_year"),c?String(c):"")}`:K}
    </div>`}timeText(t){const e=this.hass.locale?.time_format,i={hour:"2-digit",minute:"2-digit"};"24"===e&&(i.hourCycle="h23"),"12"===e&&(i.hour12=!0);try{return t.toLocaleTimeString(this.locale,i)}catch(e){return t.toLocaleTimeString(void 0,i)}}parkedText(t){if(!t)return"";const e=new Date(t);if(Number.isNaN(e.getTime()))return"";const i=t=>Bt(this.config.labels,t),s=t=>new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime(),a=Math.round((s(new Date)-s(e))/864e5);if(0===a)return`${i("parked_today")} ${this.timeText(e)}`;if(1===a)return`${i("parked_yesterday")} ${this.timeText(e)}`;let n;try{n=e.toLocaleDateString(this.locale,{day:"numeric",month:"short"})}catch(t){n=e.toLocaleDateString()}return`${i("parked_on")} ${n} ${this.timeText(e)}`}get timerDeviceId(){if(this.deviceSetup.deviceId)return this.deviceSetup.deviceId;const t=Object.values(this.config.entities??{}).filter(t=>"string"==typeof t&&t.includes("."));for(const e of t){const t=le(this.hass,e);if(t)return t}}nextTimerSensor(t){if(t.next_climate_timer)return t.next_climate_timer;const e=this.timerDeviceId;return e?Object.values(this.hass.entities??{}).find(t=>t.device_id===e&&t.entity_id.startsWith("sensor.")&&("next_climate_timer"===t.translation_key||t.entity_id.endsWith("_next_climate_timer")))?.entity_id:void 0}nextTimerText(t){const e=Date.parse(wt(this.hass,t)??"");if(!Number.isFinite(e))return null;const i=new Date(e),s=this.timeText(i);return i.toDateString()===(new Date).toDateString()?s:`${Ve((i.getDay()+6)%7,this.locale)} ${s}`}nextTimerDay(t){if(!1===this.config.show_climate_timers)return null;const e=Date.parse(wt(this.hass,this.nextTimerSensor(t))??"");if(!Number.isFinite(e))return null;const i=new Date(e),s=new Date,a=new Date(s.getFullYear(),s.getMonth(),s.getDate()+1),n=t=>Bt(this.config.labels,t);return`${i.toDateString()===s.toDateString()?n("today"):i.toDateString()===a.toDateString()?n("tomorrow"):Ve((i.getDay()+6)%7,this.locale,"long")} ${this.timeText(i)}`}timerIds(t){return!1===this.config.show_climate_timers?[]:Ne(this.hass,this.timerDeviceId,t.climate_timers)}readyText(t){const e=/^(\d{1,2}):(\d{2})/.exec(t??"");if(!e)return t??"";const i=new Date;return i.setHours(Number(e[1]),Number(e[2]),0,0),this.timeText(i)}renderClimateTimers(t,e){const i=this.timerIds(t);if(!i.length)return K;const s=Be(this.hass,i),a=function(t,e){return e.find(e=>{const i=t.states[e];return!!i&&(!0===i.attributes?.empty||"unknown"===i.state)})}(this.hass,i),n=t=>Bt(this.config.labels,t),r=this.nextTimerSensor(t),o=this.nextTimerText(r),l=[...s].sort((t,e)=>Re(t.readyAt)-Re(e.readyAt)||t.slot-e.slot);return R`<div class="climate-timers in-${e}">
      <div class="timers-head">
        <span class="timers-title">${n("climate_timers")}</span>
        <button
          class="timers-add"
          ?disabled=${!a}
          title=${a?"":n("no_free_slot")}
          @click=${()=>a&&this.openTimerEditor(a,!0)}
        >
          ${n("add_timer")}
        </button>
      </div>
      ${o?R`<div class="timers-next" @click=${()=>this.moreInfo(r)}>${n("next_climate_timer")} ${o}</div>`:K}
      ${l.map(t=>{const e=de(this.hass,t.entity),i=function(t,e,i,s,a){const n=[...new Set(t.map(t=>Fe.findIndex(e=>e===t||e.startsWith(t.slice(0,3)))))].filter(t=>t>=0).sort((t,e)=>t-e);return n.length?e?7===n.length?a:`${s} ${n.map(t=>Ve(t,i)).join(", ")}`:1===n.length?Ve(n[0],i,"long"):n.map(t=>Ve(t,i)).join(", "):""}(t.weekdays,t.repeat,this.locale,n("every"),n("every_day"));return R`<div class="ctl-row timer-row ${t.on?"":"off"}">
          <button class="timer-open" aria-label=${e} @click=${()=>this.openTimerEditor(t.entity)}>
            <div class="timer-time">
              ${this.readyText(t.readyAt)}
              ${t.pending?R`<ha-icon class="timer-sync" icon="mdi:cloud-sync-outline" title=${n("timer_pending")}></ha-icon>
                    <span class="sr-only">${n("timer_pending")}</span>`:K}
            </div>
            ${i?R`<div class="timer-days-text">${i}</div>`:K}
          </button>
          ${t.unavailable?K:this.renderSwitch(t.entity,t.on,`timer:${t.entity}`,e,()=>this.send(t.entity,()=>this.hass.callService("switch",t.on?"turn_off":"turn_on",{entity_id:t.entity})))}
        </div>`})}
    </div>`}openTimerEditor(t,e=!1){const[i]=e?[]:Be(this.hass,[t]);this.timerEdit={entity:t,isNew:!i,time:i?.readyAt?.slice(0,5)||"07:00",days:i?.weekdays.length?[...i.weekdays]:Ue.slice(0,5),repeat:!i||i.repeat,activated:!i||i.on,busy:!1,confirmDelete:!1,error:""}}timerDomain(t){const e=this.hass.entities?.[t]?.platform;return"polestar"===e||"volvo_au"===e?e:"polestar"===this.config.layout?"polestar":"volvo_au"}patchTimerEdit(t){this.timerEdit&&(this.timerEdit={...this.timerEdit,...t})}async runTimerAction(t,e){const i=this.timerEdit;if(!i)return;this.patchTimerEdit({busy:!0,error:""});const{ok:s,error:a}=await this.withPending(i.entity,()=>this.hass.callService(this.timerDomain(i.entity),t,{entity_id:i.entity,...e}),{quiet:!0});s?this.timerEdit=null:this.patchTimerEdit({busy:!1,confirmDelete:!1,error:li(a)})}saveTimer(){const t=this.timerEdit;if(!t||t.busy)return;const e=t=>Bt(this.config.labels,t);if(!/^\d{1,2}:\d{2}$/.test(t.time))return this.patchTimerEdit({error:e("ready_at")});if(!t.days.length)return this.patchTimerEdit({error:e("pick_a_day")});const[i,s]=t.time.split(":");this.runTimerAction(t.isNew?"set_climate_timer":"change_climate_timer",{ready_at:`${i.padStart(2,"0")}:${s}:00`,weekdays:Ue.filter(e=>t.days.includes(e)),repeat:t.repeat,activated:t.activated})}deleteTimer(){const t=this.timerEdit;if(t&&!t.busy&&!t.isNew)return t.confirmDelete?void this.runTimerAction("delete_climate_timer",{}):this.patchTimerEdit({confirmDelete:!0})}uses24h(){const t=this.hass.locale?.time_format;if("24"===t)return!0;if("12"===t)return!1;try{const e=new Intl.DateTimeFormat("system"===t?void 0:this.locale,{hour:"numeric"}).resolvedOptions().hourCycle;return"h23"===e||"h24"===e}catch(t){return!0}}renderTimePicker(t,e){const[i,s]=t.split(":").map(Number),a=Number.isFinite(i)?i:7,n=Number.isFinite(s)?s:0,r=t=>String(t).padStart(2,"0"),o=(t,i)=>e(`${r(t)}:${r(i)}`),l=t=>Number(t.target.value),c=t=>Bt(this.config.labels,t),d=Array.from({length:60},(t,e)=>e),h=R`<select aria-label="Minute" .value=${String(n)} @change=${t=>o(a,l(t))}>
      ${d.map(t=>R`<option value=${t} ?selected=${t===n}>${r(t)}</option>`)}
    </select>`;if(this.uses24h())return R`<span class="time-pick">
        <select aria-label="Hour" .value=${String(a)} @change=${t=>o(l(t),n)}>
          ${Array.from({length:24},(t,e)=>R`<option value=${e} ?selected=${e===a}>${r(e)}</option>`)}
        </select>:${h}
      </span>`;const p=a>=12,u=a%12||12;return R`<span class="time-pick">
      <select aria-label="Hour" .value=${String(u)} @change=${t=>o(l(t)%12+(p?12:0),n)}>
        ${[12,1,2,3,4,5,6,7,8,9,10,11].map(t=>R`<option value=${t} ?selected=${t===u}>${t}</option>`)}
      </select>:${h}
      <select aria-label="AM or PM" .value=${p?"pm":"am"} @change=${t=>o(a%12+("pm"===t.target.value?12:0),n)}>
        <option value="am" ?selected=${!p}>${c("am")}</option>
        <option value="pm" ?selected=${p}>${c("pm")}</option>
      </select>
    </span>`}renderTimerEditor(){const t=this.timerEdit;if(!t)return K;const e=t=>Bt(this.config.labels,t),i="pending"===this.hass.states[t.entity]?.attributes?.sync_status,s=()=>this.timerEdit=null,a=e=>this.patchTimerEdit({days:t.days.includes(e)?t.days.filter(t=>t!==e):[...t.days,e],error:""});return R`<div class="timer-dialog-back" @click=${s}>
      <div
        class="timer-dialog"
        role="dialog"
        aria-modal="true"
        aria-label=${t.isNew?e("new_timer"):e("edit_timer")}
        @click=${t=>t.stopPropagation()}
      >
        <div class="timer-dialog-title">${t.isNew?e("new_timer"):de(this.hass,t.entity)}</div>
        ${i?R`<div class="timer-pending"><ha-icon class="timer-sync" icon="mdi:cloud-sync-outline"></ha-icon> ${e("timer_pending")}</div>`:K}
        <div class="timer-field">
          <span>${e("ready_at")}</span>
          ${this.renderTimePicker(t.time,t=>this.patchTimerEdit({time:t,error:""}))}
        </div>
        <div class="timer-days" role="group">
          ${Ue.map((e,i)=>R`<button
              class="timer-day ${t.days.includes(e)?"on":""}"
              aria-pressed=${t.days.includes(e)?"true":"false"}
              aria-label=${Ve(i,this.locale,"long")}
              @click=${()=>a(e)}
            >
              ${function(t,e){const i=new Date(2024,0,1+t);try{return i.toLocaleDateString(e,{weekday:"narrow"})}catch(t){return i.toLocaleDateString(void 0,{weekday:"narrow"})}}(i,this.locale)}
            </button>`)}
        </div>
        <div class="ctl-row">
          <span class="ctl-row-label">${e("repeat_weekly")}</span>
          <span class="switch-wrap">
            <ha-switch
              .checked=${t.repeat}
              aria-label=${e("repeat_weekly")}
              @change=${t=>this.patchTimerEdit({repeat:t.target.checked})}
            ></ha-switch>
          </span>
        </div>
        <div class="ctl-row">
          <span class="ctl-row-label">${e("timer_on")}</span>
          <span class="switch-wrap">
            <ha-switch
              .checked=${t.activated}
              aria-label=${e("timer_on")}
              @change=${t=>this.patchTimerEdit({activated:t.target.checked})}
            ></ha-switch>
          </span>
        </div>
        ${t.error?R`<div class="timer-error" role="alert">${t.error}</div>`:K}
        <button class="timer-btn primary ${t.busy?"pending":""}" ?disabled=${t.busy} @click=${()=>this.saveTimer()}>
          ${e("save")}
        </button>
        ${t.isNew?K:R`<button class="timer-btn danger ${t.confirmDelete?"armed":""}" ?disabled=${t.busy} @click=${()=>this.deleteTimer()}>
              ${t.confirmDelete?e("delete_confirm"):e("delete")}
            </button>`}
        <button class="timer-btn" @click=${s}>${e("cancel")}</button>
      </div>
    </div>`}customName(t){return t.name||this.hass.states[t.entity]?.attributes?.friendly_name||t.entity}customState(t){const e=this.hass.states[t];return e?this.hass.formatEntityState?this.hass.formatEntityState(e):`${e.state} ${e.attributes?.unit_of_measurement??""}`.trim():Ye}customIcon(t){return t.icon?R`<ha-icon icon=${t.icon}></ha-icon>`:R`<ha-state-icon .hass=${this.hass} .stateObj=${this.hass.states[t.entity]}></ha-state-icon>`}runCustom(t){const e=function(t){const e=t.split(".")[0];return"button"===e||"input_button"===e?[e,"press"]:"script"===e||"scene"===e?[e,"turn_on"]:"automation"===e?[e,"trigger"]:["switch","input_boolean","light","fan"].includes(e)?[e,"toggle"]:void 0}(t.entity);if(!e)return this.moreInfo(t.entity);this.arm(`custom:${t.entity}`,this.customName(t))&&this.send(t.entity,()=>this.hass.callService(e[0],e[1],{entity_id:t.entity}))}renderCustom(){const t=we(this.config.custom_readings),e=we(this.config.custom_buttons);if(!t.length&&!e.length)return K;return R`<div class="custom">
      ${t.map(t=>R`<div class="custom-row" role="button" tabindex="0" @keydown=${this.keyTap} @click=${()=>this.moreInfo(t.entity)}>
          ${this.customIcon(t)}<span class="custom-name">${this.customName(t)}</span><span>${this.customState(t.entity)}</span>
        </div>`)}
      ${e.length?R`<div class="custom-buttons">
            ${e.map(t=>{const e=this.hass.states[t.entity]?.state;return R`<button
                class="chip ${this.pendingIds.has(t.entity)?"pending":""} ${this.armed===`custom:${t.entity}`?"armed":""}"
                ?disabled=${void 0===e||"unavailable"===e}
                @click=${()=>this.runCustom(t)}
              >
                ${this.customIcon(t)}<span>${this.customName(t)}${i=t.entity,/^(button|input_button|script|scene|automation)\./.test(i)?K:R` · ${this.customState(t.entity)}`}</span>
              </button>`;var i})}
          </div>`:K}
    </div>`}renderAddress(t){const e=this.hass.states[t.location_address],i=this.hides("away_location")?this.psPlace(t):e?.state;if(!i||"unknown"===i||"unavailable"===i)return R``;const s=this.parkedText(e.attributes?.parked_since);return R`<div class="address" @click=${()=>this.moreInfo(t.location||t.location_address)}>
      ${this.renderStrokeIcon('<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>')}
      <div>
        <div class="address-title">${i}</div>
        ${s?R`<div class="address-sub">${s}</div>`:K}
      </div>
    </div>`}renderMonth(t){if(this.hides("trips"))return K;const e=t=>Bt(this.config.labels,t),i=St(this.hass,t.trips_this_month)?$t(this.hass,t.trips_this_month):void 0,s=St(this.hass,t.distance_this_month)?$t(this.hass,t.distance_this_month):void 0,a=[void 0!==i?`${this.int(i)} ${e(1===qt(i)?"trip":"trips")}`:"",void 0!==s?`${this.int(s)} ${Et(this.hass,t.distance_this_month)}`:""].filter(Boolean);return a.length?R`<div class="address" @click=${()=>this.moreInfo(void 0!==s?t.distance_this_month:t.trips_this_month)}>
      <ha-icon icon="mdi:map-marker-distance"></ha-icon>
      <div>
        <div class="address-title">${a.join(" · ")}</div>
        <div class="address-sub">${e("this_month")}</div>
      </div>
    </div>`:K}renderConfirmHint(){const t=this.confirmText();if(t)return R`<div class="confirm-hint">${t}</div>`;const e=this.feedback;if(!e)return K;const i="ok"===e.tone&&e.what&&void 0!==e.since&&this.commandDone(e.since);return R`<div class="confirm-hint ${e.tone}">${i?`${(t=>Bt(this.config.labels,t))("command_done")}: ${e.what}`:e.text}</div>`}commandDone(t){const e=this.hass.states[this.ents.last_command??""];if(!e||"success"!==e.state)return!1;const i=Date.parse(String(e.attributes?.at??""));return!Number.isNaN(i)&&i>=t-2e3}confirmText(){return this.armed&&this.armedLabel?`${(t=>Bt(this.config.labels,t))("confirm")}: ${this.armedLabel}`:""}renderActionsDialog(t,e){const i=this.lockView(t),s=Bt(this.config.labels,i.closed?"unlock":"lock"),a=!!(t.start_climatisation||t.stop_climatisation||t.climatisation),n=this.climateIsOn(t),r=e?"dark":"light";return R`
      <div
        class="actions-backdrop"
        @click=${t=>{t.stopPropagation(),this.closeActions()}}
      >
        ${this.renderConfirmHint()}
        <div class="actions-panel" @click=${t=>t.stopPropagation()}>
          ${t.lock?R`
                <button
                  class="icon-button ${r} ${"lock"===this.armed||"unlock"===this.armed?"armed":""}"
                  aria-label=${i.usable?s:i.text}
                  ?disabled=${!i.usable}
                  @click=${()=>this.callLock(!i.closed)}
                >
                  ${this.renderLockIcon(i)}
                  <span>${i.usable?s:i.text}</span>
                </button>
              `:K}
          ${a?R`
                <button
                  class="icon-button ${r} ${n?"active":""} ${"climate"===this.armed?"armed":""}"
                  aria-label=${Bt(this.config.labels,"climate")}
                  @click=${()=>{const e=this.climatePhase(t);this.onClimateControl("on"===e||"starting"===e)}}
                >
                  ${this.renderIcon(Dt,"",n)}
                  <span>${Bt(this.config.labels,"climate")}</span>
                </button>
              `:K}
        </div>
      </div>
    `}renderLightningIcon(){return this.renderIcon(Pt,"",!0,"icon-svg")}renderIcon(t,e="",i=!1,s="icon-svg-stroke"){return R`<svg class="${s} ${e}" viewBox="0 0 24 24" fill="currentColor">
      ${(i?t.filled:t.outline).map(t=>Q`<path fill-rule="evenodd" clip-rule="evenodd" d=${t}></path>`)}
    </svg>`}renderStrokeIcon(t,e=""){return R`<svg
      class="icon-svg-stroke ${e}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      ${yt(t)}
    </svg>`}renderClimateFrames(t){const e=1*t.length;return R`${t.map((i,s)=>R`<div
          class="car-image climate-frame ${0===s?"first":""}"
          style=${`background:url('${i}') ${Ze} no-repeat transparent;animation-duration:${e}s;animation-delay:${1*(s-t.length)}s;`}
        ></div>`)}`}renderChargeGlow(){const t=se(this.model,this.config.overlay),e=349+t.port_x,i=10.5+t.port_y;return R`<svg
      class="cable charge-glow"
      viewBox="0 0 340 232"
      aria-hidden="true"
      style="bottom: ${t.cable_bottom}; width: ${t.cable_width};"
    >
      <defs>
        <radialGradient id="charge-glow-fill">
          <stop offset="0%" stop-color="rgb(40, 220, 90)" stop-opacity="1"></stop>
          <stop offset="55%" stop-color="rgb(40, 220, 90)" stop-opacity="0.75"></stop>
          <stop offset="100%" stop-color="rgb(40, 220, 90)" stop-opacity="0"></stop>
        </radialGradient>
      </defs>
      ${[0,2,4].map(t=>Q`<circle class="pulse-ring" cx=${e} cy=${i} r="70" fill="url(#charge-glow-fill)" style=${`animation-delay:${t}s`}></circle>`)}
    </svg>`}renderCable(){const t=se(this.model,this.config.overlay),e="DC"===this.chargingType(),i=t.port_x,s=t.port_y,a=t.port_angle,n=349,r=10.5,o=`translate(${i} ${s}) rotate(${a} ${n} ${r})`,l=(t,e)=>{const o=a*Math.PI/180,[l,c]=[t-n,e-r],d=n+l*Math.cos(o)-c*Math.sin(o)+i,h=r+l*Math.sin(o)+c*Math.cos(o)+s;return`${d.toFixed(1)} ${h.toFixed(1)}`},c=Gt(this.model),d=c?`M 0 221 C 120 222 208 222 238 165 C 260 123 ${l(274,40)} ${l(304.5,18.3)}`:`M 0 221 C 105 222 165 212 186 160 C 197 132 198 102 208 80 C 222 45 ${l(252,22)} ${l(290,12)}`;return R`<svg
      class="cable"
      viewBox="0 0 340 232"
      aria-hidden="true"
      style="bottom: ${t.cable_bottom}; width: ${t.cable_width};"
    >
      <defs>
        <filter id="cable-shadow" x="-10%" y="-200%" width="120%" height="500%">
          <feGaussianBlur stdDeviation="2.5"></feGaussianBlur>
        </filter>
      </defs>
      <ellipse cx="60" cy="227" rx="75" ry="3.5" fill="rgba(0,0,0,0.55)" filter="url(#cable-shadow)"></ellipse>
      ${c?K:Q`<g transform=${`${o} rotate(${t.port_tilt} ${n} ${r})`}>${this.renderFlap(e)}</g>`}
      <!-- A DC fast charger's cable is thicker than a home charger's. -->
      <path class="cable-body" d=${d} fill="none" stroke-width=${c?e?9:6.5:e?10:7.5} stroke-linecap="round"></path>
      <path class="cable-shine" d=${d} fill="none" stroke-width="1.6" stroke-linecap="round" transform="translate(-1.2 -1.6)"></path>
      <g transform=${o}>${c?this.renderPolestar2Plug(e):e?this.renderDcPlug():this.renderAcPlug()}</g>
    </svg>`}renderFlap(t){const e=this.paintColour()??"#d6d1c8";return Q`<path class="cable-flap-face" style=${`fill:${e}`}
        d="M 345 -31 L 318 -39 Q 309 -41 309 -32 L 309 -4 Q 309 4 317 5 L 345 9 Z"></path>
      <path class="cable-flap"
        d="M 348 -29 L 322 -37 Q 313 -39 313 -30 L 313 -2 Q 313 6 321 7 L 348 11 Z"></path>
      <path class="cable-flap-pad" d="M 341 -23 L 324 -28 Q 319 -29 319 -24 L 319 -5 Q 319 0 324 1 L 341 4 Z"></path>
      ${t?Q`<ellipse class="cable-socket" cx="349" cy="10.5" rx="4.5" ry="15"></ellipse>`:Q`<ellipse class="cable-socket" cx="348" cy="10.5" rx="4" ry="8"></ellipse>`}`}renderPolestar2Flap(t){const e="M 300 150 Q 325 75 400 72 Q 450 72 490 110 L 790 410 Q 850 470 850 550 Q 848 620 810 680 L 690 820 Q 650 865 600 865 Q 560 865 530 835 L 285 590 Q 240 545 244 460 Q 250 290 300 150 Z",i=this.paintColour(),s=!i&&function(t){return!!Wt(t,4)}(t)?t:void 0,a=se(this.model,this.config.overlay),n=`rotate(${a.port_angle+a.port_tilt} 349 10.5)`,r=`translate(${a.port_x+5} ${a.port_y}) ${n} ${Zt}`;return R`<svg
      class="cable open-flap"
      viewBox="0 0 340 232"
      aria-hidden="true"
      style="bottom: ${a.cable_bottom}; width: ${a.cable_width};"
    >
      <g transform=${r}>
        ${s?Q`<clipPath id="flap-face"><path d=${e}></path></clipPath>
            <g clip-path="url(#flap-face)"><image href=${s} x=${Xt} y=${te} width=${ee} height=${ie} preserveAspectRatio="none"></image></g>`:Q`<path class="cable-flap-face" style=${`fill:${i??"#d6d1c8"}`} d=${e}></path>`}
        <!-- Lit from above, like the car: the paint alone is one even tone. -->
        <linearGradient id="flap-shade" gradientUnits="userSpaceOnUse" x1="0" y1="72" x2="0" y2="865">
          <stop offset="0" stop-color="#fff" stop-opacity="0.15"></stop>
          <stop offset="0.45" stop-color="#fff" stop-opacity="0"></stop>
          <stop offset="0.45" stop-color="#000" stop-opacity="0"></stop>
          <stop offset="1" stop-color="#000" stop-opacity="0.18"></stop>
        </linearGradient>
        <path fill="url(#flap-shade)" d=${e}></path>
        <path class="cable-flap-edge" d=${e}></path>
        <path class="cable-flap" d="M 315 235 Q 345 210 395 220 L 430 250 Q 470 290 510 290 Q 560 270 610 290 L 700 370 Q 750 420 745 500 Q 742 580 700 625 L 620 660 Q 500 690 430 690 L 350 600 Q 315 550 330 480 L 345 455 Q 310 410 315 360 L 325 330 Q 300 300 315 235 Z"></path>
        <path class="cable-flap-pad" d="M 480 400 Q 550 350 620 390 Q 700 440 685 500 L 590 620 Q 530 670 460 630 Q 390 570 395 500 Q 400 460 480 400 Z"></path>
      </g>
    </svg>`}renderPolestar2Plug(t){return t?Q`<g transform=${Zt}>
        <path class="cable-socket" d="M 898 590 Q 912 572 926 582 Q 936 592 928 612 L 806 952 Q 796 970 781 963 Q 768 954 776 936 Z"></path>
        <path class="cable-plug" d="M 222 748 L 350 690 L 420 850 L 250 846 Z"></path>
        <path class="cable-plug" fill-rule="evenodd"
          d="M 335 688 Q 345 668 384 654 L 640 566 Q 670 556 700 552 L 868 540 Q 900 538 906 562 L 914 604 Q 917 622 910 640 L 868 752 Q 861 768 868 778 L 858 806 Q 852 822 838 826 L 802 928 Q 794 950 772 948 L 700 938 Q 672 934 650 914 Q 622 888 580 884 L 440 866 Q 392 858 368 812 Z
             M 462 722 Q 440 730 446 754 Q 454 782 484 786 L 606 804 Q 634 808 642 782 L 664 698 Q 672 662 636 668 Q 612 672 590 680 Z"></path>
        <path class="cable-rib" stroke-width="10" d="M 254 740 L 288 842 M 284 726 L 324 843 M 315 712 L 360 844"></path>
        <path class="cable-rib" stroke-width="10" d="M 752 566 L 716 922"></path>
        <path class="cable-shine" d="M 392 680 L 646 592 Q 674 583 702 580 L 858 570 Q 876 569 882 582" fill="none" stroke-width="16" stroke-linecap="round"></path>
      </g>`:Q`<g transform=${Zt}>
      <path class="cable-socket" d="M 898 610 Q 912 592 924 601 Q 934 611 925 630 L 862 776 Q 850 794 836 786 Q 824 778 833 760 Z"></path>
      <path class="cable-plug" d="M 228 754 L 356 696 L 416 798 L 254 830 Z"></path>
      <path class="cable-plug"
        d="M 345 684 Q 350 670 386 662 L 868 568 Q 896 564 904 584 L 911 622 Q 914 638 907 652 L 862 752 Q 855 768 842 758 Q 795 722 734 732 Q 650 742 590 786 Q 530 830 476 830 Q 434 830 412 804 Z"></path>
      <path class="cable-rib" stroke-width="10" d="M 260 746 L 288 818 M 290 732 L 320 811 M 321 718 L 352 805"></path>
      <path class="cable-shine" d="M 398 686 L 856 597 Q 876 595 884 610" fill="none" stroke-width="16" stroke-linecap="round"></path>
    </g>`}renderAcPlug(){return Q`<path class="cable-plug" d="M 279 9.2 C 286 8.6 293 7.6 300 7 L 300 17 C 293 16.4 286 15.4 279 14.8 Z"></path>
      <path class="cable-rib" d="M 284 8.9 V 15.1 M 287.5 8.5 V 15.5 M 291 8.1 V 15.9 M 294.5 7.7 V 16.3 M 298 7.3 V 16.7"></path>
      <path class="cable-plug"
        d="M 300 6.5 C 308 6 314 2 321 0 C 327 -1.5 332 -0.5 335 1.5 L 337 4 L 337 16.5 C 336 18.5 333 19.5 328 19.5 C 320 19.5 316 18 310 18 C 306 18 303 17.8 300 17.5 Z"></path>
      <path class="cable-plug" d="M 337 5.5 L 346 5.5 Q 349 5.5 349 8.5 L 349 12 Q 349 15 346 15 L 337 15 Z"></path>
      <path class="cable-shine" d="M 303 8 C 311 7 316 3.5 322 1.8 C 327 0.6 331 1 333 2" fill="none" stroke-width="1.1" stroke-linecap="round"></path>`}renderDcPlug(){return Q`<path class="cable-plug" d="M 276 6.5 C 284 6 291 5 298 4.5 L 298 19.5 C 291 19 284 18 276 17.5 Z"></path>
      <path class="cable-rib" d="M 281 6.3 V 17.7 M 285 5.9 V 18.1 M 289 5.5 V 18.5 M 293 5.1 V 18.9"></path>
      <path class="cable-plug" fill-rule="evenodd"
        d="M 297 4 C 298 -8 306 -14 318 -14 L 334 -14 Q 338 -14 338 -10 L 338 30 Q 338 34 334 34 L 324 34 C 318 34 316 28 312 24 C 308 21 302 20 297 20 Z
           M 306 2 C 307 -4 311 -7 317 -7 L 320 -7 Q 322 -7 322 -5 L 322 7 Q 322 9 320 9 L 309 9 Q 305 9 306 2 Z"></path>
      <path class="cable-plug" d="M 338 -2 L 347 -2 Q 350 -2 350 1 L 350 9 Q 350 12 347 12 L 338 12 Z"></path>
      <path class="cable-plug" d="M 338 13 L 347 13 Q 350 13 350 16 L 350 21 Q 350 24 347 24 L 338 24 Z"></path>
      <path class="cable-shine" d="M 300 0 C 303 -7 310 -11.5 320 -11.5 L 333 -11.5" fill="none" stroke-width="1.1" stroke-linecap="round"></path>
      <path class="cable-rib" d="M 326 -12 V 32 M 332 12.5 H 337"></path>`}};ci.styles=[Qe,je,ve,r`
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
      /* The status text at the bottom sizes itself by the card's width (cqw). */
      container-type: inline-size;
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .warning {
      padding: 16px;
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
      color: var(--primary-text-color);
    }

    /* The charging glow: rings spreading from the charge port, under the car picture (see renderChargeGlow). */
    .cable.open-flap,
    .cable.charge-glow {
      z-index: 0;
    }
    .car-image.mirror {
      z-index: 0;
    }
    .cable .pulse-ring {
      transform-box: fill-box;
      transform-origin: center;
      transform: scale(0.1);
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
      /* Where the car meets the ground in the rear picture: back_scale shrinks it about this point. */
      transform-origin: 100% 86%;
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
      aspect-ratio: 340 / 232;
      overflow: visible;
      pointer-events: none;
      z-index: 2;
    }
    /* A shade lighter on a dark card, where a near-black cable would vanish. */
    .cable .cable-body {
      stroke: #2b2b2b;
    }
    .cable .cable-plug {
      fill: #2b2b2b;
    }
    .cable .cable-shine {
      stroke: #6a6a6a;
    }
    .cable .cable-flap {
      fill: #1d1d1d;
    }
    .cable .cable-flap-pad {
      fill: #303030;
    }
    .cable .cable-flap-edge {
      fill: none;
      stroke: rgba(0, 0, 0, 0.35);
      stroke-width: 10;
    }
    .cable .cable-socket {
      fill: #0e0e0e;
    }
    .cable .cable-rib {
      fill: none;
      stroke: #555;
      stroke-width: 0.7;
    }
    .cable .cable-rib[stroke-width] {
      stroke-width: 9;
    }
    .light .cable .cable-rib {
      stroke: #3a3a3a;
    }
    .light .cable .cable-body {
      stroke: #141414;
    }
    .light .cable .cable-plug {
      fill: #141414;
    }
    .light .cable .cable-shine {
      stroke: #4d4d4d;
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
    .ctl[disabled] {
      opacity: 0.4;
      cursor: default;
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
    .ctl[disabled] {
      opacity: 0.4;
      cursor: default;
    }
    .ctl .lock-unknown {
      --mdc-icon-size: 26px;
    }
    /* Starting: the spinner stays until the car says climate runs (or the doors are locked), but a tap still turns
       it around. */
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
    .tiles.one {
      grid-template-columns: 1fr;
    }
    .tile {
      background: var(--volvo-tile-auto, var(--ha-card-background, var(--card-background-color)));
      padding: 14px 14px 16px;
      cursor: pointer;
      color: var(--primary-text-color);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      min-width: 0;
      border: 0;
      font: inherit;
      text-align: left;
    }
    .tile:focus-visible,
    .ctl:focus-visible,
    .maint-text:focus-visible {
      outline: 2px solid var(--volvo-accent-color);
      outline-offset: -3px;
    }
    .tile:focus-visible,
    .maint-banner:focus-visible,
    .ps-namebox:focus-visible {
      outline: 2px solid var(--volvo-accent-color);
      outline-offset: -2px;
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

    .ctl-note {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 2px 0 6px;
      font-size: 13px;
      color: var(--ps-sub, var(--secondary-text-color));
    }
    .ctl-note .timer-sync {
      --mdc-icon-size: 16px;
      flex: none;
    }
    .ctl-note.wait {
      color: var(--volvo-accent-color);
    }
    .ctl-note.bad {
      color: var(--error-color, #db4437);
    }
    .segments {
      display: flex;
      gap: 3px;
      padding: 3px;
      margin-bottom: 8px;
      border-radius: 999px;
      background: rgba(127, 127, 127, 0.18);
    }
    .segments button {
      flex: 1;
      min-width: 0;
      min-height: 34px;
      padding: 0 6px;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    .charge-settings .segments {
      color: var(--primary-text-color);
    }
    .segments button.on {
      background: var(--volvo-accent-color);
      color: var(--ps-on-accent, #fff);
    }
    .segments.pending,
    .heat.pending {
      opacity: 0.6;
      pointer-events: none;
    }
    .times-edit {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      min-height: 28px;
      padding: 0;
      border: 0;
      background: none;
      font-family: inherit;
      cursor: pointer;
    }
    .times-edit ha-icon {
      --mdc-icon-size: 15px;
    }
    .filter-row {
      width: 100%;
      border: 0;
      background: none;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .climate-settings {
      margin-top: 14px;
      padding-top: 12px;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      color: var(--primary-text-color);
    }
    .ps .climate-settings {
      border-top: 0;
      color: inherit;
    }
    .ps .climate-settings .ctl-row {
      color: inherit;
    }
    .stepper {
      display: inline-flex;
      align-items: center;
    }
    .stepper button {
      width: 40px;
      height: 40px;
      padding: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 24px;
      cursor: pointer;
    }
    .stepper button:disabled {
      opacity: 0.3;
      cursor: default;
    }
    .stepper-value {
      min-width: 60px;
      font-size: 17px;
      text-align: center;
      font-variant-numeric: tabular-nums;
    }
    .heats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 8px;
      margin: 4px 0 8px;
    }
    .heat {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      min-height: 48px;
      padding: 6px 10px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 12px;
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 13px;
      text-align: left;
      cursor: pointer;
    }
    .ps .heat {
      border-radius: 0;
      border-color: var(--ps-track);
    }
    .heat ha-icon {
      --mdc-icon-size: 20px;
      flex: none;
    }
    .heat.on ha-icon {
      color: var(--volvo-accent-color);
    }
    .heat-text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }
    .heat-level {
      font-size: 12px;
      color: var(--ps-sub, var(--secondary-text-color));
    }
    .heat-dots {
      display: flex;
      flex-direction: column-reverse;
      gap: 3px;
    }
    .heat-dots i {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: rgba(127, 127, 127, 0.4);
    }
    .heat-dots i.lit {
      background: var(--volvo-accent-color);
    }

    .climate-timers {
      color: var(--primary-text-color);
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .climate-timers.in-panel {
      margin-top: 14px;
      padding-top: 12px;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
    }
    .climate-timers.in-ps {
      margin-top: 16px;
      padding-top: 12px;
      color: inherit;
      text-align: left;
    }
    .timers-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
    }
    .timers-title {
      font-size: 15px;
      font-weight: 500;
    }
    .timers-next {
      font-size: 13px;
      color: var(--secondary-text-color);
      cursor: pointer;
      margin-top: 2px;
    }
    .timers-add {
      border: 0;
      background: none;
      padding: 4px 0 4px 12px;
      font: inherit;
      font-size: 15px;
      color: var(--volvo-accent-color);
      cursor: pointer;
    }
    .timers-add[disabled] {
      color: var(--secondary-text-color);
      opacity: 0.5;
      cursor: default;
    }
    .timer-time {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 28px;
      line-height: 1.15;
      font-variant-numeric: tabular-nums;
    }
    .timer-sync {
      --mdc-icon-size: 20px;
      color: var(--volvo-accent-color);
    }
    .timer-days-text {
      font-size: 14px;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }
    .timer-row.off .timer-time,
    .timer-row.off .timer-days-text {
      opacity: 0.45;
    }
    .timer-open {
      flex: 1;
      min-width: 0;
      border: 0;
      padding: 0;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .timer-pending {
      color: var(--volvo-accent-color);
    }
    .climate-timers.in-ps .ctl-row {
      color: inherit;
    }
    .climate-timers.in-ps .timer-days-text,
    .climate-timers.in-ps .timers-next {
      color: var(--ps-sub, var(--secondary-text-color));
    }

    .timer-dialog-back {
      position: absolute;
      inset: 0;
      z-index: 6;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
    }
    .timer-dialog {
      width: min(100%, 340px);
      max-height: 100%;
      overflow: auto;
      box-sizing: border-box;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      border-radius: 18px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .timer-dialog-title {
      font-size: 17px;
      font-weight: 500;
    }
    .timer-field {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 14px;
    }
    .time-pick {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 20px;
    }
    .time-pick select {
      font: inherit;
      font-size: 20px;
      padding: 4px 6px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      background: transparent;
      color: inherit;
      color-scheme: light dark;
    }
    .timer-days {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 6px;
    }
    .timer-day {
      aspect-ratio: 1;
      min-width: 0;
      border-radius: 50%;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 14px;
      cursor: pointer;
      padding: 0;
    }
    .timer-day.on {
      background: var(--volvo-accent-color);
      border-color: var(--volvo-accent-color);
      color: #fff;
    }
    .timer-error {
      font-size: 13px;
      color: var(--error-color, #db4437);
    }
    .timer-btn {
      min-height: 40px;
      border-radius: 20px;
      border: 0;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .timer-btn.primary {
      background: var(--volvo-accent-color);
      color: #fff;
    }
    .timer-btn.danger {
      color: var(--error-color, #db4437);
    }
    .timer-btn.armed {
      outline: 2px solid #ffb020;
    }
    .timer-btn[disabled] {
      opacity: 0.6;
      cursor: default;
    }

    .outside {
      white-space: nowrap;
    }
    .outside .wx {
      /* A box of its own, so its bottom edge is its baseline: HA's ha-svg-icon is vertical-align: middle inside a
         plain inline ha-icon, which on top of the -0.2em left the icon below the numbers. */
      display: inline-flex;
      --mdc-icon-size: 1.15em;
      margin-right: 4px;
      vertical-align: -0.2em;
    }
    .climate-outside {
      font-size: 14px;
      color: var(--secondary-text-color);
      text-align: center;
      margin-bottom: 8px;
    }

    /* Your own readings and buttons. */
    .custom {
      padding: 8px 16px;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      color: var(--primary-text-color);
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
      font-size: 14px;
    }
    .ps .custom {
      border-top: 0;
      color: var(--ps-text);
    }
    .custom-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 0;
      cursor: pointer;
    }
    .custom-row:focus-visible {
      outline: 2px solid var(--volvo-accent-color);
    }
    .custom-row ha-icon,
    .custom-row ha-state-icon {
      --mdc-icon-size: 20px;
      flex: none;
    }
    .custom-name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .custom-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 8px 0;
    }
    .custom-buttons .chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: inherit;
    }
    .custom-buttons .chip.armed {
      color: #ffb020;
    }
    .custom-buttons .chip[disabled] {
      opacity: 0.45;
      cursor: default;
    }
    .custom-buttons ha-icon,
    .custom-buttons ha-state-icon {
      --mdc-icon-size: 18px;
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
    .address > ha-icon {
      --mdc-icon-size: 26px;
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
      padding-right: 12px;
      border-left: 4px solid var(--volvo-accent-color);
      border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      background: var(--volvo-tile-auto, var(--ha-card-background, var(--card-background-color)));
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .maint-text {
      flex: 1;
      min-width: 0;
      padding: 12px 0 12px 16px;
      border: 0;
      background: none;
      font: inherit;
      text-align: left;
      cursor: pointer;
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
    .chip.warning ha-icon {
      --mdc-icon-size: 16px;
      flex-shrink: 0;
    }
    .chip.warning {
      display: inline-flex;
      align-items: center;
      gap: 6px;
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
    /* Room for the time left at the bottom right. The text shrinks to stay on one line under the cable: "Charging ·
       AC 11.0 kW" is as long as it gets. */
    .status.beside-time {
      max-width: calc(100% - 130px);
      max-width: calc(100% - 30cqw - 16px);
    }
    .status.with-power {
      font-size: clamp(15px, 5.3cqw, 24px);
    }
    .status.with-power .status-open {
      font-size: clamp(13px, 4cqw, 15px);
    }
    /* Two lines in the strip under the cable, so the small one doesn't sit on it. */
    .status.under-cable {
      bottom: 7px;
      font-size: clamp(14px, 5cqw, 20px);
      line-height: 1.1;
    }
    .status.under-cable .status-open {
      font-size: clamp(11px, 3.4cqw, 14px);
      margin-bottom: 0;
    }
    /* On a narrow card, "electric" after the range would run into the charge port. */
    @container (max-width: 330px) {
      .sub-label {
        display: none;
      }
    }
    .status.beside-time + .status-right {
      font-size: clamp(12px, 4cqw, 15px);
    }
    /* The overhead car stands on the right, and an open door swings out to about the middle of the card: keep the
       text to its left, wrapping onto a second line rather than running under the car. */
    .status.beside-car {
      max-width: 44%;
    }
    /* The status and the power, with a dot between them. The dot sits in a gutter in front of the power; the line starts
       a gutter further left and clips it, so when the power wraps onto its own line the dot goes instead of leading it. */
    .status-line {
      display: flex;
      flex-wrap: wrap;
      margin-left: -0.75em;
      clip-path: inset(-20px -20px -20px 0.72em);
    }
    .status-line > span {
      position: relative;
      padding-left: 0.75em;
    }
    .status-line > .power::before {
      content: "·";
      position: absolute;
      left: 0.27em;
    }
    .status.beside-car .status-line > span,
    .status.beside-time .status-line > span {
      white-space: nowrap;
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
    .icon-button[disabled] {
      opacity: 0.6;
      cursor: default;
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
  `],t([gt({attribute:!1})],ci.prototype,"hass",void 0),t([mt()],ci.prototype,"config",void 0),t([mt()],ci.prototype,"actionsOpen",void 0),t([mt()],ci.prototype,"climateOn",void 0),t([mt()],ci.prototype,"moreOpen",void 0),t([mt()],ci.prototype,"chargeSettingsOpen",void 0),t([mt()],ci.prototype,"climatePanelOpen",void 0),t([mt()],ci.prototype,"timerEdit",void 0),t([mt()],ci.prototype,"scheduleEdit",void 0),t([mt()],ci.prototype,"sliderDraft",void 0),t([mt()],ci.prototype,"pendingIds",void 0),t([mt()],ci.prototype,"limitAdvice",void 0),t([mt()],ci.prototype,"armed",void 0),t([mt()],ci.prototype,"warningsOpen",void 0),t([mt()],ci.prototype,"dismissed",void 0),t([mt()],ci.prototype,"feedback",void 0),t([mt()],ci.prototype,"announcement",void 0),t([mt()],ci.prototype,"psPage",void 0),t([mt()],ci.prototype,"psMenu",void 0),t([mt()],ci.prototype,"psWindows",void 0),t([mt()],ci.prototype,"psTab",void 0),t([mt()],ci.prototype,"psAirInfo",void 0),t([mt()],ci.prototype,"psDialog",void 0),t([mt()],ci.prototype,"psLoaded",void 0),t([mt()],ci.prototype,"climateFailedAt",void 0),ci=Ke=t([ht("volvo-car-card")],ci),window.customCards=window.customCards||[],window.customCards.push({type:"volvo-car-card",name:"Volvo Car Card",description:"A card for Volvo and Polestar cars (ICE, PHEV, BEV) in the style of their apps.",preview:!0});export{ci as VolvoCarCard};
