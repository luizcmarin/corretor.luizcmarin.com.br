const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./tela-Cg5sUvuZ.js","./dinheiro-Dqsv8I51.js","./chunk.UPMWBJLC-D9ubzPg5.js","./dados-D4uE4RIf.js","./compartilhar-C8L0mJx3.js","./chunk.5OASDA2F-Cyv95Ueg.js","./formulario-9KNDdmxI.js","./campos-Ja55mrpf.js","./tela-MseDxnjP.js","./dialogo-dvkNtwiS.js","./ficha-h4iwbQjg.js","./tela-CDrt5hH8.js","./tela-CPZXAbFg.js","./tela-BcJf2gjM.js","./tela-MQylMCxr.js","./tela-BLxNsms7.js","./formulario-DGds-qP2.js","./tela-rU1qEd27.js","./tela-90R6TyqZ.js","./tela-C9Gihd0m.js","./tela-Dib8NVRM.js","./tela-je7JgShc.js","./tela-CMk_BlXs.js","./backup-CI92mChF.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){return e}var t=e({name:`corretor`,displayName:`Kobi Corretor`,apiEndpoint:``,themeColor:`#1971c2`,targets:[`pwa`],features:{mapa:!0,temporada:!0,locacao:!0,vendas:!0,imoveis:!0,clientes:!0,visitas:!0,pessoas:!0,financeiro:!0,painel:!0,ajustes:!0,tutorial:!0,sobre:!0}}),n=Symbol.for(`kobi.basePath`),r=globalThis;function i(e){r[n]=e}function a(e=``){if(!r[n]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));i(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(r[n]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var o=Object.create,s=Object.defineProperty,c=Object.getOwnPropertyDescriptor,l=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),u=e=>{throw TypeError(e)},d=(e,t,n)=>t in e?s(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,f=(e,t)=>s(e,`name`,{value:t,configurable:!0}),p=e=>[,,,o(e?.[l(`metadata`)]??null)],ee=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],te=e=>e!==void 0&&typeof e!=`function`?u(`Function expected`):e,ne=(e,t,n,r,i)=>({kind:ee[e],name:t,metadata:r,addInitializer:e=>n._?u(`Already initialized`):i.push(te(e||null))}),m=(e,t)=>d(t,l(`metadata`),e[3]),h=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},g=(e,t,n,r,i,a)=>{var o,l,d,p,h,g=t&7,_=!!(t&8),re=!!(t&16),v=g>3?e.length+1:g?_?1:2:0,ce=ee[g+5],le=g>3&&(e[v-1]=[]),ue=e[v]||(e[v]=[]),de=g&&(!re&&!_&&(i=i.prototype),g<5&&(g>3||!re)&&c(g<4?i:{get[n](){return ae(this,a)},set[n](e){return oe(this,a,e)}},n));g?re&&g<4&&f(a,(g>2?`set `:g>1?`get `:``)+n):f(i,n);for(var fe=r.length-1;fe>=0;fe--)p=ne(g,n,d={},e[3],ue),g&&(p.static=_,p.private=re,h=p.access={has:re?e=>ie(i,e):e=>n in e},g^3&&(h.get=re?e=>(g^1?ae:se)(e,i,g^4?a:de.get):e=>e[n]),g>2&&(h.set=re?(e,t)=>oe(e,i,t,g^4?a:de.set):(e,t)=>e[n]=t)),l=(0,r[fe])(g?g<4?re?a:de[ce]:g>4?void 0:{get:de.get,set:de.set}:i,p),d._=1,g^4||l===void 0?te(l)&&(g>4?le.unshift(l):g?re?a=l:de[ce]=l:i=l):typeof l!=`object`||!l?u(`Object expected`):(te(o=l.get)&&(de.get=o),te(o=l.set)&&(de.set=o),te(o=l.init)&&le.unshift(o));return g||m(e,i),de&&s(i,n,de),re?g^4?a:de:i},_=(e,t,n)=>d(e,typeof t==`symbol`?t:t+``,n),re=(e,t,n)=>t.has(e)||u(`Cannot `+n),ie=(e,t)=>Object(t)===t?e.has(t):u(`Cannot use the "in" operator on this value`),ae=(e,t,n)=>(re(e,t,`read from private field`),n?n.call(e):t.get(e)),v=(e,t,n)=>t.has(e)?u(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),oe=(e,t,n,r)=>(re(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),se=(e,t,n)=>(re(e,t,`access private method`),n);function ce(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function le(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}function ue(e){addEventListener(`hashchange`,()=>e(ce())),e(ce())}var de=new Set;function fe(e,t){de.has(e)||(de.add(e),addEventListener(`hashchange`,()=>{ce().modulo!==e&&t()}))}var pe=globalThis,me=pe.ShadowRoot&&(pe.ShadyCSS===void 0||pe.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,he=Symbol(),ge=new WeakMap,_e=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==he)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(me&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=ge.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&ge.set(t,e))}return e}toString(){return this.cssText}},ve=e=>new _e(typeof e==`string`?e:e+``,void 0,he),y=(e,...t)=>new _e(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,he),ye=(e,t)=>{if(me)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=pe.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},be=me?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return ve(t)})(e):e,{is:xe,defineProperty:Se,getOwnPropertyDescriptor:Ce,getOwnPropertyNames:we,getOwnPropertySymbols:Te,getPrototypeOf:Ee}=Object,De=globalThis,Oe=De.trustedTypes,ke=Oe?Oe.emptyScript:``,Ae=De.reactiveElementPolyfillSupport,je=(e,t)=>e,Me={toAttribute(e,t){switch(t){case Boolean:e=e?ke:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},Ne=(e,t)=>!xe(e,t),Pe={attribute:!0,type:String,converter:Me,reflect:!1,useDefault:!1,hasChanged:Ne};Symbol.metadata??=Symbol(`metadata`),De.litPropertyMetadata??=new WeakMap;var Fe=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Pe){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&Se(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=Ce(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Pe}static _$Ei(){if(this.hasOwnProperty(je(`elementProperties`)))return;let e=Ee(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(je(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(je(`properties`))){let e=this.properties,t=[...we(e),...Te(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(be(e))}else e!==void 0&&t.push(be(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ye(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?Me:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?Me:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??Ne)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};Fe.elementStyles=[],Fe.shadowRootOptions={mode:`open`},Fe[je(`elementProperties`)]=new Map,Fe[je(`finalized`)]=new Map,Ae?.({ReactiveElement:Fe}),(De.reactiveElementVersions??=[]).push(`2.1.2`);var Ie=globalThis,Le=e=>e,Re=Ie.trustedTypes,ze=Re?Re.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,Be=`$lit$`,Ve=`lit$${Math.random().toFixed(9).slice(2)}$`,He=`?`+Ve,Ue=`<${He}>`,We=document,Ge=()=>We.createComment(``),Ke=e=>e===null||typeof e!=`object`&&typeof e!=`function`,qe=Array.isArray,Je=e=>qe(e)||typeof e?.[Symbol.iterator]==`function`,Ye=`[ 	
\f\r]`,Xe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ze=/-->/g,Qe=/>/g,$e=RegExp(`>|${Ye}(?:([^\\s"'>=/]+)(${Ye}*=${Ye}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),et=/'/g,tt=/"/g,nt=/^(?:script|style|textarea|title)$/i,b=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),rt=Symbol.for(`lit-noChange`),x=Symbol.for(`lit-nothing`),it=new WeakMap,at=We.createTreeWalker(We,129);function ot(e,t){if(!qe(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ze===void 0?t:ze.createHTML(t)}var st=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Xe;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===Xe?c[1]===`!--`?o=Ze:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=$e):(nt.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=$e):o=Qe:o===$e?c[0]===`>`?(o=i??Xe,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?$e:c[3]===`"`?tt:et):o===tt||o===et?o=$e:o===Ze||o===Qe?o=Xe:(o=$e,i=void 0);let d=o===$e&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Xe?n+Ue:l>=0?(r.push(s),n.slice(0,l)+Be+n.slice(l)+Ve+d):n+Ve+(l===-2?t:d)}return[ot(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},ct=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=st(t,n);if(this.el=e.createElement(l,r),at.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=at.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(Be)){let t=u[o++],n=i.getAttribute(e).split(Ve),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?pt:r[1]===`?`?mt:r[1]===`@`?ht:ft}),i.removeAttribute(e)}else e.startsWith(Ve)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(nt.test(i.tagName)){let e=i.textContent.split(Ve),t=e.length-1;if(t>0){i.textContent=Re?Re.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Ge()),at.nextNode(),c.push({type:2,index:++a});i.append(e[t],Ge())}}}else if(i.nodeType===8){if(i.data===He)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(Ve,e+1))!==-1;)c.push({type:7,index:a}),e+=Ve.length-1}}a++}}static createElement(e,t){let n=We.createElement(`template`);return n.innerHTML=e,n}};function lt(e,t,n=e,r){if(t===rt)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=Ke(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=lt(e,i._$AS(e,t.values),i,r)),t}var ut=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??We).importNode(t,!0);at.currentNode=r;let i=at.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new dt(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new gt(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=at.nextNode(),a++)}return at.currentNode=We,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},dt=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=lt(this,e,t),Ke(e)?e===x||e==null||e===``?(this._$AH!==x&&this._$AR(),this._$AH=x):e!==this._$AH&&e!==rt&&this._(e):e._$litType$===void 0?e.nodeType===void 0?Je(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==x&&Ke(this._$AH)?this._$AA.nextSibling.data=e:this.T(We.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=ct.createElement(ot(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ut(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=it.get(e.strings);return t===void 0&&it.set(e.strings,t=new ct(e)),t}k(t){qe(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Ge()),this.O(Ge()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=Le(e).nextSibling;Le(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ft=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=x,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=x}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=lt(this,e,t,0),a=!Ke(e)||e!==this._$AH&&e!==rt,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=lt(this,r[n+o],t,o),s===rt&&(s=this._$AH[o]),a||=!Ke(s)||s!==this._$AH[o],s===x?e=x:e!==x&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},pt=class extends ft{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===x?void 0:e}},mt=class extends ft{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==x)}},ht=class extends ft{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=lt(this,e,t,0)??x)===rt)return;let n=this._$AH,r=e===x&&n!==x||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==x&&(n===x||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},gt=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){lt(this,e)}},_t={M:Be,P:Ve,A:He,C:1,L:st,R:ut,D:Je,V:lt,I:dt,H:ft,N:mt,U:ht,B:pt,F:gt};(0,Ie.litHtmlPolyfillSupport)?.(ct,dt),(Ie.litHtmlVersions??=[]).push(`3.3.3`);var vt=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new dt(t.insertBefore(Ge(),e),e,void 0,n??{})}return i._$AI(e),i},yt=globalThis,bt=class extends Fe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=vt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return rt}};bt._$litElement$=!0,bt.finalized=!0,yt.litElementHydrateSupport?.({LitElement:bt}),(0,yt.litElementPolyfillSupport)?.({LitElement:bt}),(yt.litElementVersions??=[]).push(`4.2.2`);var xt;function St(e){xt=e}function Ct(){if(xt===void 0)throw Error("a casca não tem frases: falta o `ligarFrases`");return xt()}var wt=()=>{};function Tt(e){wt=e}function Et(){wt()}function Dt(e){return b`
    <div class="aviso">
      <kk-icon
        class="aviso__icone"
        style="color: color-mix(in oklab, ${e.cor} 70%, var(--kk-color-neutral-1000))"
        name=${e.icone}
      ></kk-icon>
      <h2>${Ct().emBreve.titulo}</h2>
      <p>${Ct().emBreve.texto(e.rotulo)}</p>
      ${Ct().emBreve.ajuda===void 0?x:b`<p class="discreto">${Ct().emBreve.ajuda}</p>`}
      <kk-button variant="primary" @click=${()=>le(`home`)}>
        ${Ct().emBreve.voltar}
      </kk-button>
    </div>
  `}function Ot(){return b`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="map-question"></kk-icon>
      <h2>${Ct().erro.naoEncontrado}</h2>
      <p>${Ct().erro.naoEncontradoTexto}</p>
      <kk-button variant="primary" @click=${()=>le(`home`)}>
        ${Ct().emBreve.voltar}
      </kk-button>
    </div>
  `}function kt(){return b`
    <div class="carregando">
      <kk-spinner></kk-spinner>
      <p>${Ct().app.carregando}</p>
    </div>
  `}function At(e){return b`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="cloud-off"></kk-icon>
      <h2>${Ct().erro.telaNaoVeio}</h2>
      <p>${Ct().erro.telaNaoVeioTexto}</p>
      <pre class="detalhe">${e}</pre>
      <kk-button variant="primary" @click=${()=>location.reload()}>
        ${Ct().erro.telaNaoVeioRecarregar}
      </kk-button>
    </div>
  `}function jt(){return b`<div class="carregando"><kk-spinner></kk-spinner></div>`}function Mt(e,t){return b`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="alert-triangle"></kk-icon>
      <h2>${Ct().erro.cargaFalhou}</h2>
      <p>${Ct().erro.cargaFalhouTexto}</p>
      <pre class="detalhe">${e}</pre>
      <kk-button variant="primary" @click=${t}>
        <kk-icon slot="prefix" name="refresh"></kk-icon>${Ct().erro.cargaTentarDeNovo}
      </kk-button>
    </div>
  `}function Nt(e){return e instanceof Error?e.message:String(e)}function Pt({telas:e,modulo:t,pronto:n}){let r=new Map,i=new Set,a=new Map;function o(t){let n=e[t];n===void 0||r.has(t)||i.has(t)||(i.add(t),n().then(e=>{r.set(t,e),Et()}).catch(e=>{i.delete(t),a.set(t,String(e)),Et()}))}function s(e,t,n){let i=a.get(e);if(i!==void 0)return{cabecalho:{titulo:t,voltarPara:`home`},conteudo:At(i)};let s=r.get(e);return s===void 0?(o(e),{cabecalho:{titulo:t,voltarPara:`home`},conteudo:kt()}):{cabecalho:{titulo:s.titulo?.(n)??t,capaPropria:s.capaPropria?.(n)??!1,voltarPara:s.voltarPara?.(n)??`home`,aoVoltar:()=>s.aoVoltar?.(n)??!1,acoes:s.acoes?.(n)},conteudo:s.conteudo(n)}}function c(r){let i=t(r.modulo);return i===void 0?{cabecalho:{titulo:Ct().erro.naoEncontrado,voltarPara:`home`},conteudo:Ot()}:e[i.id]===void 0||!n(i.id)?{cabecalho:{titulo:i.rotulo,voltarPara:`home`},conteudo:Dt(i)}:s(i.id,i.rotulo,r)}return{doModulo:c,avulsa:s}}function Ft(e,t){let n=!0;ue(r=>{e(r),scrollTo({top:0}),n||document.querySelector(`#conteudo`)?.focus({preventScroll:!0}),n=!1,t?.(r)})}async function It(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{vt(n(a,i,o),i)};return o(),i.ask(t)}function Lt(e,t){return It(t.titulo,!1,n=>b`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}async function Rt(e,t){if(!await Lt(e,t))return!1;try{await t.operacao()}catch(e){return console.error(`${t.titulo}: a opera\xE7\xE3o falhou.`,e),t.avisar(t.falha,`danger`),!1}return t.feito!==void 0&&t.avisar(t.feito,`success`),!0}var zt=6;function Bt(e){return e instanceof Error&&e.name===`SenhaErrada`}function Vt(e){let t=e.querySelector(`kk-input[name="senha"]`);Promise.resolve(t?.updateComplete).then(()=>t?.focus())}function Ht({frases:e,cofre:t,passos:n,logo:r,cor:i,chave:a,rotaDaAcessibilidade:o,notificar:s,apagarTudo:c}){function l(){try{localStorage.setItem(a,`1`)}catch{}}function u(t,n){return b`
      <div
        class="bv__passos"
        role="progressbar"
        aria-valuemin="1"
        aria-valuemax=${n}
        aria-valuenow=${t+1}
        aria-valuetext=${e().boasVindas.passo(t+1,n)}
      >
        ${Array.from({length:n},(e,n)=>b`<span class="bv__ponto" ?data-atual=${n===t}></span>`)}
      </div>
    `}function d(t,n){let r=e().boasVindas.passos[t.id]??{titulo:``,texto:``};return b`
      <div class="bv" style="--cor: ${t.cor}">
        <span class="bv__icone"><kk-icon name=${t.icone}></kk-icon></span>
        <h2 class="bv__titulo">${r.titulo}</h2>
        <p class="bv__texto">${r.texto}</p>
        ${t.id===`acessibilidade`&&n!==void 0?b`
              <kk-button
                class="bv__acao"
                variant="primary"
                outline
                @click=${()=>{n(),le(o)}}
              >
                <kk-icon slot="prefix" name="accessible"></kk-icon>${e().boasVindas.abrirAcessibilidade}
              </kk-button>
            `:x}
      </div>
    `}function f(){let t=0;return It(e().boasVindas.passos[n[0]?.id??``]?.titulo??``,void 0,(i,a,o)=>{let s=n[t]??n[0],c=t===n.length-1;return b`
          <img class="bv__logo" src=${r} alt=${e().app.nome} width="72" height="72" />
          ${s===void 0?x:d(s,()=>i(void 0))}
          ${u(t,n.length)}
          ${t===0?x:b`
                <kk-button slot="footer" @click=${()=>{--t,o()}}>
                  <kk-icon slot="prefix" name="arrow-left"></kk-icon>${e().boasVindas.voltar}
                </kk-button>
              `}
          <kk-button
            slot="footer"
            variant="primary"
            @click=${()=>{c?i(void 0):(t+=1,o())}}
          >
            ${c?e().acoes.fechar:e().boasVindas.proximo}
            <kk-icon slot="suffix" name=${c?`check`:`arrow-right`}></kk-icon>
          </kk-button>
        `},{semCabecalho:!0,classe:`bv__dialogo`})}function p(a){return new Promise(o=>{let s=0,c=``,f=``,p=!1,ee=``,te=!1,ne=n.length+1,m=async()=>{if(!te){if(ee=c.length<zt?e().senha.curta(zt):c===f?p?``:e().senha.precisaCiente:e().senha.naoConfere,ee!==``){g();return}te=!0,g();try{let e=await t.criarSenha(c);l(),o(e)}catch(t){console.error(`Boas-vindas: a senha não foi criada.`,t),ee=e().senha.naoCriada,te=!1,g()}}},h=()=>b`
        <form
          class="bv bv--senha"
          style="--cor: ${i}"
          @submit=${e=>{e.preventDefault(),m()}}
        >
          <span class="bv__icone"><kk-icon name="lock"></kk-icon></span>
          <h2 class="bv__titulo">${e().senha.criarTitulo}</h2>
          <p class="bv__texto">${e().senha.criarTexto}</p>

          <kk-input
            id="senha-nova"
            name="senha"
            type="password"
            password-toggle
            autocomplete="new-password"
            label=${e().senha.senha}
            help-text=${e().senha.regra(zt)}
            .value=${c}
            @kk-input=${e=>{c=e.target.value}}
          ></kk-input>
          <kk-password-strength for="senha-nova" min-length=${zt}></kk-password-strength>
          <kk-input
            name="confirmar"
            type="password"
            password-toggle
            autocomplete="new-password"
            label=${e().senha.confirmar}
            .value=${f}
            @kk-input=${e=>{f=e.target.value}}
          ></kk-input>

          <kk-checkbox
            name="ciente"
            ?checked=${p}
            @kk-change=${e=>{p=e.target.checked}}
          >
            ${e().senha.ciente}
          </kk-checkbox>

          ${ee===``?x:b`<p class="erro" role="alert">${ee}</p>`}

          <kk-button name="criar" variant="primary" ?loading=${te} @click=${()=>{m()}}>
            <kk-icon slot="prefix" name="lock"></kk-icon>${e().senha.criar}
          </kk-button>
        </form>
      `,g=()=>{let t=s>=n.length,i=n[s];vt(b`
            <main class="primeira" id="conteudo" tabindex="-1">
              <img class="bv__logo" src=${r} alt=${e().app.nome} width="72" height="72" />
              ${t||i===void 0?h():d(i)}
              ${u(s,ne)}
              ${t?x:b`
                    <div class="primeira__acoes">
                      ${s===0?x:b`
                            <kk-button
                              name="voltar"
                              @click=${()=>{--s,g()}}
                            >
                              <kk-icon slot="prefix" name="arrow-left"></kk-icon>${e().boasVindas.voltar}
                            </kk-button>
                          `}
                      <kk-button
                        name="proximo"
                        variant="primary"
                        @click=${()=>{s+=1,g(),s>=n.length&&Vt(a)}}
                      >
                        ${e().boasVindas.proximo}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
                      </kk-button>
                    </div>
                  `}
            </main>
          `,a)};a.removeAttribute(`aria-busy`),g()})}function ee(n){return new Promise(i=>{let a=``,o=``,s=!1,l=async()=>{if(!s){if(a===``){o=e().senha.vazia,d();return}s=!0,o=``,d();try{i(await t.abrirComSenha(a))}catch(t){Bt(t)||console.error(`Bloqueio: a chave não abriu.`,t),o=Bt(t)?e().senha.errada:e().senha.naoAbriu,s=!1,a=``,d(),Vt(n)}}},u=async()=>{await Lt(e().acoes,{titulo:e().senha.esqueciTitulo,texto:e().senha.esqueciTexto,rotuloConfirmar:e().senha.esqueciApagar,variante:`danger`})&&await c()},d=()=>{vt(b`
            <main class="bloqueio" id="conteudo" tabindex="-1">
              <img class="bv__logo" src=${r} alt="" width="72" height="72" />
              <h1 class="bloqueio__nome">${e().app.nome}</h1>
              <form
                class="bloqueio__form"
                @submit=${e=>{e.preventDefault(),l()}}
              >
                <kk-input
                  name="senha"
                  type="password"
                  password-toggle
                  autocomplete="current-password"
                  label=${e().senha.senha}
                  .value=${a}
                  @kk-input=${e=>{a=e.target.value}}
                  @keydown=${e=>{e.key===`Enter`&&(e.preventDefault(),l())}}
                ></kk-input>
                ${o===``?x:b`<p class="erro" role="alert">${o}</p>`}
                <kk-button
                  name="entrar"
                  variant="primary"
                  ?loading=${s}
                  @click=${()=>{l()}}
                >
                  <kk-icon slot="prefix" name="lock-open"></kk-icon>${e().senha.entrar}
                </kk-button>
              </form>
              <kk-button class="bloqueio__esqueci" variant="text" size="small" @click=${()=>{u()}}>
                ${e().senha.esqueci}
              </kk-button>
            </main>
          `,n)};n.removeAttribute(`aria-busy`),d(),Vt(n)})}function te(){let n=``,r=!1;return It(e().senha.trocar,void 0,(i,a,o)=>{let c=e(),l=e=>a.querySelector(`kk-input[name="${e}"]`)?.value??``,u=async()=>{if(r)return;let e=l(`nova`);if(n=e.length<zt?c.senha.curta(zt):e===l(`confirmar`)?``:c.senha.naoConfere,n!==``)o();else{r=!0,o();try{await t.trocarSenha(l(`atual`),e),s(c.senha.trocada),i(void 0)}catch(e){Bt(e)||console.error(`Sobre: a senha não foi trocada.`,e),n=Bt(e)?c.senha.errada:c.senha.naoTrocada,r=!1,o()}}};return b`
          <div class="formulario">
            <kk-input
              name="atual"
              type="password"
              password-toggle
              autocomplete="current-password"
              label=${c.senha.atual}
            ></kk-input>
            <kk-input
              id="senha-trocada"
              name="nova"
              type="password"
              password-toggle
              autocomplete="new-password"
              label=${c.senha.nova}
              help-text=${c.senha.regra(zt)}
            ></kk-input>
            <kk-password-strength for="senha-trocada" min-length=${zt}></kk-password-strength>
            <kk-input
              name="confirmar"
              type="password"
              password-toggle
              autocomplete="new-password"
              label=${c.senha.confirmar}
            ></kk-input>
            ${n===``?x:b`<p class="erro" role="alert">${n}</p>`}
          </div>
          <kk-button slot="footer" @click=${()=>i(void 0)}>${c.acoes.cancelar}</kk-button>
          <kk-button slot="footer" variant="primary" ?loading=${r} @click=${()=>{u()}}>
            <kk-icon slot="prefix" name="lock"></kk-icon>${c.senha.trocar}
          </kk-button>
        `},{formulario:!0})}return{primeiraAbertura:p,desbloquear:ee,reverBoasVindas:f,trocarASenha:te}}function Ut(){let e=null;document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?e=Date.now():(e!==null&&Date.now()-e>=3e5&&location.reload(),e=null)})}var Wt=null,Gt=new Set;function Kt(){for(let e of[...Gt])e()}function qt(e){e.preventDefault(),Wt=e,Kt()}typeof window<`u`&&(window.addEventListener(`beforeinstallprompt`,qt),window.addEventListener(`appinstalled`,()=>{Wt=null,Kt()}));function Jt(){return typeof navigator>`u`||!(/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)?!1:!(navigator.standalone===!0||matchMedia(`(display-mode: standalone)`).matches)}function Yt(){return Wt!==null}async function Xt(){let e=Wt;if(e===null)return!1;Wt=null,Kt();let{outcome:t}=await e.prompt();return t===`accepted`}function Zt(e){return Gt.add(e),()=>Gt.delete(e)}var Qt=globalThis,$t=Qt.ShadowRoot&&(Qt.ShadyCSS===void 0||Qt.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,en=Symbol(),tn=new WeakMap,nn=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==en)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if($t&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=tn.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&tn.set(t,e))}return e}toString(){return this.cssText}},rn=e=>new nn(typeof e==`string`?e:e+``,void 0,en),an=(e,t)=>{if($t)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=Qt.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},on=$t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return rn(t)})(e):e,{is:sn,defineProperty:cn,getOwnPropertyDescriptor:ln,getOwnPropertyNames:un,getOwnPropertySymbols:dn,getPrototypeOf:fn}=Object,pn=globalThis,mn=pn.trustedTypes,hn=mn?mn.emptyScript:``,gn=pn.reactiveElementPolyfillSupport,_n=(e,t)=>e,vn={toAttribute(e,t){switch(t){case Boolean:e=e?hn:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},yn=(e,t)=>!sn(e,t),bn={attribute:!0,type:String,converter:vn,reflect:!1,useDefault:!1,hasChanged:yn};Symbol.metadata??=Symbol(`metadata`),pn.litPropertyMetadata??=new WeakMap;var xn=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=bn){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&cn(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ln(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??bn}static _$Ei(){if(this.hasOwnProperty(_n(`elementProperties`)))return;let e=fn(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(_n(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_n(`properties`))){let e=this.properties,t=[...un(e),...dn(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(on(e))}else e!==void 0&&t.push(on(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return an(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?vn:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?vn:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??yn)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};xn.elementStyles=[],xn.shadowRootOptions={mode:`open`},xn[_n(`elementProperties`)]=new Map,xn[_n(`finalized`)]=new Map,gn?.({ReactiveElement:xn}),(pn.reactiveElementVersions??=[]).push(`2.1.2`);var Sn=globalThis,Cn=e=>e,wn=Sn.trustedTypes,Tn=wn?wn.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,En=`$lit$`,Dn=`lit$${Math.random().toFixed(9).slice(2)}$`,On=`?`+Dn,kn=`<${On}>`,An=document,jn=()=>An.createComment(``),Mn=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Nn=Array.isArray,Pn=e=>Nn(e)||typeof e?.[Symbol.iterator]==`function`,Fn=`[ 	
\f\r]`,In=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ln=/-->/g,Rn=/>/g,zn=RegExp(`>|${Fn}(?:([^\\s"'>=/]+)(${Fn}*=${Fn}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),Bn=/'/g,Vn=/"/g,Hn=/^(?:script|style|textarea|title)$/i,Un=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),Wn=Symbol.for(`lit-noChange`),Gn=Symbol.for(`lit-nothing`),Kn=new WeakMap,qn=An.createTreeWalker(An,129);function Jn(e,t){if(!Nn(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return Tn===void 0?t:Tn.createHTML(t)}var Yn=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=In;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===In?c[1]===`!--`?o=Ln:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=zn):(Hn.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=zn):o=Rn:o===zn?c[0]===`>`?(o=i??In,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?zn:c[3]===`"`?Vn:Bn):o===Vn||o===Bn?o=zn:o===Ln||o===Rn?o=In:(o=zn,i=void 0);let d=o===zn&&e[t+1].startsWith(`/>`)?` `:``;a+=o===In?n+kn:l>=0?(r.push(s),n.slice(0,l)+En+n.slice(l)+Dn+d):n+Dn+(l===-2?t:d)}return[Jn(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Xn=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Yn(t,n);if(this.el=e.createElement(l,r),qn.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=qn.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(En)){let t=u[o++],n=i.getAttribute(e).split(Dn),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?tr:r[1]===`?`?nr:r[1]===`@`?rr:er}),i.removeAttribute(e)}else e.startsWith(Dn)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Hn.test(i.tagName)){let e=i.textContent.split(Dn),t=e.length-1;if(t>0){i.textContent=wn?wn.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],jn()),qn.nextNode(),c.push({type:2,index:++a});i.append(e[t],jn())}}}else if(i.nodeType===8){if(i.data===On)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(Dn,e+1))!==-1;)c.push({type:7,index:a}),e+=Dn.length-1}}a++}}static createElement(e,t){let n=An.createElement(`template`);return n.innerHTML=e,n}};function Zn(e,t,n=e,r){if(t===Wn)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=Mn(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=Zn(e,i._$AS(e,t.values),i,r)),t}var Qn=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??An).importNode(t,!0);qn.currentNode=r;let i=qn.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new $n(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new ir(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=qn.nextNode(),a++)}return qn.currentNode=An,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},$n=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=Gn,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Zn(this,e,t),Mn(e)?e===Gn||e==null||e===``?(this._$AH!==Gn&&this._$AR(),this._$AH=Gn):e!==this._$AH&&e!==Wn&&this._(e):e._$litType$===void 0?e.nodeType===void 0?Pn(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==Gn&&Mn(this._$AH)?this._$AA.nextSibling.data=e:this.T(An.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Xn.createElement(Jn(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Qn(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Kn.get(e.strings);return t===void 0&&Kn.set(e.strings,t=new Xn(e)),t}k(t){Nn(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(jn()),this.O(jn()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=Cn(e).nextSibling;Cn(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},er=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=Gn,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Gn}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=Zn(this,e,t,0),a=!Mn(e)||e!==this._$AH&&e!==Wn,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=Zn(this,r[n+o],t,o),s===Wn&&(s=this._$AH[o]),a||=!Mn(s)||s!==this._$AH[o],s===Gn?e=Gn:e!==Gn&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===Gn?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},tr=class extends er{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===Gn?void 0:e}},nr=class extends er{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==Gn)}},rr=class extends er{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=Zn(this,e,t,0)??Gn)===Wn)return;let n=this._$AH,r=e===Gn&&n!==Gn||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==Gn&&(n===Gn||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ir=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Zn(this,e)}};(0,Sn.litHtmlPolyfillSupport)?.(Xn,$n),(Sn.litHtmlVersions??=[]).push(`3.3.3`);var ar=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new $n(t.insertBefore(jn(),e),e,void 0,n??{})}return i._$AI(e),i},or=globalThis,sr=class extends xn{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ar(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Wn}};sr._$litElement$=!0,sr.finalized=!0,or.litElementHydrateSupport?.({LitElement:sr}),(0,or.litElementPolyfillSupport)?.({LitElement:sr}),(or.litElementVersions??=[]).push(`4.2.2`);var cr=[`pt-BR`,`en`,`es-ES`];function lr(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function ur(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=cr.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=lr(e);return cr.find(e=>e.split(`-`)[0]===r)??`en`}var dr=new Set([`ar`,`arc`,`ckb`,`dv`,`fa`,`he`,`iw`,`ji`,`ks`,`ku`,`mzn`,`nqo`,`ps`,`sd`,`syr`,`ug`,`ur`,`yi`]),fr=new Set([`Adlm`,`Arab`,`Hebr`,`Mand`,`Nkoo`,`Rohg`,`Samr`,`Syrc`,`Thaa`]);function pr(e){let{lingua:t,escrita:n}=lr(e);return n===``?dr.has(t)?`rtl`:`ltr`:fr.has(n)?`rtl`:`ltr`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};function mr(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}var hr=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,gr={pt:e=>e.i===0||e.i===1?`one`:hr(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:hr(e)?`many`:`other`};function _r(e,t,n){let r=gr[lr(e).lingua]??gr[lr(ur(e)).lingua];return r===void 0?`other`:r(mr(t,n))}var vr=`pt-BR`;function yr(e){vr=e}function S(e,t){return e===0?t.zero??t.other:t[_r(vr,e)]??t.other}var br={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>S(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${S(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${S(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}},xr=864e5;function Sr(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Cr(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${Sr(t)}T${n}:${r}`}function wr(e=new Date){return Sr(e).slice(0,7)}function Tr(e){return e.slice(0,7)}function Er(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return Sr(new Date(n,r-1,i+t))}function Dr(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return kr(wr(new Date(n,r-1+t,1)),i)}function Or(e,t){return new Date(e,t,0).getDate()}function kr(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),Or(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function Ar(e,t){return Tr(Dr(`${e}-01`,t))}function jr(e,t){if(e===``||t===``)return 0;let[n=0,r=1,i=1]=e.split(`-`).map(Number),[a=0,o=1,s=1]=t.split(`-`).map(Number),c=new Date(a,o-1,s).getTime()-new Date(n,r-1,i).getTime();return Math.round(c/xr)}function Mr(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function Nr(e,t){return Er(e,-((Mr(e)-t+7)%7))}function Pr(e,t){let n=Nr(e,t);return Array.from({length:7},(e,t)=>Er(n,t))}function Fr(e){let[t=0,n=1]=e.split(`-`).map(Number);return Array.from({length:Or(t,n)},(t,n)=>Er(`${e}-01`,n))}var Ir=1;function Lr(e,t){let n=Sr(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=Pr(n,Ir);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=wr(t);return{de:`${e}-01`,ate:kr(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var Rr={decimal:`,`,milhar:`.`};function zr(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var Br=[`B`,`KB`,`MB`,`GB`,`TB`];function Vr(e,t=Rr){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),Br.length-1),r=n===0?0:1;return`${zr(e/1024**n,r,r,t)} ${Br[n]}`}var Hr=`\xA0`;function Ur(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function Wr(e,t){return`${e}${Hr}${t}`}var Gr=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,Kr=(e,t)=>`${e}:${t}`,qr=e=>e%12||12,Jr=(e,t)=>(n,r)=>`${qr(n)}:${r}${Hr}${n<12?e:t}`,Yr=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,Xr={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Gr,entreDataEHora:`, `,hora12:Jr(`AM`,`PM`),hora24:Gr,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Yr(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:Ur},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:Jr(`AM`,`PM`),entreDataEHora:`, `,hora12:Jr(`AM`,`PM`),hora24:Gr,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${Yr(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${Hr}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:Wr},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Kr,entreDataEHora:`, `,hora12:Jr(`a.${Hr}m.`,`p.${Hr}m.`),hora24:Kr,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Yr(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function Zr(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function Qr(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var $r=e=>e===void 0||e===0||Number.isNaN(e),ei=e=>(Mr(e)+6)%7,ti=class{c;constructor(e){this.c=e}decimal(e,t,n){return zr(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return zr(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return Vr(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=zr(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(ei(e)+1)}inicialDe(e){return this.inicial(ei(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=Qr(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return $r(e)?``:this.dataDeISO(Sr(e))}diaMes(e){if(e===void 0||e===``)return``;let t=Qr(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if($r(e))return``;let t=Cr(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=Zr(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=Zr(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=Zr(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return $r(e)?``:this.comMes(Sr(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=Zr(e),[a,o,s]=Zr(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(Sr(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=Lr(`semana`,t);return this.faixa(e,n)}let[n,r]=Zr(Sr(t));return e===`mes`?this.mesEAno(n,r):String(n)}},ni=new Map;function ri(e){let t=ur(e),n=ni.get(t);return n===void 0&&(n=new ti(Xr[t]),ni.set(t,n)),n}var ii=ri(`pt-BR`);function ai(e){ii=ri(e)}function oi(e,t,n){return ii.decimal(e,t,n)}function si(e,t=1){return ii.porcento(e,t)}function ci(e){return ii.dinheiroDeCentavos(e)}function li(e){return ii.campoDeCentavos(e)}function ui(e){return ii.dataDeISO(e)}function di(e){return ii.dataHora(e)}function fi(e){return ii.prazo(e)}function pi(e){return e.map(e=>ii.dataDeISO(e)).join(`, `)}function mi(e){return ii.diaDaSemana(e)}function hi(e,t){return ii.mesEAno(e,t)}var gi=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,_i=(()=>{let e=new Map;return gi.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,gi.split(`|`).indexOf(`|`)),e})(),C={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},vi=2097152,yi={es:{ñ:[`n`,1]}},bi={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},xi={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},Si=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,Ci=`ءأؤإئا`,wi=`αβγδεζηθικλμνξοπρστυφχψω`,Ti=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),Ei=`ぁぃぅぇぉっゃゅょゎゕゖ`,Di=`あいうえおつやゆよわかけ`,Oi=e=>e!==e.toLowerCase();function ki(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var Ai=e=>/\p{M}/u.test(e);function ji(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=yi[t]??{},s=(e,t)=>e*vi+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!Oi(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(C.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(C.Digito,65536+ki(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(ki(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(C.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(C.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(C.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(C.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(C.Ideograma,65536+r));continue}let f=Si.indexOf(i);if(f>=0){c(s(C.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=Ci.indexOf(t);t===`آ`?(c(s(C.Arabe,1575),0),c(s(C.Arabe,1575),Ci.indexOf(`ا`))):e>=0?c(s(C.Arabe,1575),e):c(s(C.Arabe,r));continue}let p=_i.get(t);if(p!==void 0){c(s(C.Pontuacao,p));continue}let ee=[...i.normalize(`NFKD`)],te=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,ne=ee.filter(Ai).map(e=>e.codePointAt(0)??0),m=ee.filter(e=>!Ai(e)),h=ne.reduce((e,t)=>e*1024+(t&1023),0);if(m.length===0)for(let e of ne)l(e);else m.forEach((t,n)=>{let r=n===0?h:0,i=a+te,l=Mi(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function Mi(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(C.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(C.Digito,65536+ki(i))];let a=n[e];if(a!==void 0)return[t(C.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=bi[e];if(o!==void 0)return[t(C.Latina,(o.charCodeAt(0)-97)*4)+3];let s=xi[e];if(s!==void 0)return[...s].map(e=>t(C.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(C.Latina,4096+i)];let c=wi.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(C.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(C.Grega,4096+i)];let l=Si.indexOf(e);if(l>=0)return[t(C.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(C.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(C.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(C.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=Ti.get(i);if(a===void 0)return[t(C.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=Ei.indexOf(n);return i>=0&&(n=Di[i]??n),[t(C.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(C.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(C.Simbolo,i)]:[t(C.Outra,i)]}var Ni=new Map;function Pi(e,t){let n=`${t.lingua}\u0000${+!!t.numerico}\u0000${e}`,r=Ni.get(n);return r===void 0&&(Ni.size>2e4&&Ni.clear(),r=ji(e,t),Ni.set(n,r)),r}function Fi(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function Ii(e,t){return e<t?-1:+(e>t)}function Li(e,t,n,r={}){let{lingua:i}=lr(ur(e)),a={lingua:i,numerico:r.numerico===!0},o=Pi(t,a),s=Pi(n,a);return Fi(o.primario,s.primario)||Fi(o.secundario,s.secundario)||Fi(o.terciario,s.terciario)||Ii(t,n)}var Ri=`pt-BR`;function zi(e){Ri=e}function Bi(e,t,n={}){return Li(Ri,e,t,n)}function Vi(e){yr(e),ai(e),zi(e)}var Hi=`modulepreload`,Ui=function(e,t){return new URL(e,t).href},Wi={},Gi={},Ki=function(e){return e.pathname.endsWith(`.css`)},qi=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Ji=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Ui(t,n);let r=s(t),i=Ki(r);return qi(Wi,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Gi[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Hi,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Gi[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Gi[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Yi=`pt-BR`;function Xi(e,...t){let n={...e};for(let e of t)for(let[t,r]of Object.entries(e)){let e=n[t];n[t]=typeof e==`object`&&e&&!Array.isArray(e)?{...e,...r}:r}return n}function Zi(e,t){return Xi(e,t)}function Qi(e,t){Vi(e),document.documentElement.dir=pr(e),document.documentElement.lang=e;try{localStorage.setItem(t,e)}catch{}}var $i=/[̀-ͯ]/g;function ea(e){return e.normalize(`NFD`).replace($i,``)}function ta(e){return ea(e).toLowerCase().trim()}function na(e,...t){let n=ta(e);return n===``||t.some(e=>ta(e??``).includes(n))}function ra(e){return e.charAt(0).toUpperCase()+e.slice(1)}var ia=`A temporada, a locação anual e as vendas do corretor autônomo, com o mapa de ocupação, a carteira e o repasse ao proprietário, num aplicativo que mora no seu aparelho — sem nuvem, e funciona sem internet depois da primeira abertura.`,aa={app:{nome:`Kobi Corretor`},home:{saudacao:`Kobi Corretor`,sub:ia},modulos:{mapa:`Mapa de ocupação`,temporada:`Temporada`,locacao:`Locação anual`,vendas:`Vendas`,imoveis:`Imóveis`,clientes:`Clientes e match`,visitas:`Visitas`,pessoas:`Pessoas`,financeiro:`Financeiro`,painel:`Painel`,ajustes:`Ajustes`},secoes:{negocios:`Negócios`,carteira:`Carteira`,escritorio:`Escritório`,aplicativo:`Aplicativo`},acoes:{tema:`Alternar tema claro/escuro`},boasVindas:{abrirAcessibilidade:`Abrir a Acessibilidade`,passos:{bemVindo:{titulo:`Bem-vindo ao Kobi Corretor`,texto:ia},mapa:{titulo:`O telefone tocou`,texto:`“Tem casa livre do 10 ao 17? Até quanto?” O mapa de ocupação responde em uma linha, com o preço da estação e o mínimo de noites, e escreve a proposta para o WhatsApp.`},negocios:{titulo:`Temporada, locação e venda`,texto:`A reserva congela as diárias, o check-out lança o repasse ao proprietário, o contrato anual gera as mensalidades sem repetir o mês, e a venda divide a comissão com o parceiro.`},privado:{titulo:`Os dados ficam aqui`,texto:`Clientes e proprietários são dados de outras pessoas, e por isso ficam só neste aparelho: cifrados, sem nuvem e sem rastreador. Guarde um backup de vez em quando, em lugar seguro.`},acessibilidade:{titulo:`Feito para todos`,texto:`Texto maior, contraste reforçado, menos movimento e botões maiores: tudo em Ajustes › Acessibilidade, e vale na hora.`}},rever:`Rever as boas-vindas`},instalacao:{textoIos:`No iPhone e no iPad, abra o Kobi Corretor no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar o que você guardou depois de sete dias sem uso.`},tutorial:{intro:`Como usar cada tela do Kobi Corretor, passo a passo. Na primeira vez, leia os três tópicos de "Para começar"; depois, volte aqui sempre que tiver dúvida num módulo.`,paraComecar:`Para começar`,modulos:`Os módulos`},licenca:{titulo:`Ativação da licença`,explicacao:`A licença é um texto que você recebe ao comprar o Kobi Corretor. Ela é conferida aqui mesmo, sem internet, e viaja no backup. Sem ela, o app abre em modo leitura: tudo se lê e o backup sai, mas nada novo se grava.`,campo:`Cole aqui a sua licença`,ativar:`Ativar`,trocar:`Trocar a licença`,ativada:`Licença ativada. Bom trabalho!`,vazia:`Cole o texto da licença.`,naoVale:`Esta licença não vale: confira se o texto veio inteiro, sem cortar nem sobrar nada.`,vencida:e=>`Esta licença venceu em ${e}. Peça a renovação.`,naoGravada:`Não foi possível gravar a licença.`,situacao:`Situação`,ativa:`Em vigor`,ausente:`Sem licença`,expirada:`Vencida`,invalida:`Não confere`,titular:`Titular`,tipo:`Tipo`,validade:`Vale até`,semPrazo:`Sem prazo`,tipos:{regular:`Regular`,vitalicia:`Vitalícia`,teste:`Avaliação`,cortesia:`Cortesia`},venceEm:e=>e<=0?`A licença vence hoje. Peça a renovação.`:S(e,{one:`A licença vence amanhã. Peça a renovação.`,other:`A licença vence em ${e} dias. Peça a renovação.`}),pedir:`Pedir a licença`,pedirAssunto:`Licença do Kobi Corretor`,leituraTitulo:`Modo leitura`,leituraAusente:`Sem licença, o app só lê. Ative a sua para gravar.`,leituraExpirada:`A licença venceu: o app só lê até a renovação.`,leituraInvalida:`A licença deste aparelho não confere: o app só lê.`,leituraAtivar:`Ativar`,recusada:`Modo leitura: nada foi gravado. Ative a licença em Sobre › Licença.`},senha:{criarTitulo:`Crie a sua senha`,criarTexto:`A senha tranca o banco deste aparelho: sem ela, os dados não abrem — nem para nós. Ela é pedida a cada abertura e quando o app fica mais de cinco minutos fora.`,senha:`Senha`,confirmar:`Repita a senha`,regra:e=>`Pelo menos ${e} caracteres. Uma frase curta é mais fácil de lembrar.`,ciente:`Entendi que, se eu esquecer a senha, os dados deste aparelho não podem ser recuperados — só um backup os traz de volta.`,criar:`Criar a senha e começar`,curta:e=>`A senha precisa de pelo menos ${e} caracteres.`,naoConfere:`As duas senhas não são iguais.`,precisaCiente:`Marque que você entendeu o que acontece se a senha for esquecida.`,naoCriada:`Não foi possível criar a senha. Tente de novo.`,entrar:`Entrar`,vazia:`Digite a senha.`,errada:`Senha errada.`,naoAbriu:`Não foi possível abrir o banco com esta senha.`,esqueci:`Esqueci a senha`,esqueciTitulo:`Esqueceu a senha?`,esqueciTexto:`Não há como recuperá-la: ela é a única chave dos dados deste aparelho. O caminho é apagar tudo e começar de novo — e, se você tiver um backup, restaurá-lo depois em Sobre.`,esqueciApagar:`Apagar tudo e recomeçar`,trocar:`Trocar a senha`,atual:`Senha atual`,nova:`Nova senha`,trocada:`Senha trocada.`,naoTrocada:`Não foi possível trocar a senha.`},ajustes:{abas:`Partes dos ajustes`,abaVoce:`Você`,abaPadroes:`Padrões`,abaAcessibilidade:`Acessibilidade`,salvando:`Salvando…`,salvoAs:e=>`Salvo em ${e}.`,salvoComAviso:(e,t)=>S(t,{one:`Salvo em ${e}, menos o campo marcado: corrija-o e ele é salvo também.`,other:`Salvo em ${e}, menos os ${t} campos marcados: corrija-os e eles são salvos também.`}),voceIntro:`O seu nome, o CRECI, o telefone e o PIX saem no voucher, no recibo e na mensagem pronta que o app escreve para o cliente.`,nome:`Seu nome`,creci:`CRECI`,creciAjuda:`Com a UF, como no cartão: 12345-F/SC.`,telefone:`Telefone`,pix:`Chave PIX`,pixAjuda:`Vai no recibo e na cobrança do sinal. CPF, e-mail, telefone ou a chave aleatória.`,prefixo:`Prefixo do código do imóvel`,prefixoAjuda:e=>`Vai na frente do número do imóvel (${e}12). Vazio volta para ${e}.`,padroesIntro:`São sugestões, não regras: o formulário de cada negócio já vem com elas, e você muda na hora de fechar quando o combinado for outro.`,secaoComissoes:`Comissões`,comissaoVenda:`Comissão de venda (%)`,comissaoVendaAjuda:`Sobre o valor da venda.`,divisaoParceiro:`Divisão com o parceiro (%)`,divisaoParceiroAjuda:`Quanto da SUA comissão fica com o parceiro; nunca sobre o valor do imóvel.`,comissaoTemporada:`Comissão da temporada (%)`,comissaoTemporadaAjuda:`Sobre a hospedagem; o resto é repasse ao proprietário.`,taxaAdmin:`Taxa de administração (%)`,taxaAdminAjuda:`Sobre o aluguel da locação anual.`,secaoTemporada:`Temporada`,sinal:`Sinal da reserva (%)`,sinalAjuda:`O que o hóspede paga para garantir as datas.`,taxaLimpeza:`Taxa de limpeza`,taxaLimpezaAjuda:`Fica com você, e não entra no repasse.`,minimoNoites:`Mínimo de noites`,minimoNoitesAjuda:`Quando a temporada do imóvel não diz outro.`,diasRepasse:`Prazo do repasse (dias)`,diasRepasseAjuda:`Quantos dias depois do check-out o proprietário recebe.`,secaoCaptacao:`Captação`,prazoAutorizacao:`Prazo da autorização (dias)`,prazoAutorizacaoAjuda:`O vencimento que a ficha do imóvel sugere, a contar da captação, e o que o Renovar soma a partir de hoje.`},avisos:{dinheiro:`Este valor não parece dinheiro. Escreva assim: 1.250,00`,decimal:`Este número não parece certo. Use só algarismos, e a vírgula para a casa decimal.`,percentual:`O percentual vai de 0 a 100.`,uf:`A UF tem duas letras: SC, RJ, BA.`,cep:`O CEP tem oito algarismos: 88010-000.`,telefone:`Este telefone parece incompleto. Confira o DDD e os algarismos.`,email:`Este e-mail parece incompleto. Confira o @ e o domínio.`,link:`Algum endereço não parece um link. Cada linha começa com https://`,generico:`Confira este campo.`},papeis:{cliente:`Cliente`,proprietario:`Proprietário`,hospede:`Hóspede`,inquilino:`Inquilino`,parceiro:`Parceiro`},tiposDeParceiro:{corretor:`Corretor`,imobiliaria:`Imobiliária`},pessoas:{nova:`Nova pessoa`,editar:`Editar pessoa`,nome:`Nome`,semNome:`Escreva o nome.`,telefone:`Telefone`,email:`E-mail`,documento:`CPF ou CNPJ`,documentoAjuda:`Só para o recibo e o contrato.`,pix:`Chave PIX`,pixAjuda:`Para o repasse ao proprietário e a parte do parceiro.`,papeis:`Papéis`,papeisAjuda:`Uma pessoa, vários papéis: o dono da casa que também procura um apartamento é uma ficha só.`,parceiroTipo:`Tipo de parceiro`,creci:`CRECI`,divisao:`Fica com ele (%)`,divisaoAjuda:`Percentual sobre a COMISSÃO, nunca sobre o valor do imóvel.`,observacoes:`Observações`,semPapel:`Sem papel`,fica:e=>`fica com ${oi(e,0,2)}% da comissão`,salva:`Pessoa salva.`,naoSalva:`Não foi possível salvar a pessoa.`,excluirTitulo:`Excluir pessoa`,excluirTexto:e=>`Excluir ${e}? Não há como desfazer.`,excluida:`Pessoa excluída.`,naoExcluida:`Não foi possível excluir a pessoa.`,emUso:(e,t)=>S(t,{one:`${e} aparece num imóvel, negócio ou lançamento, e por isso não sai: o histórico aponta para a ficha. Tire só o papel que não vale mais.`,other:`${e} aparece em ${t} imóveis, negócios ou lançamentos, e por isso não sai: o histórico aponta para a ficha. Tire só o papel que não vale mais.`}),buscar:`Buscar por nome, telefone ou documento`,filtroPapel:`Papel`,filtroTodos:`Todos`,contagem:e=>S(e,{zero:`Ninguém`,one:`1 pessoa`,other:`${e} pessoas`}),nenhumaAchada:`Ninguém com esse filtro.`,vazio:`Ninguém cadastrado ainda`,vazioTexto:`Clientes, proprietários, hóspedes, inquilinos e parceiros moram aqui, cada um com os papéis que tem.`},tiposDeImovel:{apartamento:`Apartamento`,casa:`Casa`,sobrado:`Sobrado`,kitnet:`Kitnet`,cobertura:`Cobertura`,terreno:`Terreno`,sala:`Sala comercial`,galpao:`Galpão`,pousada:`Pousada`,chacara:`Chácara`},finalidades:{venda:`Venda`,locacao:`Locação anual`,temporada:`Temporada`},comodidades:{wifi:`Wi-Fi`,ar:`Ar-condicionado`,piscina:`Piscina`,churrasqueira:`Churrasqueira`,garagem:`Garagem`,elevador:`Elevador`,mobiliado:`Mobiliado`,aceita_pet:`Aceita pet`,vista_mar:`Vista para o mar`,frente_mar:`Frente ao mar`,portaria:`Portaria 24h`,maquina_lavar:`Máquina de lavar`,tv_cabo:`TV a cabo`,aquecimento:`Aquecimento`},situacoes:{disponivel:`Disponível`,reservado:`Reservado`,ocupado:`Ocupado`,alugado:`Alugado`,vendido:`Vendido`,inativo:`Fora do mercado`},autorizacoes:{exclusiva:`Exclusiva`,aberta:`Aberta`,sem:`Sem autorização`},chaves:{comigo:`Comigo`,proprietario:`Com o proprietário`,portaria:`Na portaria`,imobiliaria:`Com a imobiliária`,inquilino:`Com o inquilino`},imoveis:{novo:`Novo imóvel`,editar:`Editar imóvel`,titulo:`Título`,tituloPlaceholder:`Casa frente ao mar, 3 quartos`,semTitulo:`Dê um título ao imóvel.`,semFinalidade:`Marque ao menos uma finalidade: sem ela, o imóvel não entra em lugar nenhum.`,tipo:`Tipo`,proprietario:`Proprietário`,proprietarioNenhum:`Nenhum por enquanto`,semProprietarios:`Cadastre o dono em Pessoas, com o papel Proprietário.`,finalidades:`Finalidades`,endereco:`Endereço`,bairro:`Bairro`,cidade:`Cidade`,uf:`UF`,cep:`CEP`,secaoImovel:`O imóvel`,secaoMedidas:`Tamanho`,quartos:`Quartos`,suites:`Suítes`,banheiros:`Banheiros`,vagas:`Vagas`,hospedes:`Hóspedes`,area:`Área (m²)`,distanciaMar:`Distância do mar (m)`,comodidades:`Comodidades`,secaoPrecos:`Preços`,precoVenda:`Preço de venda`,aluguelMensal:`Aluguel mensal`,diariaPadrao:`Diária padrão`,diariaPadraoAjuda:`A noite fora das temporadas da tabela de diárias.`,condominio:`Condomínio (mensal)`,iptu:`IPTU (anual)`,iptuAjuda:`O valor do ano: a mensalidade do aluguel cobra 1/12.`,encargos:`Encargos`,secaoCaptacao:`Captação`,captacaoDica:`O que você tem não é o imóvel: é o direito de vendê-lo. Autorização vencida é casa que você acha que tem e não tem mais — a carteira avisa 30 dias antes.`,autorizacao:`Autorização`,captadoEm:`Captado em`,autorizacaoAte:`Autorização até`,autorizacaoAteAjuda:e=>S(e,{one:`Pelo padrão, 1 dia depois da captação.`,other:`Pelo padrão, ${e} dias depois da captação.`}),autorizacaoAteData:(e,t)=>`${e}, até ${t}`,chaves:`Chave`,captador:`Quem captou`,captadoPorMim:`Eu mesmo`,semParceiros:`O parceiro que capta é uma pessoa com o papel Parceiro.`,secaoAnuncio:`Anúncio`,descricao:`Descrição`,fotos:`Fotos`,fotosAjuda:`Um link por linha (do Google Fotos, do Drive, do seu site). O app guarda o endereço, nunca a foto: o backup fica leve.`,fotoN:(e,t)=>`Foto ${e} de ${t}`,inativo:`Fora do mercado`,inativoAjuda:`O dono tirou de circulação: some do mapa e do match, e o histórico fica.`,salvo:`Imóvel salvo.`,naoSalvo:`Não foi possível salvar o imóvel.`,excluirTitulo:`Excluir imóvel`,excluirTexto:e=>`Excluir ${e}, com a tabela de diárias e as visitas dele? Não há como desfazer.`,excluido:`Imóvel excluído.`,comNegocio:`Este imóvel tem reserva, contrato ou venda, e por isso não sai: o histórico do dinheiro aponta para ele. Marque Fora do mercado.`,renovar:`Renovar autorização`,renovarTexto:(e,t)=>S(t,{one:`Renovar a autorização de ${e} por mais 1 dia, a contar de hoje?`,other:`Renovar a autorização de ${e} por mais ${t} dias, a contar de hoje?`}),renovada:`Autorização renovada.`,vencida:`Autorização vencida`,vencendo:`Vence em breve`,aRenovar:e=>S(e,{one:`1 autorização vencida ou vencendo nos próximos 30 dias.`,other:`${e} autorizações vencidas ou vencendo nos próximos 30 dias.`}),vazio:`Nenhum imóvel na carteira`,vazioTexto:`O imóvel é o centro de tudo: dele saem a venda, a locação e a temporada.`,buscar:`Buscar imóvel`,buscarPlaceholder:`Código, título, bairro ou cidade`,situacao:`Situação`,todasSituacoes:`Todas`,contagem:(e,t)=>e===t?S(t,{one:`1 imóvel`,other:`${t} imóveis`}):S(t,{one:`${e} de 1 imóvel`,other:`${e} de ${t} imóveis`}),semResultado:`Nenhum imóvel com esse filtro.`,naoAchado:`Este imóvel não está na carteira.`,voltarACarteira:`Voltar à carteira`,quartosN:e=>S(e,{one:`1 quarto`,other:`${e} quartos`}),suitesN:e=>S(e,{one:`1 suíte`,other:`${e} suítes`}),banheirosN:e=>S(e,{one:`1 banheiro`,other:`${e} banheiros`}),vagasN:e=>S(e,{one:`1 vaga`,other:`${e} vagas`}),hospedesN:e=>S(e,{one:`1 hóspede`,other:`até ${e} hóspedes`}),areaDe:e=>`${oi(e,0,2)} m²`,marA:e=>`${oi(e,0,0)} m do mar`,precoVendaDe:e=>`venda ${e}`,aluguelDe:e=>`aluguel ${e}/mês`,diariaDe:e=>`diária ${e}`,condominioDe:e=>`condomínio ${e}/mês`,iptuDe:e=>`IPTU ${e}/ano`},acessibilidade:{intro:`O Kobi Corretor é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade): o Kobi Corretor foi escrito para ser lido em voz alta, e os avisos são anunciados.`,fonteTexto:`O Kobi Corretor usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela, e é a mesma letra dos PDFs que o app monta. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele faz`,recMapa:`Mapa de ocupação`,recMapaTexto:`Uma linha por imóvel, uma coluna por noite, e a consulta respondida em uma linha`,recTemporada:`Temporada`,recTemporadaTexto:`A diária pelo calendário, o sinal, o check-in e o check-out, o voucher e o repasse`,recLocacao:`Locação anual`,recLocacaoTexto:`A taxa de administração, a garantia, as mensalidades e o reajuste`,recVendas:`Vendas`,recVendasTexto:`Da proposta à escritura, com a comissão dividida com o parceiro`,recCarteira:`Carteira`,recCarteiraTexto:`Os imóveis com a autorização e o prazo, os clientes, o match e as visitas`,privacidadeTitulo:`Os dados não saem do aparelho`,privacidadeTexto:`Clientes e proprietários são dados de outras pessoas, e por isso ficam só aqui: cifrados, sem nuvem, e enviados só quando você manda.`,acessibilidadeTexto:`O Kobi Corretor segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`},backup:{explicacao:`O backup é um arquivo com tudo o que está neste aparelho: os imóveis, as pessoas, as reservas, os contratos, as vendas, as visitas, o financeiro e os ajustes. Guarde o arquivo fora do aparelho e longe de quem não deve ver os dados — ele não é cifrado. Desinstalar o app ou limpar o navegador apaga tudo, e este arquivo é o único caminho de volta.`,restaurarExplicacao:`Escolha um arquivo de backup do Kobi Corretor.`,restaurar:`Restaurar tudo`,restaurarTudoExplicacao:`SUBSTITUI tudo o que está neste aparelho pelo que vier do arquivo, e não há como desfazer — faça um backup do estado atual antes.`,invalido:`Este arquivo não é um backup do Kobi Corretor.`,stores:{}},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{banco:`Não foi possível abrir o banco local.`,naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhum módulo do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`O banco deste aparelho não respondeu. Tentar de novo costuma resolver.`,fonteDoPdf:`O PDF precisa baixar a letra uma vez, com internet. Conecte-se e tente de novo.`},armazenamento:{memoriaInstanciaDupla:`O Kobi Corretor já está aberto em outra janela, e só uma por vez pode usar o armazenamento definitivo. Feche a outra janela e recarregue esta — o que você escrever aqui até lá não será guardado.`,memoriaNavegadorAntigo:`A versão do Safari deste aparelho ainda não tem o armazenamento definitivo. O que você escrever fica num armazenamento de reserva, que funciona, mas é mais frágil.`,apagarTudoTexto:`Isto remove o banco e as preferências guardados neste aparelho, e não há como desfazer. Desinstalar o app não faz esta limpeza — o navegador guarda os dados mesmo sem o atalho.`},atualizacao:{titulo:`Kobi Corretor atualizado`,texto:`Uma versão nova do Kobi Corretor foi baixada.`},mapa:{explicacao:`Uma linha por imóvel de temporada, uma coluna por noite. Toque numa noite livre para abrir a reserva já com a data.`,semTemporada:`Nenhum imóvel de temporada na carteira`,semTemporadaTexto:`Marque a finalidade Temporada na ficha de um imóvel, e ele aparece aqui com as noites do mês.`,irAosImoveis:`Ir aos Imóveis`,mesAnterior:`Mês anterior`,mesSeguinte:`Mês seguinte`,hoje:`Hoje`,imovel:`Imóvel`,livreEm:(e,t)=>`${e}, ${t}: livre. Abrir uma reserva`,ocupadaPor:(e,t,n,r)=>`${e}, ${t}: ${n} (${r}). Abrir a reserva`,contratoEm:(e,t)=>`${e}, ${t}: alugado por contrato anual`,legendaLivre:`Livre`,legendaPre:`Pré-reserva`,legendaConfirmada:`Confirmada`,legendaHospedada:`Hospedada`,legendaContrato:`Contrato anual`,ocupacaoDoMes:(e,t,n)=>`${si(e,0)} de ocupação no mês: `+S(n,{one:`${t} de 1 noite vendida`,other:`${t} de ${n} noites vendidas`})},consulta:{titulo:`Tem casa livre?`,de:`Entrada`,ate:`Saída`,hospedes:`Hóspedes`,quartos:`Quartos`,diariaMax:`Diária até`,limpar:`Limpar`,dica:`Escolha a entrada e a saída: a resposta sai em uma linha por casa, as livres primeiro.`,semResultado:`Nenhuma casa de temporada atende a esse pedido.`,livres:e=>S(e,{zero:`Nenhuma casa livre`,one:`1 casa livre`,other:`${e} casas livres`}),linhaLivre:(e,t,n,r)=>`${e} livre de ${t} a ${n} (`+S(r,{one:`1 noite`,other:`${r} noites`})+`)`,diariaUnica:e=>`${e} a diária`,diariaFaixa:(e,t)=>`diárias de ${e} a ${t}`,minimoNoites:e=>S(e,{one:`mínimo 1 noite`,other:`mínimo ${e} noites`}),total:e=>`${e} a hospedagem`,ocupada:`Ocupada`,ocupadaPorReserva:(e,t)=>`Reservada de ${e} a ${t}`,ocupadaPorContrato:e=>`Alugada por contrato até ${e}`,semPreco:`Sem diária para alguma das noites: cadastre a temporada ou a diária padrão`,abaixoDoMinimo:e=>S(e,{one:`A temporada pede no mínimo 1 noite`,other:`A temporada pede no mínimo ${e} noites`}),enviarProposta:`Enviar a proposta`,reservar:`Reservar`,propostaAbertura:(e,t)=>`Olá! Sobre o ${e} (${t}):`,propostaPeriodo:(e,t,n)=>`• Livre de ${e} a ${t}, `+S(n,{one:`1 noite`,other:`${n} noites`}),propostaDiaria:e=>`• ${ra(e)}`,propostaTotal:e=>`• Hospedagem: ${e}`,propostaLimpeza:e=>`• Taxa de limpeza: ${e}`,propostaFecho:`Posso reservar para você?`,copiada:`Proposta copiada. Cole na conversa com o cliente.`,semCaminho:`Este aparelho não deixou copiar nem compartilhar a proposta.`},tarifas:{titulo:`Tabela de diárias`,explicacao:`Cada temporada tem o período, a diária e o mínimo de noites. Quando duas se sobrepõem, vale a mais curta: o Réveillon dentro da alta. Mudar a tabela não muda reserva já feita.`,vazio:e=>e===``?`Sem temporada nem diária padrão: a consulta não tem preço para este imóvel.`:`Sem temporada: toda noite vale a diária padrão, ${e}.`,nova:`Nova temporada`,editar:`Editar temporada`,nome:`Nome`,nomePlaceholder:`Alta, Réveillon, Carnaval`,inicio:`Primeira noite`,fim:`Última noite`,diaria:`Diária`,minimoNoites:`Mínimo de noites`,linha:(e,t,n,r)=>`${e} a ${t} · ${n} · `+S(r,{one:`mínimo 1 noite`,other:`mínimo ${r} noites`}),semNome:`Dê um nome à temporada.`,semPeriodo:`A última noite não pode vir antes da primeira.`,semDiaria:`Escreva a diária da temporada.`,salva:`Temporada salva.`,naoSalva:`A temporada não foi gravada.`,excluirTitulo:`Excluir a temporada?`,excluirTexto:e=>`A temporada ${e} sai da tabela. As reservas já feitas guardam as diárias delas.`,excluida:`Temporada excluída.`},statusReserva:{pre:`Pré-reserva`,confirmada:`Confirmada`,hospedada:`Hospedada`,concluida:`Concluída`,cancelada:`Cancelada`},reservas:{nova:`Nova reserva`,vazio:`Nenhuma reserva ainda`,vazioTexto:`A reserva nasce aqui ou de um toque numa noite livre do Mapa de ocupação, com a conta na tela antes de gravar.`,abrirMapa:`Abrir o mapa`,aChegar:`A chegar`,hospedadas:`Hospedadas agora`,encerradas:`Concluídas e canceladas`,semMovimento:`Nenhuma entrada nem saída nos próximos sete dias.`,movimentos:`Próximos sete dias`,entra:(e,t)=>`Entra ${e} · ${t}`,sai:(e,t)=>`Sai ${e} · ${t}`,naoAchada:`Esta reserva não existe mais.`,voltarATemporada:`Voltar à Temporada`,imovel:`Imóvel`,escolhaImovel:`Escolha o imóvel`,semImoveis:`Nenhum imóvel de temporada na carteira.`,hospede:`Hóspede`,escolhaHospede:`Escolha o hóspede`,hospedeNovo:`Hóspede novo`,hospedeNome:`Nome do hóspede`,hospedeTelefone:`Telefone do hóspede`,checkin:`Entrada`,checkout:`Saída`,hospedes:`Hóspedes`,taxaLimpeza:`Taxa de limpeza`,desconto:`Desconto`,caucao:`Caução`,caucaoAjuda:`Devolvida na saída; não entra na conta.`,sinalPct:`Sinal (%)`,comissaoPct:`Comissão (%)`,comissaoAjuda:`Sobre a hospedagem, não sobre a limpeza.`,origem:`Origem`,origemPlaceholder:`Indicação, anúncio, cliente antigo`,observacoes:`Observações`,secaoEstadia:`A estadia`,secaoDinheiro:`O dinheiro`,simuleDica:`Escolha o imóvel, a entrada e a saída: a conta aparece aqui antes de gravar.`,datasInvalidas:`A saída precisa vir depois da entrada.`,noites:e=>S(e,{one:`1 noite`,other:`${e} noites`}),hospedagem:`Hospedagem`,total:`Total do hóspede`,sinal:`Sinal`,saldo:`Saldo`,comissao:`Sua comissão`,repasse:`Repasse ao proprietário`,margem:`Fica com você`,noitePor:(e,t)=>t===``?e:`${e} (${t})`,minimoExigido:e=>S(e,{one:`A temporada dessas datas pede no mínimo 1 noite.`,other:`A temporada dessas datas pede no mínimo ${e} noites.`}),semPreco:`Alguma noite está sem diária: cadastre a temporada ou a diária padrão do imóvel.`,ocupada:`O imóvel não está livre nessas datas.`,ocupadaPorReserva:(e,t,n)=>`O imóvel já está reservado para ${e}, de ${t} a ${n}.`,ocupadaPorContrato:e=>`O imóvel está alugado por contrato anual até ${e}.`,semHospede:`Escolha o hóspede ou escreva o nome do novo.`,salva:`Reserva aberta como pré-reserva.`,naoSalva:`A reserva não foi gravada.`,alterada:`Reserva salva.`,estadia:`Estadia`,estadiaDe:(e,t,n)=>`${e} a ${t} · `+S(n,{one:`1 noite`,other:`${n} noites`}),contato:`Contato`,origemDe:`Origem`,diarias:`As noites`,diario:`O diário`,lancamentos:`O dinheiro`,lancado:e=>`a receber, vence ${e}`,pago:e=>`recebido em ${e}`,aPagar:e=>`a pagar, vence ${e}`,pagoAo:e=>`pago em ${e}`,naoLancado:`não lançado`,semProprietario:`O imóvel está sem proprietário na ficha: o check-out acontece, mas o repasse não é lançado.`,confirmar:`Confirmar`,confirmarTexto:`O sinal foi acertado? A pré-reserva vira reserva confirmada.`,confirmada:`Reserva confirmada.`,checkinBotao:`Check-in`,checkinTitulo:`Registrar o check-in?`,checkinTexto:e=>`${e} entrou na casa hoje.`,checkinFeito:`Check-in registrado.`,checkoutBotao:`Check-out`,checkoutTitulo:`Registrar o check-out?`,checkoutTexto:(e,t)=>t===``?`${e} saiu da casa hoje.`:`${e} saiu da casa hoje, e o repasse de ${t} ao proprietário entra a pagar.`,checkoutFeito:`Check-out registrado.`,cobrarSinal:`Lançar o sinal`,cobrarSaldo:`Lançar o saldo`,cobrarTexto:(e,t)=>`O ${e} de ${t} entra a receber, no nome do hóspede.`,lancamentoFeito:e=>`${e} lançado a receber.`,jaLancado:`Essa parte já foi lançada.`,nadaACobrar:`Não há valor a lançar.`,receber:`Recebido`,receberTexto:e=>`Dar baixa hoje em: ${e}?`,recebido:`Baixa dada.`,remarcar:`Remarcar`,remarcarDica:`As noites novas valem as diárias delas, e o imóvel precisa estar livre. Só antes do check-in e do saldo lançado.`,remarcada:`Reserva remarcada, com as diárias das novas datas.`,naoRemarcada:`A reserva não foi remarcada.`,saldoJaLancado:`O saldo já foi lançado: não dá mais para remarcar.`,cancelar:`Cancelar a reserva`,cancelarTexto:`O imóvel volta ao mapa. O que já foi lançado continua no Financeiro.`,cancelarMotivo:`Motivo (opcional)`,cancelada:`Reserva cancelada.`,excluirTitulo:`Excluir a reserva?`,excluirTexto:`A reserva some com os lançamentos em aberto dela. Para guardar o histórico, prefira cancelar.`,excluida:`Reserva excluída.`,comBaixa:`Algum lançamento desta reserva já foi baixado: cancele em vez de excluir.`,editar:`Editar a reserva`,editarDica:`As datas mudam pelo Remarcar; o preço das noites ficou congelado ao reservar.`,whatsapp:`WhatsApp`},voucher:{botao:`Voucher`,titulo:`VOUCHER DE HOSPEDAGEM`,imovel:`Imóvel`,endereco:`Endereço`,situacao:`Situação`,noite:`Noite`,qtd:`Qtd.`,preco:`Diária`,subtotal:`Valor`,caucao:e=>`Caução de ${e}, devolvida na saída.`,corretor:(e,t)=>t===``?e:`${e} · CRECI ${t}`,rodape:e=>`Documento emitido pelo Kobi Corretor para ${e}.`,arquivo:e=>`voucher-${e}.pdf`,semNome:`O voucher sai com o seu nome: preencha-o em Ajustes › Você.`,irAosAjustes:`Ir aos Ajustes`,pronto:`Voucher pronto.`,falhou:`O voucher não foi gerado.`},statusLocacao:{ativa:`Ativo`,encerrada:`Encerrado`},garantias:{caucao:`Caução`,fiador:`Fiador`,seguro:`Seguro-fiança`,nenhuma:`Sem garantia`},indices:{IGPM:`IGP-M`,IPCA:`IPCA`,INCC:`INCC`,OUTRO:`Outro índice`},locacoes:{novo:`Novo contrato`,vazio:`Nenhum contrato ainda`,vazioTexto:`O contrato anual gera o aluguel de cada mês sem repetir o mês, com o condomínio e o IPTU quando o contrato os cobra, e o repasse ao proprietário.`,naoAchado:`Este contrato não existe mais.`,voltarALocacao:`Voltar à Locação anual`,resumo:`Em vigor`,resumoDe:(e,t,n)=>S(e,{one:`1 contrato em vigor · aluguéis de ${t} por mês, ${n} de taxa para você`,other:`${e} contratos em vigor · aluguéis de ${t} por mês, ${n} de taxa para você`}),ativos:`Contratos ativos`,encerrados:`Encerrados`,vigencia:(e,t)=>`${e} a ${t}`,pendentes:e=>S(e,{one:`1 aluguel por lançar`,other:`${e} aluguéis por lançar`}),reajusteDevido:`reajuste devido`,vencendo:`vence em breve`,imovel:`Imóvel`,semImoveis:`Nenhum imóvel de locação ativo na carteira.`,inquilino:`Inquilino`,inquilinoNovo:`Inquilino novo`,inquilinoNome:`Nome do inquilino`,inquilinoTelefone:`Telefone do inquilino`,semInquilino:`Escolha o inquilino ou escreva o nome do novo.`,inicio:`Início`,fim:`Fim`,aluguel:`Aluguel`,aluguelAjuda:`Vazio, vale o aluguel da ficha do imóvel.`,diaVencimento:`Dia do vencimento`,taxaAdmin:`Taxa de administração (%)`,taxaAdminAjuda:`Sobre o aluguel, não sobre os encargos.`,condominio:`Cobrar o condomínio junto`,iptu:`Cobrar o IPTU junto (1/12 por mês)`,garantia:`Garantia`,caucao:`Caução`,indice:`Índice do reajuste`,reajusteMeses:`Reajuste a cada (meses)`,observacoes:`Observações`,secaoContrato:`O contrato`,secaoDinheiro:`O dinheiro`,secaoGarantia:`Garantia e reajuste`,editar:`Editar o contrato`,editarDica:`O imóvel, o inquilino, a vigência e o aluguel ficam como no contrato: o aluguel muda pelo reajuste, e a vigência, por um contrato novo.`,datasInvalidas:`O fim precisa vir depois do início.`,salvo:`Contrato aberto.`,alterado:`Contrato salvo.`,naoSalvo:`O contrato não foi gravado.`,ocupadoPorContrato:`O imóvel já tem contrato nesse período.`,ocupadoPorReserva:`O imóvel tem reserva de temporada nesse período.`,contaDoMes:`A conta do mês`,mensalidade:`Mensalidade`,taxa:`Sua taxa`,repasse:`Repasse ao proprietário`,comEncargos:e=>`com ${e}`,secaoPartes:`As partes`,vigenciaRotulo:`Vigência`,contato:`Contato`,proximoReajuste:`Próximo reajuste`,indiceRotulo:`Índice`,garantiaRotulo:`Garantia`,encerradoEm:`Encerrado em`,mensalidades:`Os aluguéis`,semMensalidades:`Nenhum aluguel lançado ainda.`,mensalidadeDe:(e,t)=>`${e} · aluguel de ${t}`,lancadoVence:e=>`a receber, vence ${e}`,recebidoEm:e=>`recebido em ${e}`,semLancamento:`sem lançamento`,gerar:`Lançar os aluguéis`,gerarTitulo:`Lançar os aluguéis pendentes?`,gerarTexto:e=>S(e,{one:`Um mês ficou sem lançamento. Ele entra a receber do inquilino, com o repasse ao proprietário a pagar.`,other:`${e} meses ficaram sem lançamento. Cada um entra a receber do inquilino, com o repasse ao proprietário a pagar.`}),gerados:e=>S(e,{one:`Um aluguel lançado.`,other:`${e} aluguéis lançados.`}),nadaAGerar:`Todos os meses até hoje já estão lançados.`,receber:`Recebido`,receberTexto:e=>`Dar baixa hoje em: ${e}?`,recebido:`Baixa dada.`,semDono:`O imóvel está sem proprietário na ficha: o aluguel é lançado, mas o repasse não.`,reajustes:`Os reajustes`,reajustar:`Reajustar`,reajusteTitulo:`Aplicar o reajuste`,reajusteTexto:e=>`Digite o ${e} que você leu. O aluguel novo vale das próximas mensalidades; as já lançadas ficam como estão.`,reajustePct:`Índice do período (%)`,reajusteConta:(e,t)=>`${e} passa a ${t}.`,reajustado:`Reajuste aplicado.`,reajusteInvalido:`Digite um percentual válido.`,reajusteLinha:(e,t,n,r,i)=>`${e} · ${t} ${n} · de ${r} para ${i}`,semReajustes:`Nenhum reajuste aplicado ainda.`,encerrar:`Encerrar o contrato`,encerrarTexto:`O imóvel volta ao mercado. O que já foi lançado continua no Financeiro.`,encerrarMotivo:`Motivo (opcional)`,encerrado:`Contrato encerrado.`,excluirTitulo:`Excluir o contrato?`,excluirTexto:`O contrato some com os lançamentos em aberto dele. Para guardar o histórico, prefira encerrar.`,excluido:`Contrato excluído.`,comBaixa:`Algum lançamento deste contrato já foi baixado: encerre em vez de excluir.`,diario:`O diário`},statusVenda:{proposta:`Proposta`,aceita:`Aceita`,escriturada:`Escriturada`,perdida:`Perdida`},pagadores:{proprietario:`O proprietário (o vendedor)`,comprador:`O comprador`},vendas:{nova:`Nova proposta`,vazio:`Nenhuma proposta ainda`,vazioTexto:`A proposta guarda o valor e a comissão combinados. Ao escriturar, a comissão entra a receber e a parte do parceiro, a pagar.`,naoAchada:`Esta proposta não existe mais.`,voltarAVendas:`Voltar às Vendas`,naMesa:`Na mesa`,escrituradas:`Escrituradas`,perdidas:`Perdidas`,resumo:(e,t,n)=>S(e,{zero:`Nada na mesa agora.`,one:`1 proposta na mesa · ${t} · ${n} para você se fechar`,other:`${e} propostas na mesa · ${t} · ${n} para você se fechar`}),noAno:e=>`Escrituradas neste ano: ${e} para você.`,imovel:`Imóvel`,semImoveis:`Nenhum imóvel à venda ativo na carteira.`,comprador:`Comprador`,compradorNovo:`Comprador novo`,compradorNome:`Nome do comprador`,compradorTelefone:`Telefone do comprador`,semComprador:`Escolha o comprador ou escreva o nome do novo.`,parceiro:`Parceiro`,semParceiro:`Sem parceiro`,divisao:`Fica com o parceiro (%)`,divisaoAjuda:`Percentual sobre a comissão, nunca sobre o valor do imóvel.`,valor:`Valor da proposta`,valorAjuda:`Vazio, vale o preço da ficha do imóvel.`,comissaoPct:`Comissão (%)`,comissaoDe:`Quem paga a comissão`,sinal:`Sinal`,sinalAjuda:`O que o comprador deixou na proposta; fica registrado, e não vira lançamento.`,observacoes:`Observações`,secaoProposta:`A proposta`,secaoComissao:`A comissão`,simuleDica:`Escolha o imóvel: o valor e a comissão aparecem aqui antes de gravar.`,comissao:`Comissão total`,parteDoParceiro:`Parte do parceiro`,minha:`Fica com você`,salva:`Proposta registrada.`,naoSalva:`A proposta não foi gravada.`,valorInvalido:`Digite o valor da proposta, ou deixe o do imóvel.`,contato:`Contato`,quemPaga:`Quem paga`,motivo:`Motivo da perda`,escrituradaEm:`Escriturada em`,secaoDinheiro:`O dinheiro`,lancado:e=>`a receber, vence ${e}`,aPagar:e=>`a pagar, vence ${e}`,pago:e=>`recebido em ${e}`,pagoAo:e=>`pago em ${e}`,naoLancado:`só entra ao escriturar`,receber:`Recebido`,receberTexto:e=>`Dar baixa hoje em: ${e}?`,recebido:`Baixa dada.`,semDono:`O imóvel está sem proprietário na ficha: escriturar exige quem pague a comissão. Cadastre-o no imóvel ou combine que o comprador paga.`,aceitar:`Marcar como aceita`,aceitarTexto:`O vendedor aceitou a proposta?`,aceitada:`Proposta aceita.`,escriturar:`Escriturar`,escriturarTitulo:`Escriturar a venda?`,escriturarTexto:(e,t)=>t===``?`A comissão de ${e} entra a receber.`:`A comissão de ${e} entra a receber, e a parte do parceiro, ${t}, entra a pagar.`,escriturada:`Venda escriturada.`,semComissao:`A comissão está zerada: confira o valor e o percentual.`,semQuemPague:`Falta quem pague a comissão: o imóvel não tem proprietário na ficha.`,perder:`Perder a proposta`,perderTexto:`A proposta sai da mesa. O motivo ajuda a entender o que não fechou.`,perderMotivo:`Motivo (opcional)`,perdida:`Proposta marcada como perdida.`,reabrir:`Reabrir como proposta`,reaberta:`Proposta reaberta.`,excluirTitulo:`Excluir a proposta?`,excluirTexto:`A proposta some com os lançamentos em aberto dela. Para guardar o histórico, prefira perder.`,excluida:`Proposta excluída.`,comBaixa:`Algum lançamento desta venda já foi baixado: a escritura não se desfaz.`,naoAvancou:`A proposta não mudou.`,diario:`O diário`},statusVisita:{agendada:`Agendada`,realizada:`Feita`,cancelada:`Cancelada`,faltou:`Faltou`},feedbacks:{gostou:`Gostou`,preco:`O preço`,local:`O lugar`,imovel:`O imóvel`,condicoes:`As condições`,outro:`Outro motivo`},clientes:{buscar:`Buscar por nome ou telefone`,contagem:e=>S(e,{zero:`Nenhum cliente`,one:`1 cliente`,other:`${e} clientes`}),nenhumAchado:`Nenhum cliente com esse nome.`,vazio:`Nenhum cliente cadastrado ainda`,vazioTexto:`O cliente é uma pessoa com o papel de cliente. Cadastre-o nas Pessoas e volte: aqui você registra o que ele procura e vê o que a carteira tem para ele.`,irParaPessoas:`Ir às Pessoas`,naoAchado:`Este cliente não existe mais.`,voltarAosClientes:`Voltar aos clientes`,semBusca:`Sem busca registrada`,pausada:`busca pausada`,servem:e=>S(e,{zero:`nada na carteira`,one:`1 imóvel serve`,other:`${e} imóveis servem`}),ateValor:e=>`até ${e}`,contato:`Contato`,secaoBusca:`O que procura`,registrarBusca:`Registrar o que procura`,editarBusca:`Editar a busca`,pausar:`Pausar a busca`,retomar:`Retomar a busca`,pausadaAviso:`A busca está pausada: nada é oferecido a este cliente até você retomá-la.`,buscaPausada:`Busca pausada.`,buscaRetomada:`Busca retomada.`,excluirBusca:`Excluir a busca`,excluirBuscaTitulo:`Excluir a busca?`,excluirBuscaTexto:`A busca some. As visitas do cliente continuam.`,buscaExcluida:`Busca excluída.`,buscaNaoExcluida:`Não foi possível excluir a busca.`,buscaSalva:`Busca salva.`,buscaNaoSalva:`A busca não foi gravada.`,finalidade:`Para quê`,finalidadeAjuda:`Venda, locação anual ou temporada: o preço do teto é o da finalidade.`,tipos:`Tipos de imóvel`,tiposAjuda:`Nenhum marcado serve qualquer tipo.`,quartos:`Quartos, no mínimo`,vagas:`Vagas, no mínimo`,hospedes:`Hóspedes, no mínimo`,precoMax:`Preço até`,precoMaxAjuda:`Venda: o valor. Locação: o aluguel. Temporada: a diária. Vazio, sem teto.`,local:`Bairro ou cidade`,localAjuda:`Como o cliente fala. Vazio serve qualquer lugar.`,comodidades:`Comodidades que quer`,comodidadesAjuda:`Só ordenam: quem tem mais delas vem primeiro.`,observacoes:`Observações`,procuraTipos:`Tipos`,procuraComodidades:`Comodidades`,secaoMatch:`O que a carteira tem para ele`,matchVazio:`Nenhum imóvel da carteira serve a esta busca. Afrouxe o teto ou o lugar, ou espere uma captação.`,semBuscaAtiva:`Registre o que ele procura para ver os imóveis que servem.`,agendar:`Agendar visita`,secaoVisitas:`As visitas dele`,semVisitas:`Nenhuma visita ainda.`,preco:e=>e===``?`sem preço na ficha`:e},visitas:{nova:`Nova visita`,editar:`Editar a visita`,vazio:`Nenhuma visita ainda`,vazioTexto:`Agende a visita do cliente ao imóvel e, depois dela, registre o que ele achou: é o motivo que enche o relatório do proprietário e tira da lista o que ele já recusou.`,semClientes:`Cadastre um cliente nas Pessoas para agendar a visita.`,semImoveis:`Nenhum imóvel ativo na carteira.`,naoAchada:`Esta visita não existe mais.`,resumo:(e,t,n)=>S(e,{zero:`Nada agendado · ${t} feitas neste mês · ${n}% viram proposta`,one:`1 agendada · ${t} feitas neste mês · ${n}% viram proposta`,other:`${e} agendadas · ${t} feitas neste mês · ${n}% viram proposta`}),campeao:e=>`O que mais derruba negócio: ${e}.`,paraFechar:`Para fechar`,paraFecharAjuda:`O dia passou: ela foi ou não foi?`,proximos:`Nos próximos dias`,maisAdiante:`Mais adiante`,feitas:`Já fechadas`,imovel:`Imóvel`,cliente:`Cliente`,quando:`Quando`,observacoes:`Observações`,semData:`Escolha o dia e a hora.`,semImovel:`Escolha o imóvel.`,semCliente:`Escolha o cliente.`,salva:`Visita salva.`,naoSalva:`A visita não foi gravada.`,fechar:`Fechar a visita`,fecharTitulo:`A visita`,aconteceu:`Aconteceu: o que ele achou?`,motivo:`O que ele achou`,semMotivo:`Escolha o que ele achou.`,registrar:`Registrar`,feita:`Visita registrada.`,cancelou:`Cancelou`,faltou:`Faltou`,cancelada:`Visita cancelada.`,faltouAviso:`Falta registrada.`,reagendar:`Reagendar`,naoMudou:`A visita não mudou.`,excluirTitulo:`Excluir a visita?`,excluirTexto:`A visita sai do histórico e do relatório do proprietário.`,excluida:`Visita excluída.`,naoExcluida:`Não foi possível excluir a visita.`,relatorio:`Relatório do proprietário`,relatorioDe:`Relatório de um imóvel`,relatorioSelecione:`Escolha o imóvel`,relatorioVazio:`Nenhum imóvel com visita ainda.`,voltarAsVisitas:`Voltar às Visitas`,totais:(e,t)=>`${S(e,{one:`1 visita`,other:`${e} visitas`})}, ${S(t,{zero:`nenhuma feita`,one:`1 feita`,other:`${t} feitas`})}`,semFeedback:`Nenhuma visita feita ainda: não há o que relatar.`,compartilhar:`Compartilhar com o proprietário`,copiado:`Relatório copiado. Cole na conversa com o proprietário.`,semCaminho:`Este aparelho não deixou copiar nem compartilhar o relatório.`,texto:(e,t,n,r)=>[`Relatório de visitas — ${t}`,n,...r.length===0?[]:[`O que os clientes disseram:`,...r],...e===``?[]:[``,e]].join(`
`),linhaDoMotivo:(e,t)=>`• ${e}: ${t}`},painel:{minhaComissaoAno:`Sua comissão no ano`,naMesa:`Na mesa, se tudo fechar`,taxaMensal:`Taxa de administração por mês`,comissaoTemporada:`Comissão da temporada no mês`,ocupacao:`Ocupação no mês`,diariaMedia:`Diária média no mês`,conversao:`Visitas que viram proposta`,visitasPendentes:`Visitas para fechar`,cobrancas:`O que vai virar problema`,nadaCobrando:`Nada cobrando: nenhuma autorização vencendo, aluguel por lançar, reajuste devido nem visita sem retorno.`,autorizacoesVencidas:(e,t)=>S(e,{one:`A autorização de ${t} venceu: você acha que tem o imóvel e não tem mais.`,other:`As autorizações de ${t} venceram: você acha que tem esses imóveis e não tem mais.`}),autorizacoesVencendo:(e,t)=>S(e,{one:`A autorização de ${t} vence nos próximos 30 dias.`,other:`As autorizações de ${t} vencem nos próximos 30 dias.`}),mensalidadesPendentes:e=>S(e,{one:`1 aluguel por lançar nos contratos ativos.`,other:`${e} aluguéis por lançar nos contratos ativos.`}),reajusteDevido:(e,t)=>`${e}: o reajuste do aluguel era para ${t}.`,contratosVencendo:e=>S(e,{one:`1 contrato acaba nos próximos 60 dias: renovar ou devolver a casa ao mercado.`,other:`${e} contratos acabam nos próximos 60 dias: renovar ou devolver as casas ao mercado.`}),visitasSemRetorno:e=>S(e,{one:`1 visita passou do dia sem fechar: ela foi ou não foi?`,other:`${e} visitas passaram do dia sem fechar: elas foram ou não foram?`}),abrirVisitas:`Ir às Visitas`,abrirLocacoes:`Ir à Locação`,abrirImoveis:`Ir aos Imóveis`,sazonalidade:`As noites vendidas, mês a mês`,sazonalidadeAjuda:`Os últimos doze meses: de onde vem o verão.`,semTemporada:`Nenhuma reserva ainda.`,noites:e=>S(e,{zero:`sem noites`,one:`1 noite`,other:`${e} noites`}),porQueNaoCompraram:`Por que não compraram`,porQueDica:`O motivo que mais aparece é o argumento para baixar o preço, ou para mudar o cliente.`,semVisitas:`Nenhuma visita feita ainda.`,parcerias:`Parcerias`,semParcerias:`Nenhuma venda escriturada com parceiro.`,parceriaLinha:(e,t,n)=>`${S(e,{one:`1 venda`,other:`${e} vendas`})} · ficou com você ${t} · com ele ${n}`,semana:`A semana`,semanaVazia:`Nada marcado para os próximos sete dias.`,entrada:e=>`Entrada em ${e}`,saida:e=>`Saída de ${e}`,visita:(e,t)=>`Visita de ${e} a ${t}`},financeiro:{novo:`Novo lançamento`,vazio:`Nada lançado ainda`,vazioTexto:`O sinal, o aluguel, o repasse e a comissão aparecem aqui quando o negócio os gera. O que não vem de negócio nenhum, como a placa ou o anúncio, você lança à mão.`,aReceber:`A receber`,aPagar:`A pagar`,baixados:`Já baixados`,totalAReceber:e=>`${e} a receber`,totalAPagar:e=>`${e} a pagar`,nada:`Nada em aberto.`,vence:e=>`vence ${e}`,atrasado:e=>S(e,{one:`atrasado 1 dia`,other:`atrasado ${e} dias`}),baixadoEm:e=>`baixado em ${e}`,deQuem:e=>`de ${e}`,paraQuem:e=>`para ${e}`,origem:{reserva:`Temporada`,locacao:`Locação`,venda:`Venda`,avulso:`Avulso`},oque:{sinal:`Sinal`,saldo:`Saldo`,comissao:`Comissão`,mensalidade:`Aluguel`,repasse:`Repasse`,parceiro:`Parceiro`,avulso:`Avulso`},baixar:`Dar baixa`,baixarReceber:`Recebido`,baixarPagar:`Pago`,baixarTitulo:`Dar baixa?`,baixarTexto:(e,t)=>`Dar baixa hoje em ${e}, de ${t}?`,baixada:`Baixa dada.`,reabrir:`Desfazer a baixa`,reaberta:`Baixa desfeita.`,excluirTitulo:`Excluir o lançamento?`,excluirTexto:`Só sai o que está em aberto. O lançamento de um negócio pode ser gerado de novo pela ficha dele.`,excluido:`Lançamento excluído.`,naoExcluido:`O lançamento não foi excluído.`,naoSalvo:`O lançamento não foi gravado.`,abrirNegocio:`Abrir o negócio`,avulsoTitulo:`Lançamento avulso`,sentido:`É`,sentidoReceber:`A receber`,sentidoPagar:`A pagar`,pessoa:`Pessoa`,semPessoa:`Ninguém do cadastro`,descricao:`Descrição`,valor:`Valor`,vencimento:`Vencimento`,avulsoIncompleto:`Escreva a descrição, o valor e o vencimento.`,avulsoLancado:`Lançamento criado.`},recibo:{botao:`Recibo`,titulo:`RECIBO`,tituloPagamento:`COMPROVANTE DE PAGAMENTO`,recebiDe:`Recebi de`,pagoA:`Pago a`,documento:`CPF ou CNPJ`,referente:`Referente a`,dataDaBaixa:`Data`,formaPix:`Chave PIX`,descricao:`Descrição`,qtd:`Qtd.`,preco:`Valor`,subtotal:`Total`,total:`Total`,ninguem:`—`,corretor:(e,t)=>t===``?e:`${e} · CRECI ${t}`,rodape:e=>`Documento emitido pelo Kobi Corretor para ${e}.`,arquivo:e=>`recibo-${e}.pdf`,semNome:`O recibo sai com o seu nome: preencha-o em Ajustes › Você.`,irAosAjustes:`Ir aos Ajustes`,pronto:`Recibo pronto.`,falhou:`O recibo não foi gerado.`},lancamentos:{sinal:(e,t,n)=>`Sinal de ${si(n,2)} da reserva — ${e} ${t}`.trim(),saldo:(e,t,n)=>`Saldo da hospedagem — ${e}, de ${ui(t)} a ${ui(n)}`,repasseDaReserva:(e,t,n)=>`Repasse ao proprietário — ${e}, hospedagem de ${ui(t)} a ${ui(n)}`,mensalidade:(e,t,n)=>n.length===0?`Aluguel ${t} — ${e}`:`Aluguel ${t} — ${e}, com ${n.join(` e `)}`,repasseDoAluguel:(e,t)=>`Repasse ao proprietário — ${e}, aluguel de ${t}`,comissao:(e,t)=>`Comissão de corretagem (${si(t,2)}) — ${e}`,parceiro:(e,t)=>`Divisão de comissão com ${e} — ${t}`},encargos:{condominio:`condomínio`,iptu:`IPTU (1/12)`},eventos:{reservaCriada:(e,t)=>`Reserva aberta de ${ui(e)} a ${ui(t)}.`,remarcada:(e,t,n,r)=>`Remarcada: de ${ui(e)}–${ui(t)} para ${ui(n)}–${ui(r)}, com as diárias das novas datas.`,confirmada:`Sinal acertado: reserva confirmada.`,checkin:e=>`Check-in em ${ui(e)}.`,checkout:e=>`Check-out em ${ui(e)}.`,checkoutComRepasse:(e,t)=>`Check-out em ${ui(e)}. Repasse de ${ci(t)} ao proprietário lançado a pagar.`,cancelada:e=>e===``?`Reserva cancelada.`:`Reserva cancelada: ${e}.`,sinalLancado:e=>`Sinal de ${ci(e)} lançado a receber.`,saldoLancado:e=>`Saldo de ${ci(e)} lançado a receber.`,contratoAberto:(e,t)=>`Contrato aberto, de ${ui(e)} a ${ui(t)}.`,contratoEncerrado:e=>e===``?`Contrato encerrado.`:`Contrato encerrado: ${e}.`,mensalidadeGerada:(e,t)=>`Aluguel de ${e} lançado a receber: ${ci(t)}.`,reajustado:(e,t,n,r)=>`Reajuste pelo ${e} de ${si(t,2)}: de ${ci(n)} para ${ci(r)}.`,propostaFeita:`Proposta registrada.`,propostaAceita:`Proposta aceita pelo vendedor.`,propostaPerdida:e=>e===``?`Proposta perdida.`:`Proposta perdida: ${e}.`,escriturada:e=>`Escriturada. Comissão de ${ci(e)} lançada a receber.`},recursos:{}},oa=`corretor_idioma`,w=Zi(br,aa);St(()=>w);function sa(){return Yi}function ca(){Qi(Yi,oa)}var la=[{id:`mapa`,get rotulo(){return w.modulos.mapa},icone:`calendar-month`,cor:`#0d6efd`},{id:`temporada`,get rotulo(){return w.modulos.temporada},icone:`beach`,cor:`#0ca678`},{id:`locacao`,get rotulo(){return w.modulos.locacao},icone:`file-text`,cor:`#7048e8`},{id:`vendas`,get rotulo(){return w.modulos.vendas},icone:`key`,cor:`#e8590c`},{id:`imoveis`,get rotulo(){return w.modulos.imoveis},icone:`building-community`,cor:`#1971c2`},{id:`clientes`,get rotulo(){return w.modulos.clientes},icone:`user-search`,cor:`#2f9e44`},{id:`visitas`,get rotulo(){return w.modulos.visitas},icone:`door-enter`,cor:`#f08c00`},{id:`pessoas`,get rotulo(){return w.modulos.pessoas},icone:`users`,cor:`#c2255c`},{id:`financeiro`,get rotulo(){return w.modulos.financeiro},icone:`cash`,cor:`#2b8a3e`},{id:`painel`,get rotulo(){return w.modulos.painel},icone:`chart-bar`,cor:`#5f3dc4`},{id:`ajustes`,get rotulo(){return w.modulos.ajustes},icone:`adjustments`,cor:`#dc3545`},{id:`tutorial`,get rotulo(){return w.modulos.tutorial},icone:`help-circle`,cor:`#0ca678`},{id:`sobre`,get rotulo(){return w.modulos.sobre},icone:`info-circle`,cor:`#6c757d`}],ua=[{id:`negocios`,get titulo(){return w.secoes.negocios},itens:[{tipo:`modulo`,id:`mapa`},{tipo:`modulo`,id:`temporada`},{tipo:`modulo`,id:`locacao`},{tipo:`modulo`,id:`vendas`}]},{id:`carteira`,get titulo(){return w.secoes.carteira},itens:[{tipo:`modulo`,id:`imoveis`},{tipo:`modulo`,id:`clientes`},{tipo:`modulo`,id:`visitas`},{tipo:`modulo`,id:`pessoas`}]},{id:`escritorio`,get titulo(){return w.secoes.escritorio},itens:[{tipo:`modulo`,id:`financeiro`},{tipo:`modulo`,id:`painel`}]},{id:`aplicativo`,get titulo(){return w.secoes.aplicativo},itens:[{tipo:`modulo`,id:`ajustes`},{tipo:`modulo`,id:`tutorial`},{tipo:`modulo`,id:`sobre`}]}],da=new Map(la.map(e=>[e.id,e]));function fa(e){return da.get(e)}function pa(){return ua.flatMap(e=>e.itens)}function ma(e){return t.features[e]===!0}var ha={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function ga(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,ha[e]),n.append(r,...t),document.body.append(n),n}function _a(e,t=`success`,n){let r=ga(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function va(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),ga(`primary`,n,` ${e.texto} `,r).toast()}var ya=`false`,ba=`false`,xa=ya===`true`,Sa=ba===`true`;function Ca(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,xa||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await Ji(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!Sa){if(xa)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}function wa(){let e=Ca({onNeedRefresh(){va(w.atualizacao,()=>{e(!0)})}})}var Ta=`chave-do-aparelho`,Ea=`chave-protegida`,Da=6e5,Oa=32,ka=class extends Error{constructor(){super(`a senha não confere`),this.name=`SenhaErrada`}};function Aa(e){return e instanceof Uint8Array||e instanceof ArrayBuffer?new Uint8Array(e):null}async function ja(e,t,n){let r=await crypto.subtle.importKey(`raw`,new TextEncoder().encode(e),`PBKDF2`,!1,[`deriveKey`]);return crypto.subtle.deriveKey({name:`PBKDF2`,hash:`SHA-256`,salt:t.slice(),iterations:n},r,{name:`AES-GCM`,length:256},!1,[`encrypt`,`decrypt`])}async function Ma(e,t){let n=crypto.getRandomValues(new Uint8Array(16)),r=crypto.getRandomValues(new Uint8Array(12)),i=await ja(t,n,Da);return{versao:1,iteracoes:Da,sal:n,iv:r,cifrada:new Uint8Array(await crypto.subtle.encrypt({name:`AES-GCM`,iv:r},i,e.slice()))}}function Na(e){async function t(){let t=await e.ler(Ea);if(t==null)return null;let n=Aa(t.sal),r=Aa(t.iv),i=Aa(t.cifrada);if(n===null||r===null||i===null||typeof t.iteracoes!=`number`)throw Error(`a chave protegida deste aparelho está ilegível`);return{versao:1,iteracoes:t.iteracoes,sal:n,iv:r,cifrada:i}}async function n(){return await t()!==null}async function r(n){if(n.length<6)throw Error(`a senha tem menos de 6 caracteres`);if(await t()!==null)throw Error(`este aparelho já tem senha`);let r=await e.ler(Ta),i=Aa(r);if(r!=null&&(i===null||i.byteLength!==Oa))throw Error(`a chave deste aparelho não tem o tamanho certo`);let a=i??crypto.getRandomValues(new Uint8Array(Oa));return await e.gravar(Ea,await Ma(a,n)),i!==null&&await e.apagar(Ta),a}async function i(e){let n=await t();if(n===null)throw Error(`este aparelho ainda não tem senha`);let r=await ja(e,n.sal,n.iteracoes),i;try{i=new Uint8Array(await crypto.subtle.decrypt({name:`AES-GCM`,iv:n.iv.slice()},r,n.cifrada.slice()))}catch{throw new ka}if(i.byteLength!==Oa)throw Error(`a chave protegida deste aparelho não tem o tamanho certo`);return i}async function a(t,n){if(n.length<6)throw Error(`a senha tem menos de 6 caracteres`);let r=await i(t);await e.gravar(Ea,await Ma(r,n))}return{temSenha:n,criarSenha:r,abrirComSenha:i,trocarSenha:a}}var Pa=`kv`;function Fa(e){let t,n=()=>{t??=new Promise((t,n)=>{let r=indexedDB.open(e,1);r.onupgradeneeded=()=>r.result.createObjectStore(Pa),r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error??Error(`IndexedDB não abriu`))});let n=t;return n.catch(()=>{t===n&&(t=void 0)}),t};return{async ler(e){let t=await n();return new Promise((n,r)=>{let i=t.transaction(Pa,`readonly`).objectStore(Pa).get(e);i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error??Error(`leitura do IndexedDB falhou`))})},async gravar(e,t){let r=await n();return new Promise((n,i)=>{let a=r.transaction(Pa,`readwrite`);a.objectStore(Pa).put(t,e),a.oncomplete=()=>n(),a.onerror=()=>i(a.error??Error(`gravação no IndexedDB falhou`))})},async apagar(e){let t=await n();return new Promise((n,r)=>{let i=t.transaction(Pa,`readwrite`);i.objectStore(Pa).delete(e),i.oncomplete=()=>n(),i.onerror=()=>r(i.error??Error(`exclusão no IndexedDB falhou`))})},async fechar(){t!==void 0&&((await t.catch(()=>void 0))?.close(),t=void 0)}}}var Ia=Fa(`corretor_fallback`),La=Na(Ia);function Ra(e){return new Promise(t=>setTimeout(t,e))}var za=10,Ba=100,Va=`workbox-expiration`,Ha=`cache-entries`;function Ua(e,t){return t.startsWith(`${e}_`)||t.startsWith(`${e}-`)}function Wa(){return new URL(`./`,location.href).href}function Ga(e,t){return n=>Ua(e,n)||n.endsWith(`-${t}`)}async function Ka(e){let t=await navigator.storage?.getDirectory?.();if(t!==void 0){for(let n=0;n<za;n++){let n=[];for await(let r of t.keys())Ua(e,r)&&n.push(r);if(n.length===0)return;let r=!1;for(let e of n)try{await t.removeEntry(e,{recursive:!0})}catch{r=!0}if(!r)return;await Ra(Ba)}throw Error(`o OPFS do app não saiu`)}}async function qa(e,t){let n=await navigator.serviceWorker?.getRegistrations?.()??[];await Promise.all(n.filter(({scope:e})=>e===t).map(e=>e.unregister()));let r=Ga(e,t),i=await globalThis.caches?.keys?.()??[];await Promise.all(i.filter(r).map(e=>caches.delete(e)))}function Ja(e){return new Promise(t=>{let n=indexedDB.deleteDatabase(e);n.onsuccess=()=>t(!0),n.onerror=()=>t(!1),n.onblocked=()=>t(!1)})}async function Ya(e){for(let t=0;t<za;t++){let t=(await indexedDB.databases?.()??[]).map(({name:e})=>e).filter(t=>t!==void 0&&Ua(e,t));if(t.length===0||(await Promise.all(t.map(Ja))).every(Boolean))return;await Ra(Ba)}throw Error(`o IndexedDB do app não saiu`)}function Xa(e){return new Promise(t=>{let n=indexedDB.open(e);n.onupgradeneeded=()=>n.transaction?.abort(),n.onsuccess=()=>{let e=n.result;e.onversionchange=()=>e.close(),t(e)},n.onerror=()=>t(null)})}async function Za(e){if(!(await indexedDB.databases?.()??[]).some(({name:e})=>e===Va))return 0;let t=await Xa(Va);if(t===null)return 0;try{return t.objectStoreNames.contains(Ha)?await new Promise((n,r)=>{let i=0,a=t.transaction(Ha,`readwrite`),o=a.objectStore(Ha).openCursor();o.onsuccess=()=>{let t=o.result;if(t===null)return;let{cacheName:n}=t.value;typeof n==`string`&&e(n)&&(t.delete(),i+=1),t.continue()},a.oncomplete=()=>n(i),a.onerror=()=>r(a.error??Error(`as datas do cache não saíram`)),a.onabort=()=>r(a.error??Error(`as datas do cache não saíram`))}):0}finally{t.close()}}async function Qa(e,t){let n=Ga(e,t);for(let e=0;e<za;e++){await Ra(Ba);let e=(await globalThis.caches?.keys?.()??[]).filter(n);await Promise.all(e.map(e=>caches.delete(e)));let t=await Za(n);if(e.length===0&&t===0)return}}function $a(e,t){let n=[];for(let r=0;r<e.length;r+=1){let i=e.key(r);i!==null&&Ua(t,i)&&n.push(i)}for(let t of n)e.removeItem(t)}async function eo({app:e,fechar:t}){let n=Wa(),r=[t,()=>Ka(e),()=>qa(e,n),()=>Ya(e),()=>Za(Ga(e,n)),()=>$a(localStorage,e),()=>$a(sessionStorage,e),()=>Qa(e,n)],i=[];for(let e of r)try{await e()}catch(e){i.push(e)}if(i.length>0)throw AggregateError(i,`parte do ${e} ficou no aparelho`)}function to({novoWorker:e,antesDeGravar:t}){let n,r=0,i=new Map,a,o=!1;function s(){if(o)throw Error(`o banco foi fechado`);return n===void 0&&(n=e(),n.addEventListener(`error`,e=>{let t=Error(`worker do banco falhou: ${e.message}`);for(let e of i.values())e.rejeitar(t);i.clear()})),n}let c=!1;function l(){c||(c=!0,document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&n!==void 0&&f({op:`otimizar`}).catch(()=>void 0)}))}function u(e){return a??=new Promise((t,n)=>{l();let r=s();r.addEventListener(`error`,e=>{n(Error(`o worker do banco não subiu: ${e.message||`o script não carregou`}`))},{once:!0}),r.addEventListener(`message`,e=>{let r=e.data;if(`tipo`in r){r.tipo===`pronto`?t({versaoSqlite:r.versaoSqlite,persistente:r.persistente,cifrado:r.cifrado,...r.motivo===void 0?{}:{motivo:r.motivo}}):n(Error(r.erro));return}let a=i.get(r.seq);a!==void 0&&(i.delete(r.seq),r.ok?a.resolver(r.valor):a.rejeitar(Error(r.erro)))});let a={tipo:`abrir`,chave:e};r.postMessage(a)}),a}function d(){o=!0,n?.terminate(),n=void 0,a=void 0;let e=Error(`o banco foi fechado`);for(let t of i.values())t.rejeitar(e);i.clear()}function f(e){return new Promise((t,n)=>{let a=s(),o=++r;i.set(o,{resolver:t,rejeitar:n});let c={seq:o,operacao:e};a.postMessage(c)})}function p(e){return{async todos(){return await f({op:`todos`,store:e})},async obter(t){return await f({op:`obter`,store:e,id:t})},async contar(){return Number(await f({op:`contar`,store:e}))},async salvar(n){return t?.(e),Number(await f({op:`salvar`,store:e,registro:n}))},async excluir(n){t?.(e),await f({op:`excluir`,store:e,id:n})},async substituirTudo(n){t?.(e),await f({op:`substituirTudo`,store:e,registros:n})}}}async function ee(e){return t?.(...e.map(e=>e.store)),(await f({op:`salvarLote`,itens:e})).map(Number)}async function te(e){await f({op:`restaurar`,stores:e})}return{abrirBanco:u,fecharBanco:d,repositorio:p,salvarLote:ee,restaurarStores:te}}var no=`config`,ro=3e3,io=!1,ao=0,oo,so=class extends Error{constructor(){super(`modo leitura`),this.name=`ModoLeitura`}};function co(e){io=e}function lo(e){oo=e}function uo(...e){if(io&&!e.every(e=>e===no))throw ao=Date.now(),oo?.(),new so}function fo(e=Date.now()){return ao!==0&&e-ao<ro}var{abrirBanco:po,fecharBanco:mo,repositorio:ho,salvarLote:go,restaurarStores:_o}=to({novoWorker:()=>new Worker(new URL(new URL(`worker-BgvYAycF.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),antesDeGravar:uo});function vo(){return eo({app:`corretor`,fechar:async()=>{mo(),await Ia.fechar()}})}var T=e=>e??x;function yo(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}function bo({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){function s(){let n=e();return b`
      <footer class="rodape">
        <kk-signature>
          <nav class="rodape__links">
            <button class="rodape__link" @click=${()=>le(`sobre/termos`)}>${n.rodape.termos}</button>
            <button class="rodape__link" @click=${()=>le(`sobre/privacidade`)}>
              ${n.rodape.privacidade}
            </button>
            <a class="rodape__link" href=${`mailto:${n.sobre.email}?subject=${encodeURIComponent(t)}`}>
              ${n.rodape.contato}
            </a>
          </nav>
          ${r===``?x:b`<span>${n.rodape.direitos(r)}</span>`}
        </kk-signature>
      </footer>
    `}return(t,r,c)=>{let l=e(),u=i.temaAtual()===`escuro`,d=n();return b`
      <a class="pular" href="#conteudo" @click=${yo}>${l.acoes.pularParaConteudo}</a>

      <header class="barra">
        ${t.voltarPara===void 0?b`<img class="barra__logo" src=${d.src} alt="" width="30" height=${T(d.altura)} />`:b`
              <kk-icon-button
                name="arrow-left"
                label=${l.acoes.voltar}
                @click=${()=>{t.aoVoltar?.()!==!0&&le(t.voltarPara??`home`)}}
              ></kk-icon-button>
            `}

        <h1 class="barra__titulo">${l.app.nome}</h1>

        <div class="barra__acoes">
          ${t.acoes??x}
          ${a?.()??x}
          <kk-icon-button
            name=${u?`sun`:`moon`}
            label=${l.acoes.tema}
            @click=${()=>{i.alternarTema(),c()}}
          ></kk-icon-button>
        </div>
      </header>

      ${o?.()??x}

      <main class="conteudo" id="conteudo" tabindex="-1">
        ${t.capaPropria===!0||t.titulo===l.app.nome?x:b`<h2 class="conteudo__titulo">${t.titulo}</h2>`}
        ${r}
      </main>

      ${s()}
    `}}function xo(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e+=1)n[e]=t.charCodeAt(e);return n}function So(e){return xo(e.replaceAll(`-`,`+`).replaceAll(`_`,`/`))}var Co={name:`Ed25519`};async function wo(e){return crypto.subtle.importKey(`raw`,xo(e),Co,!1,[`verify`])}async function To(e,t){try{let[n,r,i]=e.trim().split(`.`);if(n===void 0||r===void 0||i!==void 0)return null;let a=So(n),o=await wo(t);return await crypto.subtle.verify(Co,o,So(r),a)?Eo(JSON.parse(new TextDecoder().decode(a))):null}catch{return null}}function Eo(e){if(typeof e!=`object`||!e)return null;let t=e,n=e=>typeof e==`string`?e:``,r=e=>{let t=Number(e??0);return Number.isFinite(t)&&t>0?Math.trunc(t):0},i=n(t.produto);return i===``?null:{cliente:n(t.cliente),email:n(t.email),produto:i,tipo:n(t.tipo),emitida_em:r(t.emitida_em),expira_em:r(t.expira_em)}}async function Do(e,t,n=Date.now()){if(e===void 0||e.trim()===``)return{situacao:`ausente`};if(t.trim()===``)return{situacao:`invalida`};let r=await To(e,t);return r===null?{situacao:`invalida`}:{situacao:r.expira_em>0&&r.expira_em<=n?`expirada`:`ativa`,payload:r}}function Oo(e,t=Date.now()){return e.expira_em<=0?null:Math.ceil((e.expira_em-t)/864e5)}var ko=`EpWVg6diZ29yClganDu5lNWvaBQIzolEL81zwSRffDo=`,Ao=ho(`config`),jo={situacao:`ausente`};async function Mo(){let[e]=await Ao.todos(),t=e?.licenca;return typeof t==`string`?t:``}async function No(e){let[t]=await Ao.todos();await Ao.salvar({...t===void 0?{}:{id:t.id},licenca:e})}async function Po(e,t=Date.now()){let n=await Do(e,ko,t);return n.payload!==void 0&&n.payload.produto!==`kobi-corretor`?{situacao:`invalida`}:n}function Fo(e){return jo=e,co(e.situacao!==`ativa`),e}async function Io(){return Fo(await Po(await Mo()))}function Lo(e=Date.now()){let{payload:t}=jo;return jo.situacao===`ativa`&&t!==void 0&&t.expira_em>0&&t.expira_em<=e?Fo({situacao:`expirada`,payload:t}):jo}async function Ro(e){let t=e.trim(),n=await Po(t);return n.situacao===`ativa`?(await No(t),Fo(n)):n}function zo(e=Date.now()){let{situacao:t,payload:n}=Lo(e);if(t!==`ativa`||n===void 0)return null;let r=Oo(n,e);return r!==null&&r<=30?r:null}var Bo=`#ffffff`,Vo=`#0f1115`;function Ho(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?Vo:Bo);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}var{temaAtual:Uo,aplicarTema:Wo,alternarTema:Go}=Ho(`corretor_tema`);function Ko(){let{situacao:e}=Lo();if(e===`ativa`||location.hash===`#/sobre/ativacao`)return Gn;let t=e===`expirada`?w.licenca.leituraExpirada:e===`invalida`?w.licenca.leituraInvalida:w.licenca.leituraAusente;return Un`
    <div class="faixa-leitura" role="status">
      <kk-icon name="lock"></kk-icon>
      <span class="faixa-leitura__texto"><strong>${w.licenca.leituraTitulo}.</strong> ${t}</span>
      <kk-button size="small" variant="primary" @click=${()=>le(`sobre/ativacao`)}>
        ${w.licenca.leituraAtivar}
      </kk-button>
    </div>
  `}var qo=bo({frases:()=>w,marca:`Kobi Corretor`,logo:()=>({src:`./icons/kobi-corretor.svg`}),ano:{projetos:{loja:{versao:`2.0.11`,build:`2026-12-05T22:09:46.634Z`},bioma:{versao:`2.0.0`,build:`2026-12-08T20:14:50.322Z`},admin:{versao:`2.0.14`,build:`2026-12-08T20:14:50.322Z`},note:{versao:`2.0.7`,build:`2026-12-05T22:25:26.922Z`},ui:{versao:`2.0.27`,build:`2026-12-08T20:02:54.117Z`},dev:{versao:`2.0.26`,build:`2026-12-08T18:15:32.334Z`},corretor:{versao:`2.0.7`,build:`2026-12-08T20:07:41.919Z`},gota:{versao:`0.1.4`,build:`2026-12-08T20:04:25.297Z`},jogos:{versao:`2.0.1`,build:`2026-12-08T00:53:09.933Z`},org:{versao:`2.0.6`,build:`2026-12-05T22:41:29.085Z`},vendas:{versao:`2.0.8`,build:`2026-12-05T22:47:03.933Z`},sql:{versao:`3.54.1`,build:`2026-12-04T20:08:58.000Z`}},componentesUi:96,pacotes:[{nome:`@kobi/admin`,versao:`2.0.14`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.7`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.26`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.4`,caminho:`apps/gota`},{nome:`@kobi/jogos`,versao:`2.0.1`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.11`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.7`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.6`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.8`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.27`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:151463,testes:58},admin:{arquivos:82,linhas:23275,testes:11},note:{arquivos:287,linhas:88192,testes:38},org:{arquivos:102,linhas:30308,testes:28},corretor:{arquivos:64,linhas:17965,testes:7},gota:{arquivos:72,linhas:15759,testes:8},vendas:{arquivos:16,linhas:1658,testes:1},jogos:{arquivos:19,linhas:2761,testes:3},dev:{arquivos:44,linhas:13029,testes:20},ui:{arquivos:432,linhas:67191,testes:116},bioma:{arquivos:163,linhas:50226,testes:74}},atividade:{loja:[0,0,0,0,0,0,4,74,74,100,50,11],admin:[5,29,23,23,15,17,12,17,12,18,26,19],note:[13,44,29,45,17,8,1,9,7,13,34,11],org:[0,0,28,47,7,3,0,8,8,13,39,9],corretor:[0,0,0,0,0,0,0,0,0,26,36,7],gota:[0,0,0,0,0,0,0,0,0,0,14,24],vendas:[0,0,0,0,0,0,6,10,9,12,16,8],jogos:[0,0,0,0,0,0,0,0,0,0,0,5],dev:[3,13,22,15,18,26,16,33,26,23,38,21],ui:[9,22,20,26,11,8,2,16,20,22,42,10],bioma:[7,26,45,27,17,25,17,33,39,40,82,40]}}.projetos.corretor?.build.slice(0,4)??``,tema:{temaAtual:Uo,alternarTema:Go},faixa:Ko});function Jo(e,t){return e.filter(e=>!t.has(e.id))}function Yo({chave:e,recursos:t,textoDe:n,frases:r}){let i=!1;function a(){try{let t=JSON.parse(localStorage.getItem(e)??`[]`);return new Set(Array.isArray(t)?t.filter(e=>typeof e==`string`):[])}catch{return new Set}}function o(n){try{localStorage.setItem(e,JSON.stringify(t.map(e=>e.id).filter(e=>n.has(e))))}catch{}}function s(e,t,n){return b`
      <li class="novidades__recurso">
        <strong>${t.titulo}</strong>
        <p>${t.texto}</p>
        ${e.rota===void 0?x:b`
              <kk-button size="small" @click=${()=>n(e.rota)}>
                ${r().abrir}
                <kk-icon slot="suffix" name="arrow-right"></kk-icon>
              </kk-button>
            `}
      </li>
    `}async function c(){if(i)return!0;let e=Jo(t,a()).filter(({id:e})=>n(e)!==void 0);if(e.length===0||document.querySelector(`kk-dialog[open]`)!==null)return!1;i=!0;try{let t=await It(r().titulo,void 0,t=>b`
          <ul class="novidades__lista">
            ${e.map(e=>{let r=n(e.id);return r===void 0?x:s(e,r,t)})}
          </ul>
          <kk-button slot="footer" variant="primary" @click=${()=>t(void 0)}>
            ${r().entendi}
          </kk-button>
        `,{classe:`novidades__dialogo`});o(new Set([...a(),...e.map(({id:e})=>e)])),t!==void 0&&le(t)}finally{i=!1}return!0}return{mostrarNovidades:c,darTudoComoVistoNaInstalacao:()=>o(new Set(t.map(({id:e})=>e)))}}var{mostrarNovidades:Xo,darTudoComoVistoNaInstalacao:Zo}=Yo({chave:`corretor_novidades_vistas`,recursos:[],textoDe:e=>w.recursos[e],frases:()=>w.novidades});function Qo(e){let t=!ma(e.id);return Un`
    <button
      class="tile"
      style="--cor: ${e.cor}"
      data-modulo-tile=${e.id}
      ?data-em-breve=${t}
      @click=${()=>le(e.id)}
    >
      <kk-icon class="tile__icone" name=${e.icone}></kk-icon>
      <span class="tile__rotulo">${e.rotulo}</span>
      ${t?Un`<span class="tile__selo">${w.emBreve.titulo}</span>`:Gn}
    </button>
  `}function $o(e,t){return Un`
    ${t?Gn:Un`<hr class="divisor" />`}
    ${e.titulo===void 0?Gn:Un`<h2 class="secao">${e.titulo}</h2>`}
  `}function es(){return Un`
    ${ua.map((e,t)=>{let n=e.itens.map(e=>fa(e.id)).filter(e=>e!==void 0).map(Qo);return n.length===0?Gn:Un`
        ${$o(e,t===0)}
        <div class="tiles">${n}</div>
      `})}
  `}async function ts({acoes:e,armazenamento:t},n){if(await Lt(e,{titulo:t.apagarTudoTitulo,texto:t.apagarTudoTexto,rotuloConfirmar:t.apagarTudoConfirmar,variante:`danger`})){try{await n()}catch{_a(t.apagarTudoFalhou,`warning`);return}location.reload()}}function ns(){return ts(w,vo)}var rs=[100,115,130,150],is={texto:100,movimento:!1,contraste:!1,foco:!1,alvos:!1,espacamento:!1,sublinhar:!1},as=`kk-a11y-`;function os(e){let t=[];for(let[n,r]of Object.entries(e))r===!0?t.push(`${as}${n}`):typeof r==`number`&&r!==100&&t.push(`kk-a11y-${n}-${r}`);return t}function ss(e,t){let n=null;try{n=JSON.parse(localStorage.getItem(e)??`null`)}catch{}if(typeof n!=`object`||!n)return t;let r=n,i={...t};for(let[e,n]of Object.entries(t)){let t=r[e];typeof n==`boolean`&&typeof t==`boolean`&&(i[e]=t),typeof n==`number`&&rs.includes(t)&&(i[e]=t)}return i}function cs(e,t=document.documentElement){for(let e of[...t.classList])e.startsWith(`kk-a11y-`)&&t.classList.remove(e);t.classList.add(...os(e))}function ls(e,t){cs(t);try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var us={...is,vibrar:!1};function ds(){return typeof navigator<`u`&&typeof navigator.vibrate==`function`}function fs(e){let t=()=>ss(e,us);return{lerAcessibilidade:t,aplicarAcessibilidade:e=>cs(e),mudarAcessibilidade:n=>{let r={...t(),...n};return ls(e,r),r},vibrar:e=>{!ds()||!t().vibrar||navigator.vibrate(e)}}}var ps=fs(`corretor_acessibilidade`),{vibrar:ms}=ps;function hs(e,t=`success`){t===`danger`&&fo()||_a(e,t,ms)}var{primeiraAbertura:gs,desbloquear:_s,reverBoasVindas:vs,trocarASenha:ys}=Ht({frases:()=>w,cofre:La,passos:[{id:`bemVindo`,icone:`sparkles`,cor:`#1971c2`},{id:`mapa`,icone:`calendar-month`,cor:`#0d6efd`},{id:`negocios`,icone:`key`,cor:`#e8590c`},{id:`privado`,icone:`shield-lock`,cor:`#dc3545`},{id:`acessibilidade`,icone:`accessible`,cor:`#0d6efd`}],logo:`./icons/kobi-corretor.svg`,cor:`#7048e8`,chave:`corretor_boasvindas`,rotaDaAcessibilidade:`ajustes/acessibilidade`,apagarTudo:ns,notificar:hs}),bs={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Vers\xE3o ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`V\xE1 para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} op\xE7\xF5es selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do c\xF3digo.`,page:e=>`P\xE1gina ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cart\xF5es selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}\u2013${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} n\xE3o tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posi\xE7\xE3o ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posi\xE7\xE3o ${t} de ${n}. Use as setas para mover, Espa\xE7o para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posi\xE7\xE3o ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`m\xEDnimo ${e}, m\xE1ximo ${t}, \xFAltimo ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,valueMissing:`Preencha este campo.`,yes:`Sim`},xs={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}\u2013${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,valueMissing:`Please fill out this field.`,yes:`Yes`};function Ss(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Cs(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${Ss(t)}T${n}:${r}`}function ws(e=new Date){return Ss(e).slice(0,7)}function Ts(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(e))return!1;let[t=0,n=0,r=0]=e.split(`-`).map(Number),i=new Date(t,n-1,r);return i.getFullYear()===t&&i.getMonth()===n-1&&i.getDate()===r}function Es(e){return e.slice(0,7)}function Ds(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return Ss(new Date(n,r-1,i+t))}function Os(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return As(ws(new Date(n,r-1+t,1)),i)}function ks(e,t){return new Date(e,t,0).getDate()}function As(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),ks(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function js(e,t){return Es(Os(`${e}-01`,t))}function Ms(e,t){if(e===``||t===``)return 0;let[n=0,r=1,i=1]=e.split(`-`).map(Number),[a=0,o=1,s=1]=t.split(`-`).map(Number),c=new Date(a,o-1,s).getTime()-new Date(n,r-1,i).getTime();return Math.round(c/864e5)}var Ns=/[̀-ͯ]/g;function Ps(e){return e.normalize(`NFD`).replace(Ns,``)}function Fs(e){return Ps(e).toLowerCase().trim()}function Is(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function Ls(e,t){return Ds(e,-((Is(e)-t+7)%7))}function Rs(e,t){let n=Ls(e,t);return Array.from({length:7},(e,t)=>Ds(n,t))}function zs(e,t,n=`seis`){let r=Ls(`${e}-01`,t),i=n===`seis`?6:Math.ceil((Ms(r,As(e,31))+1)/7);return Array.from({length:i},(e,t)=>Array.from({length:7},(e,n)=>Ds(r,t*7+n)))}function Bs(e){let t=e.find(e=>Is(e)===4)??e[0]??`1970-01-01`,n=Number(t.slice(0,4));return{ano:n,semana:Math.floor(Ms(`${n}-01-01`,t)/7)+1}}function Vs(e){return(e[3]??e[0]??``).slice(0,7)}function Hs(e){let[t=0,n=1]=e.split(`-`).map(Number);return Array.from({length:ks(t,n)},(t,n)=>Ds(`${e}-01`,n))}var Us=1;function Ws(e,t){let n=Ss(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=Rs(n,Us);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=ws(t);return{de:`${e}-01`,ate:As(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var Gs=[`pt-BR`,`en`,`es-ES`];function Ks(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function qs(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=Gs.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=Ks(e);return Gs.find(e=>e.split(`-`)[0]===r)??`en`}var Js={"pt-BR":`BR`,en:`US`,"es-ES":`ES`},Ys=new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),Xs=new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),Zs={...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]])),AF:[4,5],IN:[0],IR:[5],UG:[0]};function Qs(e){let{lingua:t,regiao:n}=Ks(e),r=qs(e),i=n||(r.split(`-`)[0]===t?Js[r]:``);return{primeiro:Ys.has(i)?0:Xs.has(i)?6:i===`MV`?5:1,fimDeSemana:Zs[i]??[6,0]}}var $s={decimal:`,`,milhar:`.`};function ec(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var tc=[`B`,`KB`,`MB`,`GB`,`TB`];function nc(e,t=$s){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),tc.length-1),r=n===0?0:1;return`${ec(e/1024**n,r,r,t)} ${tc[n]}`}var rc=`\xA0`;function ic(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function ac(e,t){return`${e}${rc}${t}`}var oc=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,sc=(e,t)=>`${e}:${t}`,cc=e=>e%12||12,lc=(e,t)=>(n,r)=>`${cc(n)}:${r}${rc}${n<12?e:t}`,uc=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,dc={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:oc,entreDataEHora:`, `,hora12:lc(`AM`,`PM`),hora24:oc,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${uc(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} \u2013 ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:ic},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:lc(`AM`,`PM`),entreDataEHora:`, `,hora12:lc(`AM`,`PM`),hora24:oc,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${uc(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} \u2013 ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${rc}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:ac},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:sc,entreDataEHora:`, `,hora12:lc(`a.${rc}m.`,`p.${rc}m.`),hora24:sc,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${uc(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}\u2013${t} ${n} ${r}`}};function fc(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function pc(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var mc=e=>e===void 0||e===0||Number.isNaN(e),hc=e=>(Is(e)+6)%7,gc=class{constructor(e){this.c=e}c;decimal(e,t,n){return ec(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return ec(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return nc(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=ec(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(hc(e)+1)}inicialDe(e){return this.inicial(hc(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=pc(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return mc(e)?``:this.dataDeISO(Ss(e))}diaMes(e){if(e===void 0||e===``)return``;let t=pc(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(mc(e))return``;let t=Cs(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=fc(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=fc(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=fc(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return mc(e)?``:this.comMes(Ss(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=fc(e),[a,o,s]=fc(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} \u2013 ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(Ss(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=Ws(`semana`,t);return this.faixa(e,n)}let[n,r]=fc(Ss(t));return e===`mes`?this.mesEAno(n,r):String(n)}},_c=new Map;function vc(e){let t=qs(e),n=_c.get(t);return n===void 0&&(n=new gc(dc[t]),_c.set(t,n)),n}var yc=vc(`pt-BR`);function bc(e){return yc.tamanho(e)}function xc(e){return yc.dataHora(e)}var Sc={pt:()=>Ji(()=>import(`./pt-BR.KSNNHFU6-CaBQ1r4R.js`),[],import.meta.url),en:()=>Ji(()=>import(`./en.JTZGPPG5-PfkOqI2r.js`),[],import.meta.url),es:()=>Ji(()=>import(`./es-ES.UR632WR7-D-MYGx8n.js`),[],import.meta.url)},Cc=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,wc=(()=>{let e=new Map;return Cc.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,Cc.split(`|`).indexOf(`|`)),e})(),E={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},Tc=2097152,Ec={es:{ñ:[`n`,1]}},Dc={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},Oc={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},kc=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,Ac=`ءأؤإئا`,jc=`αβγδεζηθικλμνξοπρστυφχψω`,Mc=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),Nc=`ぁぃぅぇぉっゃゅょゎゕゖ`,Pc=`あいうえおつやゆよわかけ`,Fc=e=>e!==e.toLowerCase();function Ic(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var Lc=e=>/\p{M}/u.test(e);function Rc(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=Ec[t]??{},s=(e,t)=>e*Tc+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!Fc(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(E.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(E.Digito,65536+Ic(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(Ic(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(E.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(E.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(E.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(E.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(E.Ideograma,65536+r));continue}let f=kc.indexOf(i);if(f>=0){c(s(E.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=Ac.indexOf(t);t===`آ`?(c(s(E.Arabe,1575),0),c(s(E.Arabe,1575),Ac.indexOf(`ا`))):e>=0?c(s(E.Arabe,1575),e):c(s(E.Arabe,r));continue}let p=wc.get(t);if(p!==void 0){c(s(E.Pontuacao,p));continue}let ee=[...i.normalize(`NFKD`)],te=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,ne=ee.filter(Lc).map(e=>e.codePointAt(0)??0),m=ee.filter(e=>!Lc(e)),h=ne.reduce((e,t)=>e*1024+(t&1023),0);if(m.length===0)for(let e of ne)l(e);else m.forEach((t,n)=>{let r=n===0?h:0,i=a+te,l=zc(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function zc(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(E.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(E.Digito,65536+Ic(i))];let a=n[e];if(a!==void 0)return[t(E.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=Dc[e];if(o!==void 0)return[t(E.Latina,(o.charCodeAt(0)-97)*4)+3];let s=Oc[e];if(s!==void 0)return[...s].map(e=>t(E.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(E.Latina,4096+i)];let c=jc.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(E.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(E.Grega,4096+i)];let l=kc.indexOf(e);if(l>=0)return[t(E.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(E.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(E.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(E.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=Mc.get(i);if(a===void 0)return[t(E.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=Nc.indexOf(n);return i>=0&&(n=Pc[i]??n),[t(E.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(E.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(E.Simbolo,i)]:[t(E.Outra,i)]}var Bc=new Map;function Vc(e,t){let n=`${t.lingua}\0${+!!t.numerico}\0${e}`,r=Bc.get(n);return r===void 0&&(Bc.size>2e4&&Bc.clear(),r=Rc(e,t),Bc.set(n,r)),r}function Hc(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function Uc(e,t){return e<t?-1:+(e>t)}function Wc(e,t,n,r={}){let{lingua:i}=Ks(qs(e)),a={lingua:i,numerico:r.numerico===!0},o=Vc(t,a),s=Vc(n,a);return Hc(o.primario,s.primario)||Hc(o.secundario,s.secundario)||Hc(o.terciario,s.terciario)||Uc(t,n)}var Gc=new Set,Kc=new Map,qc,Jc=new Map,Yc=`ltr`,Xc=`en`,Zc=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;Zc&&(Yc=document.documentElement.dir||`ltr`,Xc=document.documentElement.lang||navigator.language,$c(Xc),new MutationObserver(()=>{let e=el(document.documentElement.lang||navigator.language);e===void 0?tl():e.then(tl)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function Qc(...e){for(let t of e){let e=t.$code.toLowerCase(),n=Kc.get(e);Kc.set(e,n?{...n,...t}:t),qc??=t}tl()}function $c(e){el(e)}function el(e){let t=Ks(e).lingua.toLowerCase();if(Kc.has(t))return;let n=Sc[t];if(n===void 0)return;let r=Jc.get(t);return r===void 0&&(r=n().then(e=>Qc(e.default),e=>console.error(`Kobi Kit: os r\xF3tulos de "${t}" n\xE3o chegaram.`,e)),Jc.set(t,r)),r}function tl(){Zc&&(Yc=document.documentElement.dir||`ltr`,Xc=document.documentElement.lang||navigator.language,$c(Xc));for(let e of Gc)e.requestUpdate()}function nl(e){let t=Ks(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?Kc.get(`${n}-${r}`):void 0,idioma:Kc.get(n)}}var rl=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){Gc.add(this.host),this.host.lang&&$c(this.host.lang)}hostDisconnected(){Gc.delete(this.host)}dir(){return`${this.host.dir||Yc}`.toLowerCase()}lang(){return`${this.host.lang||Xc}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=nl(r);return!!(i?.[e]??a?.[e]??(n?qc?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=nl(this.lang()),i=n?.[e]??r?.[e]??qc?.[e];return i===void 0?(console.error(`Nenhuma tradu\xE7\xE3o encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return vc(this.lang())}comparar(e,t,n){return Wc(this.lang(),e,t,n)}};Qc(xs);var il=xs,al,ol=({a:class extends rl{static#e=al=()=>(Qc(il),this)}}.a,al());Qc(bs);var sl=y`
  :host {
    display: inline-flex;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: max(12px, 0.75em);
    font-weight: var(--kk-font-weight-semibold);
    letter-spacing: var(--kk-letter-spacing-normal);
    line-height: 1;
    border-radius: var(--kk-border-radius-small);
    border: solid 1px var(--kk-color-neutral-0);
    white-space: nowrap;
    padding: 0.35em 0.6em;
    user-select: none;
    -webkit-user-select: none;
    cursor: inherit;
  }

  /* A cor é a do tema (styles/tema.styles.ts): uma regra para todos os papéis. */
  .badge {
    background-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* Modificador pill */
  .badge--pill {
    border-radius: var(--kk-border-radius-pill);
  }

  /* Modificador pulse */
  .badge--pulse {
    --kk-badge-pulse-color: var(--kk-tema-bg);
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 var(--kk-badge-pulse-color);
    }
    70% {
      box-shadow: 0 0 0 0.5rem transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }
`,cl=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function ll(e){return typeof e==`string`&&cl.includes(e)}function ul(e,t){if(ll(e))return e;if(ll(t))return t}var dl=y`
  :host([tema='primary']),
  .tema--primary {
    --kk-tema-bg: var(--kk-primary-bg);
    --kk-tema-bg-subtle: var(--kk-primary-bg-subtle);
    --kk-tema-bg-muted: var(--kk-primary-bg-muted);
    --kk-tema-fg: var(--kk-primary-fg);
    --kk-tema-fg-emphasis: var(--kk-primary-fg-emphasis);
    --kk-tema-contrast: var(--kk-primary-contrast);
    --kk-tema-border: var(--kk-primary-border);
  }

  :host([tema='accent']),
  .tema--accent {
    --kk-tema-bg: var(--kk-accent-bg);
    --kk-tema-bg-subtle: var(--kk-accent-bg-subtle);
    --kk-tema-bg-muted: var(--kk-accent-bg-muted);
    --kk-tema-fg: var(--kk-accent-fg);
    --kk-tema-fg-emphasis: var(--kk-accent-fg-emphasis);
    --kk-tema-contrast: var(--kk-accent-contrast);
    --kk-tema-border: var(--kk-accent-border);
  }

  :host([tema='success']),
  .tema--success {
    --kk-tema-bg: var(--kk-success-bg);
    --kk-tema-bg-subtle: var(--kk-success-bg-subtle);
    --kk-tema-bg-muted: var(--kk-success-bg-muted);
    --kk-tema-fg: var(--kk-success-fg);
    --kk-tema-fg-emphasis: var(--kk-success-fg-emphasis);
    --kk-tema-contrast: var(--kk-success-contrast);
    --kk-tema-border: var(--kk-success-border);
  }

  :host([tema='warning']),
  .tema--warning {
    --kk-tema-bg: var(--kk-warning-bg);
    --kk-tema-bg-subtle: var(--kk-warning-bg-subtle);
    --kk-tema-bg-muted: var(--kk-warning-bg-muted);
    --kk-tema-fg: var(--kk-warning-fg);
    --kk-tema-fg-emphasis: var(--kk-warning-fg-emphasis);
    --kk-tema-contrast: var(--kk-warning-contrast);
    --kk-tema-border: var(--kk-warning-border);
  }

  :host([tema='danger']),
  .tema--danger {
    --kk-tema-bg: var(--kk-danger-bg);
    --kk-tema-bg-subtle: var(--kk-danger-bg-subtle);
    --kk-tema-bg-muted: var(--kk-danger-bg-muted);
    --kk-tema-fg: var(--kk-danger-fg);
    --kk-tema-fg-emphasis: var(--kk-danger-fg-emphasis);
    --kk-tema-contrast: var(--kk-danger-contrast);
    --kk-tema-border: var(--kk-danger-border);
  }

  :host([tema='info']),
  .tema--info {
    --kk-tema-bg: var(--kk-info-bg);
    --kk-tema-bg-subtle: var(--kk-info-bg-subtle);
    --kk-tema-bg-muted: var(--kk-info-bg-muted);
    --kk-tema-fg: var(--kk-info-fg);
    --kk-tema-fg-emphasis: var(--kk-info-fg-emphasis);
    --kk-tema-contrast: var(--kk-info-contrast);
    --kk-tema-border: var(--kk-info-border);
  }

  :host([tema='inverse']),
  .tema--inverse {
    --kk-tema-bg: var(--kk-inverse-bg);
    --kk-tema-bg-subtle: var(--kk-inverse-bg-subtle);
    --kk-tema-bg-muted: var(--kk-inverse-bg-muted);
    --kk-tema-fg: var(--kk-inverse-fg);
    --kk-tema-fg-emphasis: var(--kk-inverse-fg-emphasis);
    --kk-tema-contrast: var(--kk-inverse-contrast);
    --kk-tema-border: var(--kk-inverse-border);
  }

  :host([tema='secondary']),
  .tema--secondary {
    --kk-tema-bg: var(--kk-secondary-bg);
    --kk-tema-bg-subtle: var(--kk-secondary-bg-subtle);
    --kk-tema-bg-muted: var(--kk-secondary-bg-muted);
    --kk-tema-fg: var(--kk-secondary-fg);
    --kk-tema-fg-emphasis: var(--kk-secondary-fg-emphasis);
    --kk-tema-contrast: var(--kk-secondary-contrast);
    --kk-tema-border: var(--kk-secondary-border);
  }

  :host([tema='neutral']),
  .tema--neutral {
    --kk-tema-bg: var(--kk-neutral-bg);
    --kk-tema-bg-subtle: var(--kk-neutral-bg-subtle);
    --kk-tema-bg-muted: var(--kk-neutral-bg-muted);
    --kk-tema-fg: var(--kk-neutral-fg);
    --kk-tema-fg-emphasis: var(--kk-neutral-fg-emphasis);
    --kk-tema-contrast: var(--kk-neutral-contrast);
    --kk-tema-border: var(--kk-neutral-border);
  }
`,fl={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},pl=e=>(...t)=>({_$litDirective$:e,values:t}),ml=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},D=pl(class extends ml{constructor(e){if(super(e),e.type!==fl.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return rt}}),hl=y`
  @layer kobi.components {
    :host {
      box-sizing: border-box;
    }

    :host *,
    :host *::before,
    :host *::after {
      box-sizing: inherit;
    }

    [hidden] {
      display: none !important;
    }
  }
`,gl={attribute:!0,type:String,converter:Me,reflect:!1,hasChanged:Ne},_l=(e=gl,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function O(e){return(t,n)=>typeof n==`object`?_l(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function k(e){return O({...e,state:!0,attribute:!1})}var vl=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function yl(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return vl(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return vl(n,r,{get(){return a(this)}})}}var bl=new WeakMap,xl=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=bl.get(this);r?r.push(t):bl.set(this,[t])})};function Sl(e,t,n){let r=bl.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||Me,c=(typeof s==`function`?s:s?.fromAttribute??Me.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var Cl=new WeakMap;function wl(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=Cl.get(this);i?i.push(t):Cl.set(this,[t])})}}function Tl(e,t){let n=Cl.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var El=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function Dl(e){return{...Object.fromEntries(El.map(t=>[t,e[t]===!0])),valid:!El.some(t=>e[t])}}var Ol=class{states=void 0;#e;#t=Dl({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=Dl(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function kl(e){return typeof e.attachInternals==`function`?e.attachInternals():new Ol(e)}var Al,jl,Ml,Nl,Pl,Fl,Il,A=class extends (Ml=bt,jl=[O()],Al=[O()],Ml){constructor(){super(),_(this,`_internals`),v(this,Pl,h(Nl,8,this)),h(Nl,11,this),v(this,Fl,h(Nl,12,this)),h(Nl,15,this),v(this,Il,!1),_(this,`initialReflectedProperties`,new Map),this._internals=kl(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ae(this,Il)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),oe(this,Il,!0)),Sl(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){Tl(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};Nl=p(Ml),Pl=new WeakMap,Fl=new WeakMap,Il=new WeakMap,g(Nl,4,`dir`,jl,A,Pl),g(Nl,4,`lang`,Al,A,Fl),m(Nl,A),_(A,`version`,`0.0.0`),_(A,`dependencies`,{});var Ll,Rl,zl,Bl,Vl,Hl,Ul,Wl,Gl,Kl,ql=class extends (Vl=A,Bl=[O({reflect:!0})],zl=[O({reflect:!0})],Rl=[O({type:Boolean,reflect:!0})],Ll=[O({type:Boolean,reflect:!0})],Vl){constructor(){super(...arguments),v(this,Ul,h(Hl,8,this,``)),h(Hl,11,this),v(this,Wl,h(Hl,12,this,`primary`)),h(Hl,15,this),v(this,Gl,h(Hl,16,this,!1)),h(Hl,19,this),v(this,Kl,h(Hl,20,this,!1)),h(Hl,23,this)}render(){return b`
      <span
        part="base"
        class=${D({badge:!0,[`tema--${ul(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};Hl=p(Vl),Ul=new WeakMap,Wl=new WeakMap,Gl=new WeakMap,Kl=new WeakMap,g(Hl,4,`tema`,Bl,ql,Ul),g(Hl,4,`variant`,zl,ql,Wl),g(Hl,4,`pill`,Rl,ql,Gl),g(Hl,4,`pulse`,Ll,ql,Kl),m(Hl,ql),_(ql,`styles`,[hl,dl,sl]);var Jl=y`
  :host {
    --kk-about-logo-size: 6rem;

    display: block;
  }

  h2 {
    margin: 0;
  }

  /* ── A capa ─────────────────────────────────────────────────────────────── */

  .cover {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--kk-spacing-x-small);
    padding: var(--kk-spacing-large) var(--kk-spacing-medium);
    border-radius: var(--kk-border-radius-large);
    background-color: var(--kk-color-neutral-100);
    text-align: center;
  }

  /* A medida é pela largura: a figura de um mascote é mais alta do que larga. */
  .cover__logo,
  ::slotted([slot='logo']) {
    inline-size: var(--kk-about-logo-size);
    block-size: auto;
  }

  .cover__name {
    font-size: var(--kk-font-size-x-large);
    font-weight: var(--kk-font-weight-semibold);
  }

  .cover__tagline {
    max-inline-size: 34rem;
    margin: 0;
    line-height: var(--kk-line-height-loose);
  }

  /* ── Os selos e os recursos ─────────────────────────────────────────────── */

  .badges {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--kk-spacing-2x-small);
    margin-block: var(--kk-spacing-medium);
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: var(--kk-spacing-3x-small);
    padding: var(--kk-spacing-3x-small) var(--kk-spacing-x-small);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-pill);
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
  }

  .section {
    margin-block: var(--kk-spacing-large) var(--kk-spacing-x-small);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-semibold);
  }

  /* Duas colunas mesmo no telefone: são cartões curtos, e uma coluna só alongaria a lista. */
  .features {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--kk-spacing-x-small);
  }

  .feature {
    display: flex;
    flex-direction: column;
    gap: var(--kk-spacing-3x-small);
    padding: var(--kk-spacing-small);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-large);
  }

  /* A cor da área misturada ao texto: o ícone passa no contraste nos dois temas. */
  .feature__icon {
    font-size: var(--kk-font-size-x-large);
    color: color-mix(in oklab, var(--kk-about-feature-color) 70%, var(--kk-color-neutral-1000));
  }

  .feature__title {
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-semibold);
  }

  .feature__text {
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-x-small);
  }

  /* ── Os avisos ──────────────────────────────────────────────────────────── */

  .notice {
    display: flex;
    gap: var(--kk-spacing-small);
    margin-block-start: var(--kk-spacing-large);
    padding: var(--kk-spacing-medium);
    border-radius: var(--kk-border-radius-large);
    background-color: var(--kk-color-neutral-100);
  }

  .notice--button {
    align-items: center;
    inline-size: 100%;
    border: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .notice--button:focus-visible,
  .row:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .notice__icon {
    flex: none;
    font-size: var(--kk-font-size-2x-large);
    color: var(--kk-primary-fg);
  }

  .notice__body p {
    margin-block: var(--kk-spacing-3x-small) 0;
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
  }

  /* ── As linhas (ações e documentos) ─────────────────────────────────────── */

  .rows {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-large);
  }

  .actions {
    margin-block-start: var(--kk-spacing-large);
  }

  .row {
    display: flex;
    align-items: center;
    gap: var(--kk-spacing-small);
    inline-size: 100%;
    min-block-size: 3rem;
    padding: var(--kk-spacing-x-small) var(--kk-spacing-medium);
    border: none;
    border-block-end: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .row:last-child {
    border-block-end: none;
  }

  @media (hover: hover) {
    .row:hover {
      background-color: var(--kk-color-neutral-50);
    }
  }

  .row__icon {
    flex: none;
    font-size: var(--kk-font-size-large);
    color: var(--kk-primary-fg);
  }

  .row__label {
    flex: 1;
  }

  .row__arrow {
    flex: none;
    margin-inline-start: auto;
    color: var(--kk-color-text-muted);
  }

  .row--danger,
  .row--danger .row__icon {
    color: var(--kk-danger-fg);
  }

  /* ── O pé ───────────────────────────────────────────────────────────────── */

  .legal,
  .contact {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--kk-spacing-3x-small);
    margin-block: var(--kk-spacing-large) 0;
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
    text-align: center;
  }

  .contact {
    margin-block-start: var(--kk-spacing-x-small);
  }

  .contact a {
    color: var(--kk-primary-fg);
  }

  /* ── O documento ────────────────────────────────────────────────────────── */

  .doc {
    line-height: var(--kk-line-height-loose);
  }

  .doc__subtitle {
    margin-block: 0 var(--kk-spacing-large);
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
  }

  .doc__heading {
    margin-block: var(--kk-spacing-large) var(--kk-spacing-x-small);
    font-size: var(--kk-font-size-large);
    font-weight: var(--kk-font-weight-semibold);
  }

  .doc p {
    margin-block: 0 var(--kk-spacing-small);
  }

  .doc__list {
    margin-block: 0 var(--kk-spacing-small);
    padding-inline-start: var(--kk-spacing-large);
  }

  .doc__list li {
    margin-block-end: var(--kk-spacing-2x-small);
  }

  .doc__definitions {
    margin: 0;
  }

  .doc__definition {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kk-spacing-3x-small);
    padding-block: var(--kk-spacing-2x-small);
    border-block-end: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
  }

  .doc__definition:last-child {
    border-block-end: 0;
  }

  .doc__definition dt {
    min-inline-size: 10rem;
    font-weight: var(--kk-font-weight-semibold);
  }

  .doc__definition dd {
    flex: 1;
    min-inline-size: 12rem;
    margin: 0;
    color: var(--kk-color-text-muted);
  }

  /* A tabela e o texto de licença rolam sozinhos: a página nunca rola na horizontal. */
  .doc__scroll {
    overflow-x: auto;
    margin-block-end: var(--kk-spacing-small);
  }

  .doc__table {
    inline-size: 100%;
    border-collapse: collapse;
    font-size: var(--kk-font-size-small);
  }

  .doc__table th,
  .doc__table td {
    padding: var(--kk-spacing-2x-small) var(--kk-spacing-x-small);
    border-block-end: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    text-align: start;
    vertical-align: top;
  }

  .doc__table th {
    color: var(--kk-color-text-muted);
    font-weight: var(--kk-font-weight-semibold);
  }

  .doc__code {
    overflow-x: auto;
    margin-block: 0 var(--kk-spacing-medium);
    padding: var(--kk-spacing-small);
    border-radius: var(--kk-border-radius-medium);
    background-color: var(--kk-color-neutral-100);
    font-family: var(--kk-font-mono);
    font-size: var(--kk-font-size-x-small);
    line-height: var(--kk-line-height-normal);
    white-space: pre-wrap;
  }

  .doc__see {
    margin-block-start: var(--kk-spacing-large);
  }
`,Yl=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},{I:Xl}=_t,Zl=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,Ql=e=>e.strings===void 0,$l={},eu=(e,t=$l)=>e._$AH=t,tu=y`
  :host {
    display: inline-block;
    width: 1em;
    height: 1em;
    box-sizing: content-box !important;
  }

  svg {
    display: block;
    height: 100%;
    width: 100%;
  }
`,nu={name:`default`,resolver:(e,t)=>a(`assets/icons/${t}/${e}.svg`)},ru=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>a(`assets/${e}/${t}.svg`)})),iu={caret:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M6 9l6 6l6 -6" /> </svg>
  `,"chevron-down":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M6 9l6 6l6 -6" /> </svg>
  `,"chevron-left":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M15 6l-6 6l6 6" /> </svg>
  `,"chevron-right":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M9 6l6 6l-6 6" /> </svg>
  `,calendar:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12" /> <path d="M16 3v4" /> <path d="M8 3v4" /> <path d="M4 11h16" /> <path d="M11 15h1" /> <path d="M12 15v3" /> </svg>
  `,copy:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666" /> <path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1" /> </svg>
  `,eye:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" /> </svg>
  `,"eye-off":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828" /> <path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87" /> <path d="M3 3l18 18" /> </svg>
  `,"color-picker":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M11 7l6 6" /> <path d="M4 16l11.7 -11.7a1 1 0 0 1 1.4 0l2.6 2.6a1 1 0 0 1 0 1.4l-11.7 11.7h-4v-4" /> </svg>
  `,menu:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 6l16 0" /> <path d="M4 12l16 0" /> <path d="M4 18l16 0" /> </svg>
  `,"grip-vertical":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> </svg>
  `,user:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M12 2a5 5 0 1 1 -5 5l.005 -.217a5 5 0 0 1 4.995 -4.783z" /> <path d="M14 14a5 5 0 0 1 5 5v1a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-1a5 5 0 0 1 5 -5h4z" /> </svg>
  `,"player-play":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" /> </svg>
  `,"player-pause":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M9 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" /> <path d="M17 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" /> </svg>
  `,star:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z" /> </svg>
  `,x:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M18 6l-12 12" /> <path d="M6 6l12 12" /> </svg>
  `,"circle-x":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-6.489 5.8a1 1 0 0 0 -1.218 1.567l1.292 1.293l-1.292 1.293l-.083 .094a1 1 0 0 0 1.497 1.32l1.293 -1.292l1.293 1.292l.094 .083a1 1 0 0 0 1.32 -1.497l-1.292 -1.293l1.292 -1.293l.083 -.094a1 1 0 0 0 -1.497 -1.32l-1.293 1.292l-1.293 -1.292l-.094 -.083z" /> </svg>
  `,check:`
    <svg part="checked-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor">
          <g transform="translate(3.428571, 3.428571)">
            <path d="M0,5.71428571 L3.42857143,9.14285714"></path>
            <path d="M9.14285714,0 L3.42857143,9.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,indeterminate:`
    <svg part="indeterminate-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor" stroke-width="2">
          <g transform="translate(2.285714, 6.857143)">
            <path d="M10.2857143,1.14285714 L1.14285714,1.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,radio:`
    <svg part="checked-icon" class="radio__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g fill="currentColor">
          <circle cx="8" cy="8" r="3.42857143"></circle>
        </g>
      </g>
    </svg>
  `},au=[nu,{name:`system`,resolver:e=>e in iu?`data:image/svg+xml,${encodeURIComponent(iu[e])}`:``},...ru],ou=[];function su(e){ou.push(e)}function cu(e){ou=ou.filter(t=>t!==e)}function lu(e){return au.find(t=>t.name===e)}var uu=Symbol(),du=Symbol(),fu,pu=new Map,mu,hu,gu,_u,vu,yu,bu,xu,Su,Cu,wu,Tu,Eu,Du,Ou,ku,Au=class extends (Su=A,xu=[k()],bu=[O({reflect:!0})],yu=[O()],vu=[O()],_u=[O({reflect:!0})],gu=[O({reflect:!0})],hu=[wl(`label`)],mu=[wl([`name`,`src`,`library`,`variant`])],Su){constructor(){super(...arguments),h(Cu,5,this),_(this,`initialRender`,!1),v(this,wu,h(Cu,8,this,null)),h(Cu,11,this),v(this,Tu,h(Cu,12,this)),h(Cu,15,this),v(this,Eu,h(Cu,16,this)),h(Cu,19,this),v(this,Du,h(Cu,20,this,``)),h(Cu,23,this),v(this,Ou,h(Cu,24,this,`default`)),h(Cu,27,this),v(this,ku,h(Cu,28,this,`outline`)),h(Cu,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=b`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(n=await fetch(e,{mode:`cors`}),!n.ok)return n.status===410?uu:du}catch{return du}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return uu;fu||=new DOMParser;let r=fu.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):uu}catch{return uu}}connectedCallback(){super.connectedCallback(),su(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),cu(this)}getIconSource(){let e=lu(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?lu(this.library):void 0;if(!e){this.svg=null;return}let r=pu.get(e);if(r||(r=this.resolveIcon(e,n),pu.set(e,r)),!this.initialRender)return;let i=await r;if(i===du&&pu.delete(e),e===this.getIconSource().url){if(Zl(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case du:case uu:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};Cu=p(Su),wu=new WeakMap,Tu=new WeakMap,Eu=new WeakMap,Du=new WeakMap,Ou=new WeakMap,ku=new WeakMap,g(Cu,4,`svg`,xu,Au,wu),g(Cu,4,`name`,bu,Au,Tu),g(Cu,4,`src`,yu,Au,Eu),g(Cu,4,`label`,vu,Au,Du),g(Cu,4,`library`,_u,Au,Ou),g(Cu,4,`variant`,gu,Au,ku),g(Cu,1,`handleLabelChange`,hu,Au),g(Cu,1,`setIcon`,mu,Au),m(Cu,Au),_(Au,`styles`,[hl,tu]);var ju,Mu,Nu,Pu,Fu,Iu,Lu,Ru,zu,Bu,Vu,Hu,Uu,Wu,Gu,Ku,j,qu,Ju,Yu,Xu,Zu,Qu,$u,ed,td,nd,rd,id,ad,od,sd,cd=class extends (Ku=A,Gu=[O()],Wu=[O()],Uu=[O()],Hu=[O()],Vu=[O()],Bu=[O()],zu=[O()],Ru=[O()],Lu=[O({attribute:`features-label`})],Iu=[O({attribute:!1})],Fu=[O({attribute:!1})],Pu=[O({attribute:!1})],Nu=[O({attribute:!1})],Mu=[O({attribute:!1})],ju=[O({attribute:!1})],Ku){constructor(){super(...arguments),_(this,`localize`,new ol(this)),_(this,`hasSlotController`,new Yl(this,`logo`,`name`)),v(this,qu,h(j,8,this,``)),h(j,11,this),v(this,Ju,h(j,12,this,``)),h(j,15,this),v(this,Yu,h(j,16,this,``)),h(j,19,this),v(this,Xu,h(j,20,this,``)),h(j,23,this),v(this,Zu,h(j,24,this,``)),h(j,27,this),v(this,Qu,h(j,28,this,``)),h(j,31,this),v(this,$u,h(j,32,this,``)),h(j,35,this),v(this,ed,h(j,36,this,``)),h(j,39,this),v(this,td,h(j,40,this,``)),h(j,43,this),v(this,nd,h(j,44,this,[])),h(j,47,this),v(this,rd,h(j,48,this,[])),h(j,51,this),v(this,id,h(j,52,this,[])),h(j,55,this),v(this,ad,h(j,56,this,[])),h(j,59,this),v(this,od,h(j,60,this,[])),h(j,63,this),v(this,sd,h(j,64,this,null)),h(j,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return b`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
      library="system"></kk-icon>`}linhaDeDocumento(e){return b`<button class="row" type="button" data-document=${e.id} @click=${()=>this.escolher(`document`,e.id)}>
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.title}</span>
      ${this.seta()}
    </button>`}trechos(e){return b`${e.map(e=>e.strong===!0?b`<strong>${e.text}</strong>`:e.text)}`}bloco(e){switch(e.type){case`heading`:return b`<h2 class="doc__heading">${e.text}</h2>`;case`paragraph`:return b`<p>${this.trechos(e.parts)}</p>`;case`list`:return b`<ul class="doc__list">${e.items.map(e=>b`<li>${this.trechos(e)}</li>`)}</ul>`;case`definitions`:return b`<dl class="doc__definitions">
          ${e.items.map(e=>b`<div class="doc__definition">
              <dt>${e.term}</dt>
              <dd>${e.text}</dd>
            </div>`)}
        </dl>`;case`table`:return b`<div class="doc__scroll">
          <table class="doc__table">
            <thead>
              <tr>${e.columns.map(e=>b`<th>${e}</th>`)}</tr>
            </thead>
            <tbody>
              ${e.rows.map(e=>b`<tr>${e.map(e=>b`<td>${e}</td>`)}</tr>`)}
            </tbody>
          </table>
        </div>`;case`code`:return b`<pre class="doc__code">${e.text}</pre>`;case`see`:{let t=e.documents.map(e=>this.documents.find(t=>t.id===e)).filter(e=>e!==void 0);return t.length===0?x:b`<nav class="doc__see" aria-label=${this.localize.term(`aboutSeeAlso`)}>
          <h2 class="doc__heading">${this.localize.term(`aboutSeeAlso`)}</h2>
          <div class="rows">${t.map(e=>this.linhaDeDocumento(e))}</div>
        </nav>`}}}renderDocumento(e){return b`<article part="document" class="doc">
      ${e.subtitle===``?x:b`<p class="doc__subtitle">${e.subtitle}</p>`}
      ${e.blocks.map(e=>this.bloco(e))}
    </article>`}renderCapa(){return b`<section part="cover" class="cover">
      ${this.logo!==``||this.hasSlotController.test(`logo`)?b`<slot name="logo"><img class="cover__logo" src=${this.logo} alt="" /></slot>`:x}
      <h2 class="cover__name"><slot name="name">${this.name}</slot></h2>
      ${this.version===``?x:b`<kk-badge class="cover__version" variant="primary" pill>${this.localize.term(`aboutVersion`,this.version)}</kk-badge>`}
      ${this.tagline===``?x:b`<p class="cover__tagline">${this.tagline}</p>`}
    </section>`}renderAviso(e){let t=b`<kk-icon class="notice__icon" name=${e.icon}></kk-icon>
      <div class="notice__body">
        <strong>${e.title}</strong>
        <p>${e.text}</p>
      </div>`,n=e.id;return n===void 0?b`<div class="notice">${t}</div>`:b`<button class="notice notice--button" type="button" data-notice=${n} @click=${()=>this.escolher(`notice`,n)}>
          ${t} ${this.seta()}
        </button>`}renderAcao(e){return b`<button
      class=${e.danger===!0?`row row--danger`:`row`}
      type="button"
      data-action=${e.id}
      @click=${()=>this.escolher(`action`,e.id)}
    >
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.label}</span>
      ${e.badge===void 0?x:b`<kk-badge variant=${e.badge.variant} pill>${e.badge.label}</kk-badge>`}
      ${this.seta()}
    </button>`}renderLegal(){return this.author===``?x:b`<p part="legal" class="legal">© ${[this.year,this.author].filter(e=>e!==``).join(` `)}. ${this.license===``?this.localize.term(`aboutAllRightsReserved`):this.license}</p>`}render(){return this.document===null?b`
      ${this.renderCapa()}
      ${this.badges.length===0?x:b`<div part="badges" class="badges">
            ${this.badges.map(e=>b`<span class="badge"><kk-icon name=${e.icon}></kk-icon>${e.label}</span>`)}
          </div>`}
      ${this.features.length===0?x:b`${this.featuresLabel===``?x:b`<h2 class="section">${this.featuresLabel}</h2>`}
            <div part="features" class="features">
              ${this.features.map(e=>b`<div class="feature" style="--kk-about-feature-color: ${e.color}">
                  <kk-icon class="feature__icon" name=${e.icon}></kk-icon>
                  <span class="feature__title">${e.title}</span>
                  <span class="feature__text">${e.text}</span>
                </div>`)}
            </div>`}
      ${this.notices.map(e=>this.renderAviso(e))}
      <slot></slot>
      ${this.actions.length===0?x:b`<div part="actions" class="rows actions">${this.actions.map(e=>this.renderAcao(e))}</div>`}
      ${this.documents.length===0?x:b`<h2 class="section">${this.localize.term(`aboutDocuments`)}</h2>
            <div part="documents" class="rows">${this.documents.map(e=>this.linhaDeDocumento(e))}</div>`}
      ${this.renderLegal()}
      ${this.email===``?x:b`<p class="contact">
            <kk-icon name="mail"></kk-icon>
            ${this.localize.term(`aboutContact`)}
            <a href=${`mailto:${this.email}`}>${this.email}</a>
          </p>`}
      <slot name="footer"></slot>
    `:this.renderDocumento(this.document)}};j=p(Ku),qu=new WeakMap,Ju=new WeakMap,Yu=new WeakMap,Xu=new WeakMap,Zu=new WeakMap,Qu=new WeakMap,$u=new WeakMap,ed=new WeakMap,td=new WeakMap,nd=new WeakMap,rd=new WeakMap,id=new WeakMap,ad=new WeakMap,od=new WeakMap,sd=new WeakMap,g(j,4,`name`,Gu,cd,qu),g(j,4,`version`,Wu,cd,Ju),g(j,4,`tagline`,Uu,cd,Yu),g(j,4,`logo`,Hu,cd,Xu),g(j,4,`author`,Vu,cd,Zu),g(j,4,`year`,Bu,cd,Qu),g(j,4,`license`,zu,cd,$u),g(j,4,`email`,Ru,cd,ed),g(j,4,`featuresLabel`,Lu,cd,td),g(j,4,`badges`,Iu,cd,nd),g(j,4,`features`,Fu,cd,rd),g(j,4,`notices`,Pu,cd,id),g(j,4,`actions`,Nu,cd,ad),g(j,4,`documents`,Mu,cd,od),g(j,4,`document`,ju,cd,sd),m(j,cd),_(cd,`styles`,[hl,Jl]),_(cd,`dependencies`,{"kk-badge":ql,"kk-icon":Au}),cd.define(`kk-about`);var ld=e=>{let{activeElement:t}=document;t&&e.contains(t)&&document.activeElement?.blur()};function ud(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}var dd=y`
  :host {
    display: inline-block;
    color: var(--kk-color-neutral-600);
    font-size: x-medium;
  }

  .icon-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    background: none;
    border: none;
    border-radius: var(--kk-border-radius-medium);
    font-size: inherit;
    color: inherit;
    padding: var(--kk-spacing-x-small);
    cursor: pointer;
    transition: var(--kk-transition-x-fast) color;
    -webkit-appearance: none;
  }

  .icon-button:hover:not(.icon-button--disabled),
  .icon-button:focus-visible:not(.icon-button--disabled) {
    color: var(--kk-primary-fg);
  }

  .icon-button:active:not(.icon-button--disabled) {
    color: var(--kk-primary-fg);
  }

  .icon-button:focus {
    outline: none;
  }

  .icon-button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .icon-button:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .icon-button__icon {
    pointer-events: none;
  }
`,fd=Symbol.for(``),pd=e=>{if(e?.r===fd)return e?._$litStatic$},md=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:fd}),hd=new Map,gd=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=pd(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=hd.get(e))===void 0&&(o.raw=o,hd.set(e,t=o)),n=s}return e(t,...n)})(b),_d={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},vd=new WeakMap,yd=new WeakMap,bd=new WeakMap,xd=new WeakSet,Sd=new WeakMap,Cd=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),Sd.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),Sd.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,vd.has(this.form)?vd.get(this.form).add(this.host):vd.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),yd.has(this.form)||(yd.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),bd.has(this.form)||(bd.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=vd.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),yd.has(this.form)&&(this.form.reportValidity=yd.get(this.form),yd.delete(this.form)),bd.has(this.form)&&(this.form.checkValidity=bd.get(this.form),bd.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&vd.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),Sd.set(this.host,[])};handleInteraction=e=>{let t=Sd.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>{if(this.form&&!this.form.noValidate){let e=this.form.querySelectorAll(`*`);for(let t of e)if(typeof t.checkValidity==`function`&&!t.checkValidity())return!1}return!0};reportFormValidity=()=>{if(this.form&&!this.form.noValidate){let e=this.form.querySelectorAll(`*`);for(let t of e)if(typeof t.reportValidity==`function`&&!t.reportValidity())return!1}return!0};setUserInteracted(e,t){t?xd.add(e):xd.delete(e),e.requestUpdate()}doAction(e,t){this.form&&Td(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!xd.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},wd=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function Td(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var Ed,Dd,Od,kd,Ad,jd,Md,Nd,Pd,Fd,Id,Ld,Rd,zd,M,Bd,Vd,Hd,Ud,Wd,Gd,Kd,qd,Jd,Yd,Xd,Zd,Qd,$d=class extends (zd=A,Rd=[yl(`.icon-button`)],Ld=[k()],Id=[O()],Fd=[O()],Pd=[O()],Nd=[O()],Md=[O()],jd=[O()],Ad=[O()],kd=[O()],Od=[O({type:Boolean,reflect:!0})],Dd=[O()],Ed=[O({reflect:!0})],zd){constructor(){super(...arguments),v(this,Bd,h(M,8,this)),h(M,11,this),v(this,Vd,h(M,12,this,!1)),h(M,15,this),v(this,Hd,h(M,16,this)),h(M,19,this),v(this,Ud,h(M,20,this)),h(M,23,this),v(this,Wd,h(M,24,this,`outline`)),h(M,27,this),v(this,Gd,h(M,28,this)),h(M,31,this),v(this,Kd,h(M,32,this)),h(M,35,this),v(this,qd,h(M,36,this)),h(M,39,this),v(this,Jd,h(M,40,this)),h(M,43,this),v(this,Yd,h(M,44,this,``)),h(M,47,this),v(this,Xd,h(M,48,this,!1)),h(M,51,this),v(this,Zd,h(M,52,this,`button`)),h(M,55,this),v(this,Qd,h(M,56,this)),h(M,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&Td(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?md`a`:md`button`;return gd`
      <${t}
        part="base"
        class=${D({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${T(e?void 0:this.disabled)}
        type=${T(e?void 0:this.type)}
        href=${T(e?this.href:void 0)}
        target=${T(e?this.target:void 0)}
        download=${T(e?this.download:void 0)}
        rel=${T(e&&this.target?`noreferrer noopener`:void 0)}
        role=${T(e?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        aria-label="${this.label}"
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <kk-icon
          class="icon-button__icon"
          name=${T(this.name)}
          library=${T(this.library)}
          variant=${this.variant}
          src=${T(this.src)}
          aria-hidden="true"
        ></kk-icon>
      </${t}>
    `}};M=p(zd),Bd=new WeakMap,Vd=new WeakMap,Hd=new WeakMap,Ud=new WeakMap,Wd=new WeakMap,Gd=new WeakMap,Kd=new WeakMap,qd=new WeakMap,Jd=new WeakMap,Yd=new WeakMap,Xd=new WeakMap,Zd=new WeakMap,Qd=new WeakMap,g(M,4,`button`,Rd,$d,Bd),g(M,4,`hasFocus`,Ld,$d,Vd),g(M,4,`name`,Id,$d,Hd),g(M,4,`library`,Fd,$d,Ud),g(M,4,`variant`,Pd,$d,Wd),g(M,4,`src`,Nd,$d,Gd),g(M,4,`href`,Md,$d,Kd),g(M,4,`target`,jd,$d,qd),g(M,4,`download`,Ad,$d,Jd),g(M,4,`label`,kd,$d,Yd),g(M,4,`disabled`,Od,$d,Xd),g(M,4,`type`,Dd,$d,Zd),g(M,4,`form`,Ed,$d,Qd),m(M,$d),_($d,`styles`,[hl,dd]),_($d,`dependencies`,{"kk-icon":Au});var ef=y`
  :host {
    display: contents;

    /* A margem zera aqui, e a parte base a herda de quem usa. */
    margin: 0;

    /*
     * **A tinta é chapada, e a barra é lateral.** Foi o desenho pedido nas quatro
     * referências de packages/kit/referencias/: um bloco de aviso é lido de
     * relance, e um véu que desbota tira do corpo justamente a cor que diz de que
     * tipo de aviso se trata — a metade de baixo de um alerta longo ficava igual à
     * de um alerta de outra variante. A barra à esquerda corre a altura inteira e
     * responde a mesma pergunta sem depender de o topo estar visível.
     *
     * O kk-card e o kk-stat continuam com a faixa no topo e o véu que desce: lá o
     * conteúdo é painel, não aviso, e o degradê é o que separa o cabeçalho do
     * corpo. É por isso que a força da tinta ainda vem do tema — o
     * --kk-tint-strength é o mesmo dos três — e só o alcance saiu: sem degradê
     * não há até onde descer.
     */
    --kk-alert-tint-strength: var(--kk-tint-strength);
  }

  .alert {
    /*
     * A cor do tema (styles/tema.styles.ts), ou a que o app der em
     * --kk-alert-accent-color: a barra, o ícone, a contagem regressiva e a tinta
     * saem dela só, e seguem juntos por construção.
     */
    --_acento: var(--kk-alert-accent-color, var(--kk-tema-bg));

    /*
     * A mistura é com o fundo do painel, e não com transparent: chapada, ela é
     * uma cor só, e uma cor com alfa por cima de um fundo que já pode ser
     * translúcido (o alerta flutuante empilhado) mudaria de tom conforme o que
     * estivesse atrás dele.
     */
    --kk-alert-tint-color: color-mix(
      in oklab,
      var(--_acento) var(--kk-alert-tint-strength),
      var(--kk-panel-background-color)
    );

    position: relative;
    display: flex;
    align-items: stretch;
    background-color: var(--kk-alert-tint-color);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-inline-start-width: calc(var(--kk-panel-border-width) * 3);
    border-inline-start-color: var(--_acento);
    border-radius: var(--kk-border-radius-medium);
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-normal);
    line-height: 1.6;
    color: var(--kk-color-neutral-700);
    margin: inherit;
    overflow: hidden;

    /*
     * Abrir e fechar é CSS: opacidade e escala, com o display saindo de none pelo
     * allow-discrete — ele entra no começo ao abrir e só sai no FIM ao fechar — e o
     * @starting-style dando o ponto de partida. Ele vale também para o PRIMEIRO desenho,
     * e é isso que a classe alert--transicao segura: um <kk-alert open> nasceria a 80 % e
     * cresceria à vista — e o botão de fechar andaria debaixo de quem já foi clicá-lo. Ela
     * só entra depois do primeiro desenho, na primeira troca de open. Quem espera o fim é
     * o componente, pelo getAnimations().
     */
    opacity: 1;
    scale: 1;
    transition:
      opacity var(--kk-alert-transition, var(--kk-transition-medium)) ease,
      scale var(--kk-alert-transition, var(--kk-transition-medium)) ease,
      display var(--kk-alert-transition, var(--kk-transition-medium)) allow-discrete;

    /*
     * NÃO declare container-type aqui. Como o :host é display: contents, é este .alert
     * que participa do layout do avô — e com contenção de tamanho inline ele para de
     * tirar a largura do próprio conteúdo. Em contexto de bloco ainda funcionava, mas
     * dentro de um flex o alerta encolhia para 2px e virava um risco na tela. Vale o
     * mesmo raciocínio do card.styles.ts, onde isto está explicado por extenso.
     */
  }

  .alert:not(.alert--open) {
    display: none;
    opacity: 0;
    scale: 0.8;
  }

  @starting-style {
    .alert--open.alert--transicao {
      opacity: 0;
      scale: 0.8;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .alert {
      transition: none;
    }
  }

  .alert:not(.alert--has-icon) .alert__icon,
  .alert:not(.alert--closable) .alert__close-button {
    display: none;
  }

  .alert__icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--kk-font-size-large);
    padding-inline-start: var(--kk-spacing-large);
    color: var(--_acento);
  }

  .alert--has-countdown {
    border-block-end: none;
  }

  .alert__message {
    flex: 1 1 auto;
    display: block;
    padding: var(--kk-spacing-large);
    overflow: hidden;
  }

  /* O ícone e o traço trazem a cor do tipo de aviso; o título fica no texto, para o contraste. */
  .alert__heading {
    margin-block-end: var(--kk-spacing-3x-small);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-semibold);
    line-height: var(--kk-line-height-dense);
    color: var(--kk-color-neutral-1000);
  }

  .alert__action {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kk-spacing-x-small);
    margin-block-start: var(--kk-spacing-small);
  }

  .alert__action[hidden] {
    display: none;
  }

  .alert__close-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--kk-font-size-medium);
    margin-inline-end: var(--kk-spacing-medium);
    align-self: center;
  }

  .alert__countdown {
    position: absolute;
    inset-block-end: 0;
    inset-inline-start: 0;
    width: 100%;
    height: calc(var(--kk-panel-border-width) * 3);
    background-color: var(--kk-panel-border-color);
    display: flex;
  }

  .alert__countdown--ltr {
    justify-content: flex-end;
  }

  .alert__countdown .alert__countdown-elapsed {
    height: 100%;
    width: 0;
    background-color: var(--_acento);
  }

  .alert__timer {
    display: none;
  }
`;function tf(){return document.documentElement.classList.contains(`kk-a11y-movimento`)?!0:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}async function nf(e,...t){await e.updateComplete,await Promise.allSettled(t.flatMap(e=>e.getAnimations()).map(e=>e.finished))}var rf,af,of,sf,cf,lf,uf,df,ff,pf,mf,hf,gf,_f,N,vf,yf,bf,xf,Sf,Cf,wf,Tf,Ef,Df,Of,kf=class e extends (_f=A,gf=[yl(`[part~="base"]`)],hf=[yl(`.alert__countdown-elapsed`)],mf=[O({type:Boolean,reflect:!0})],pf=[O()],ff=[O({type:Boolean,reflect:!0})],df=[O({reflect:!0})],uf=[O({reflect:!0})],lf=[O({type:Number})],cf=[O({type:String,reflect:!0})],sf=[k()],of=[k()],af=[wl(`open`,{waitUntilFirstUpdate:!0})],rf=[wl(`duration`)],_f){constructor(){super(...arguments),h(N,5,this),_(this,`autoHideTimeout`),_(this,`remainingTimeInterval`),_(this,`countdownAnimation`),_(this,`hasSlotController`,new Yl(this,`icon`,`heading`,`action`)),_(this,`localize`,new ol(this)),_(this,`origemDoFoco`),v(this,vf,h(N,8,this)),h(N,11,this),v(this,yf,h(N,12,this)),h(N,15,this),v(this,bf,h(N,16,this,!1)),h(N,19,this),v(this,xf,h(N,20,this,``)),h(N,23,this),v(this,Sf,h(N,24,this,!1)),h(N,27,this),v(this,Cf,h(N,28,this,``)),h(N,31,this),v(this,wf,h(N,32,this,`primary`)),h(N,35,this),v(this,Tf,h(N,36,this,1/0)),h(N,39,this),v(this,Ef,h(N,40,this)),h(N,43,this),v(this,Df,h(N,44,this,this.duration)),h(N,47,this),v(this,Of,h(N,48,this,!1)),h(N,51,this)}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`kk-toast-stack`}),this.currentToastStack}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){this.countdownAnimation?.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),this.countdownAnimation?.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleFocusIn(e){let t=e.relatedTarget;t instanceof HTMLElement&&!this.contains(t)&&t!==this&&(this.origemDoFoco=t)}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.transicao=!0,this.open)this.emit(`kk-show`),this.duration<1/0&&this.restartAutoHide(),await nf(this,this.base),this.emit(`kk-after-show`);else{let e=this.matches(`:focus-within`);ld(this),this.emit(`kk-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await nf(this,this.base),e&&this.origemDoFoco?.isConnected&&this.origemDoFoco.focus(),this.origemDoFoco=void 0,this.emit(`kk-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,ud(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,ud(this,`kk-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`kk-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`kk-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return b`
      <div
        part="base"
        class=${D({alert:!0,"alert--open":this.open,"alert--transicao":this.transicao,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),[`tema--${ul(this.tema,this.variant)??`primary`}`]:!0})}
        role="alert"
        aria-hidden=${this.open?`false`:`true`}
        @mouseenter=${this.pauseAutoHide}
        @mouseleave=${this.resumeAutoHide}
        @focusin=${this.handleFocusIn}
      >
        <div part="icon" class="alert__icon">
          <slot name="icon"></slot>
        </div>

        <div part="message" class="alert__message" aria-live="polite">
          ${this.heading||this.hasSlotController.test(`heading`)?b`<div part="heading" class="alert__heading"><slot name="heading">${this.heading}</slot></div>`:x}
          <slot></slot>
          <div part="action" class="alert__action" ?hidden=${!this.hasSlotController.test(`action`)}>
            <slot name="action"></slot>
          </div>
        </div>

        ${this.closable?b`
              <kk-icon-button
                part="close-button"
                exportparts="base:close-button__base"
                class="alert__close-button"
                name="x"
                library="system"
                label=${this.localize.term(`close`)}
                @click=${this.handleCloseClick}
              ></kk-icon-button>
            `:``}

        <div role="timer" class="alert__timer">${this.remainingTime}</div>

        ${this.countdown?b`
              <div
                class=${D({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};N=p(_f),vf=new WeakMap,yf=new WeakMap,bf=new WeakMap,xf=new WeakMap,Sf=new WeakMap,Cf=new WeakMap,wf=new WeakMap,Tf=new WeakMap,Ef=new WeakMap,Df=new WeakMap,Of=new WeakMap,g(N,4,`base`,gf,kf,vf),g(N,4,`countdownElement`,hf,kf,yf),g(N,4,`open`,mf,kf,bf),g(N,4,`heading`,pf,kf,xf),g(N,4,`closable`,ff,kf,Sf),g(N,4,`tema`,df,kf,Cf),g(N,4,`variant`,uf,kf,wf),g(N,4,`duration`,lf,kf,Tf),g(N,4,`countdown`,cf,kf,Ef),g(N,4,`remainingTime`,sf,kf,Df),g(N,4,`transicao`,of,kf,Of),g(N,1,`handleOpenChange`,af,kf),g(N,1,`handleDurationChange`,rf,kf),m(N,kf),_(kf,`styles`,[hl,dl,ef]),_(kf,`dependencies`,{"kk-icon-button":$d}),_(kf,`currentToastStack`),kf.define(`kk-alert`),ql.define(`kk-badge`);var Af=y`
  :host {
    --kk-spinner-track-width: 2px;
    --kk-spinner-track-color: var(--kk-color-neutral-agnostic);
    --kk-spinner-indicator-color: var(--kk-color-primary-600);
    --kk-spinner-speed: 2s;

    display: inline-flex;
    width: 1em;
    height: 1em;
    flex: none;
  }

  .spinner {
    flex: 1 1 auto;
    height: 100%;
    width: 100%;
  }

  .spinner__track,
  .spinner__indicator {
    fill: none;
    stroke-width: var(--kk-spinner-track-width);
    r: calc(0.5em - var(--kk-spinner-track-width) / 2);
    cx: 0.5em;
    cy: 0.5em;
    transform-origin: 50% 50%;
  }

  .spinner__track {
    stroke: var(--kk-spinner-track-color);
    transform-origin: 0% 0%;
  }

  .spinner__indicator {
    stroke: var(--kk-spinner-indicator-color);
    stroke-linecap: round;
    stroke-dasharray: 150% 75%;
    animation: spin var(--kk-spinner-speed) linear infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
      stroke-dasharray: 0.05em, 3em;
    }

    50% {
      transform: rotate(450deg);
      stroke-dasharray: 1.375em, 1.375em;
    }

    100% {
      transform: rotate(1080deg);
      stroke-dasharray: 0.05em, 3em;
    }
  }
`,jf=class extends A{static styles=[hl,Af];localize=new ol(this);render(){return b`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};function Mf(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function Nf(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var Pf=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),Nf(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}},Ff=y`
  :host {
    display: inline-block;
    position: relative;
    width: auto;
    cursor: pointer;
  }

  .button {
    display: inline-flex;
    align-items: stretch;
    justify-content: center;
    width: 100%;
    border-style: solid;
    border-width: var(--kk-input-border-width);
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-font-weight-semibold);
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    padding: 0;
    transition:
      var(--kk-transition-x-fast) background-color,
      var(--kk-transition-x-fast) color,
      var(--kk-transition-x-fast) border,
      var(--kk-transition-x-fast) box-shadow;
    cursor: inherit;
  }

  .button::-moz-focus-inner {
    border: 0;
  }

  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  :host(:state(--disabled)) .button {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Desabilitado, os eventos de mouse dos filhos não sobem. */
  :host(:state(--disabled)) .button * {
    pointer-events: none;
  }

  .button__prefix,
  .button__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .button__label {
    display: inline-block;
  }

  .button__label::slotted(kk-icon) {
    vertical-align: -2px;
  }

  /*
   * Botão padrão
   */

  /* Default */
  .button--standard.button--default {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-input-border-color);
    color: var(--kk-color-neutral-700);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--default:hover {
    background-color: var(--kk-color-primary-50);
    border-color: var(--kk-color-primary-300);
    color: var(--kk-primary-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--default:active {
    background-color: var(--kk-color-primary-100);
    border-color: var(--kk-color-primary-400);
    color: var(--kk-primary-fg);
  }

  /* Com tema: a cor cheia do papel (styles/tema.styles.ts), uma regra para todos. */
  .button--standard.button--tema {
    background-color: var(--kk-tema-bg);
    border-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* O passar do mouse puxa a cor cheia na direção do texto que vai sobre ela. */
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--tema:hover {
    background-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-tema-contrast));
    border-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-tema-contrast));
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--tema:active {
    background-color: var(--kk-tema-bg);
    border-color: var(--kk-tema-bg);
  }

  /*
   * Botão de contorno
   */

  .button--outline {
    background: none;
    border: solid 1px;
  }

  /* Default */
  .button--outline.button--default {
    border-color: var(--kk-input-border-color);
    color: var(--kk-color-neutral-700);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default.button--checked {
    border-color: var(--kk-color-primary-600);
    background-color: var(--kk-color-primary-600);
    color: var(--kk-color-neutral-0);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default:active {
    border-color: var(--kk-color-primary-700);
    background-color: var(--kk-color-primary-700);
    color: var(--kk-color-neutral-0);
  }

  /* Com tema */
  .button--outline.button--tema {
    border-color: var(--kk-tema-bg);
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema.button--checked {
    background-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* O apertar afunda a cor cheia na direção do texto da página: escurece no claro e clareia no escuro. */
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema:active {
    border-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-color-neutral-1000));
    background-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-color-neutral-1000));
    color: var(--kk-tema-contrast);
  }

  @media (forced-colors: active) {
    :host(:not(:state(--disabled))) .button.button--outline.button--checked {
      outline: solid 2px transparent;
    }
  }

  /*
   * Botão de texto
   */

  .button--text {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:hover {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:focus-visible {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:active {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  /*
   * Modificadores de tamanho
   */

  .button--small {
    height: auto;
    min-height: var(--kk-input-height-small);
    font-size: var(--kk-button-font-size-small);
    line-height: calc(var(--kk-input-height-small) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-small);
  }

  .button--medium {
    height: auto;
    min-height: var(--kk-input-height-medium);
    font-size: var(--kk-button-font-size-medium);
    line-height: calc(var(--kk-input-height-medium) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-medium);
  }

  .button--large {
    height: auto;
    min-height: var(--kk-input-height-large);
    font-size: var(--kk-button-font-size-large);
    line-height: calc(var(--kk-input-height-large) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-large);
  }

  /*
   * Modificador pill
   */

  .button--pill.button--small {
    border-radius: var(--kk-input-height-small);
  }

  .button--pill.button--medium {
    border-radius: var(--kk-input-height-medium);
  }

  .button--pill.button--large {
    border-radius: var(--kk-input-height-large);
  }

  /*
   * Modificador circle
   */

  .button--circle {
    padding-inline: 0;
  }

  .button--circle.button--small {
    width: var(--kk-input-height-small);
    border-radius: 50%;
  }

  .button--circle.button--medium {
    width: var(--kk-input-height-medium);
    border-radius: 50%;
  }

  .button--circle.button--large {
    width: var(--kk-input-height-large);
    border-radius: 50%;
  }

  .button--circle .button__prefix,
  .button--circle .button__suffix,
  .button--circle .button__caret {
    display: none;
  }

  /*
   * Modificador caret
   */

  .button--caret .button__suffix {
    display: none;
  }

  .button--caret .button__caret {
    height: auto;
  }

  /*
   * Modificador loading
   */

  :host(:state(--loading)) .button {
    position: relative;
    cursor: wait;
  }

  :host(:state(--loading)) .button .button__prefix,
  :host(:state(--loading)) .button .button__label,
  :host(:state(--loading)) .button .button__suffix,
  :host(:state(--loading)) .button .button__caret {
    visibility: hidden;
  }

  :host(:state(--loading)) .button kk-spinner {
    --kk-spinner-indicator-color: currentColor;
    position: absolute;
    font-size: 1em;
    height: 1em;
    width: 1em;
    inset-block-start: calc(50% - 0.5em);
    inset-inline-start: calc(50% - 0.5em);
  }

  /*
   * Badges
   */

  .button ::slotted(kk-badge) {
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  .button--rtl ::slotted(kk-badge) {
    inset-inline-end: auto;
    inset-inline-start: 0;
    translate: -50% -50%;
  }

  /*
   * Espaçamento dos botões
   */

  .button--has-label.button--small .button__label {
    padding-inline: var(--kk-spacing-small);
  }

  .button--has-label.button--medium .button__label {
    padding-inline: var(--kk-spacing-medium);
  }

  .button--has-label.button--large .button__label {
    padding-inline: var(--kk-spacing-large);
  }

  .button--has-prefix.button--small {
    padding-inline-start: var(--kk-spacing-x-small);
  }

  .button--has-prefix.button--small .button__label {
    padding-inline-start: var(--kk-spacing-x-small);
  }

  .button--has-prefix.button--medium {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--medium .button__label {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--large {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--large .button__label {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-suffix.button--small,
  .button--caret.button--small {
    padding-inline-end: var(--kk-spacing-x-small);
  }

  .button--has-suffix.button--small .button__label,
  .button--caret.button--small .button__label {
    padding-inline-end: var(--kk-spacing-x-small);
  }

  .button--has-suffix.button--medium,
  .button--caret.button--medium {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--medium .button__label,
  .button--caret.button--medium .button__label {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--large,
  .button--caret.button--large {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--large .button__label,
  .button--caret.button--large .button__label {
    padding-inline-end: var(--kk-spacing-small);
  }

  /*
   * Modificador swipe
   *
   * Placa de ícone na cor da variante encostada na borda, corpo claro, e um
   * painel da mesma cor que entra deslizando da esquerda no hover.
   *
   * swipe é FORMA, não é cor: quem escolhe a cor continua sendo o tema (ou a
   * variante). Sem tema, vale o --kk-tema-bg da raiz, o primário.
   *
   * Os seletores levam .button junto (.button.button--swipe) porque as regras
   * de variant lá em cima têm duas classes; sem isso o swipe perde a disputa
   * de especificidade em vez de vencer por vir depois.
   */

  .button--swipe {
    --kk-button-accent-color: var(--kk-tema-bg);
  }

  .button.button--swipe {
    position: relative;
    overflow: hidden;
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-button-accent-color);
    color: var(--kk-color-neutral-700);
    box-shadow: var(--kk-shadow-large);
    /*
     * A cor do rótulo acompanha o painel: no x-fast herdado o texto ficaria
     * branco no branco enquanto o painel ainda estivesse a caminho.
     */
    transition:
      var(--kk-transition-x-fast) background-color,
      var(--kk-transition-x-fast) border-color,
      var(--kk-transition-medium) color;
  }

  /* A placa encosta na borda — o respiro do prefixo é dela, não do botão. */
  .button.button--swipe.button--has-prefix {
    padding-inline-start: 0;
  }

  .button--swipe .button__decor {
    position: absolute;
    inset: 0;
    z-index: 0;
    background-color: var(--kk-button-accent-color);
    translate: -100% 0;
    transition: var(--kk-transition-medium) translate;
  }

  /* Tudo o que é conteúdo passa por cima do painel. */
  .button--swipe .button__prefix,
  .button--swipe .button__label,
  .button--swipe .button__suffix,
  .button--swipe .button__caret,
  .button--swipe kk-spinner {
    position: relative;
    z-index: 1;
  }

  .button--swipe .button__prefix {
    align-self: stretch;
    justify-content: center;
    padding-inline: var(--kk-spacing-small);
    background-color: var(--kk-button-accent-color);
    color: var(--kk-tema-contrast);
  }

  .button--swipe.button--has-label .button__label,
  .button--swipe.button--has-prefix .button__label {
    padding-inline: var(--kk-spacing-small) var(--kk-spacing-large);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button.button--swipe:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button.button--swipe:focus-visible {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-button-accent-color);
    color: var(--kk-tema-contrast);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--swipe:hover .button__decor,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--swipe:focus-visible .button__decor {
    translate: 0 0;
  }

  /*
   * Modificador expand
   *
   * Fechado é um círculo com o ícone do slot prefix; no hover — e no foco de
   * teclado, que o original não previa — cresce em pílula, o ícone sobe para
   * fora de vista e o rótulo ocupa o lugar. O rótulo está sempre no DOM, só
   * recortado: quem usa leitor de tela ouve o botão fechado do mesmo jeito.
   *
   * A largura não é animada — não há como transicionar até "auto". Quem cresce
   * é a coluna do rótulo (0fr → 1fr) e o botão vai atrás; o min-width segura o
   * círculo enquanto ela está fechada. É também por isso que o ícone sai do
   * fluxo: no estado fechado ele não pode ter voto na largura.
   */

  .button.button--expand {
    position: relative;
    overflow: hidden;
    padding-inline: 0;
    /* Raio de pílula numa caixa quadrada é um círculo — sem animar o raio. */
    border-radius: var(--kk-border-radius-pill);
  }

  .button--expand.button--small {
    min-width: var(--kk-input-height-small);
  }

  .button--expand.button--medium {
    min-width: var(--kk-input-height-medium);
  }

  .button--expand.button--large {
    min-width: var(--kk-input-height-large);
  }

  /* O circle fixa a largura e esconde o prefixo; com expand os dois têm de ceder. */
  .button--expand.button--circle {
    width: auto;
  }

  .button--expand .button__prefix {
    display: flex;
    position: absolute;
    inset: 0;
    justify-content: center;
    transition: var(--kk-transition-medium) translate;
  }

  .button--expand .button__reveal {
    display: grid;
    grid-template-columns: 0fr;
    padding-inline: 0;
    transition:
      var(--kk-transition-medium) grid-template-columns,
      var(--kk-transition-medium) padding-inline;
  }

  .button--expand .button__label {
    min-width: 0;
    overflow: hidden;
  }

  /* O respiro do rótulo é do invólucro, que fecha junto com a coluna. */
  .button--expand.button--has-label .button__label,
  .button--expand.button--has-prefix .button__label {
    padding-inline: 0;
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:hover .button__prefix,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:focus-visible .button__prefix {
    translate: 0 -200%;
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:hover .button__reveal,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:focus-visible .button__reveal {
    grid-template-columns: 1fr;
    padding-inline: var(--kk-spacing-large);
  }

  /*
   * Sem movimento: os dois estados continuam existindo, o caminho entre eles é
   * que deixa de ser desenhado.
   */
  @media (prefers-reduced-motion: reduce) {
    .button--swipe .button__decor,
    .button--expand .button__prefix,
    .button--expand .button__reveal {
      transition: none;
    }
  }

  /*
   * O grupo aceita botões de todo tipo (com tooltip, gatilho de dropdown...), e por isso o botão nem
   * sempre é filho direto do grupo — o ::slotted não o alcança. O grupo põe estas classes nos
   * botões, e a folha as desenha aqui.
   */

  :host([data-kk-button-group__button--first]:not([data-kk-button-group__button--last])) .button {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([data-kk-button-group__button--inner]) .button {
    border-radius: 0;
  }

  :host([data-kk-button-group__button--last]:not([data-kk-button-group__button--first])) .button {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* Todos menos o primeiro. */
  :host([data-kk-button-group__button]:not([data-kk-button-group__button--first])) {
    margin-inline-start: calc(-1 * var(--kk-input-border-width));
  }

  /* Add a visual separator between solid buttons */
  :host(
      [data-kk-button-group__button]:not(
          [data-kk-button-group__button--first],
          [data-kk-button-group__button--radio],
          [variant='default']
        ):not(:hover)
    )
    .button:after {
    content: '';
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    inset-block-end: 0;
    border-inline-start: solid 1px var(--kk-color-neutral-agnostic-strong);
    mix-blend-mode: multiply;
  }

  /* O botão sob o ponteiro, com foco ou marcado sobe, para o anel de foco não ficar cortado. */
  :host([data-kk-button-group__button--hover]) {
    z-index: 1;
  }

  /* Foco e marcado ficam sempre por cima. */
  :host([data-kk-button-group__button--focus]),
  :host([data-kk-button-group__button][checked]) {
    z-index: 2;
  }
`,If,Lf,Rf,zf,Bf,Vf,Hf,Uf,Wf,Gf,Kf,qf,Jf,Yf,Xf,Zf,Qf,$f,ep,tp,np,rp,ip,ap,op,sp,cp,lp,up,dp,fp,P,pp,mp,hp,gp,_p,vp,yp,bp,xp,Sp,Cp,wp,Tp,Ep,Dp,Op,kp,Ap,jp,Mp,Np,Pp,Fp,Ip,Lp,Rp,zp,Bp,F=class extends (fp=A,dp=[yl(`.button`)],up=[k()],lp=[k()],cp=[O()],sp=[O({reflect:!0})],op=[O({reflect:!0})],ap=[O({reflect:!0})],ip=[O({type:Boolean,reflect:!0})],rp=[O({type:Boolean,reflect:!0})],np=[O({type:Boolean,reflect:!0})],tp=[O({type:Boolean,reflect:!0})],ep=[O({type:Boolean,reflect:!0})],$f=[O({type:Boolean,reflect:!0})],Qf=[O({type:Boolean,reflect:!0})],Zf=[O({type:Boolean,reflect:!0})],Xf=[O()],Yf=[O()],Jf=[O()],qf=[O()],Kf=[O()],Gf=[O()],Wf=[O()],Uf=[O()],Hf=[O({attribute:`formaction`})],Vf=[O({attribute:`formenctype`})],Bf=[O({attribute:`formmethod`})],zf=[O({attribute:`formnovalidate`,type:Boolean})],Rf=[O({attribute:`formtarget`})],Lf=[wl(`disabled`,{waitUntilFirstUpdate:!0})],If=[wl(`loading`,{waitUntilFirstUpdate:!0})],fp){constructor(){super(...arguments),h(P,5,this),_(this,`formControlController`,new Cd(this,{assumeInteractionOn:[`click`]})),_(this,`hasSlotController`,new Yl(this,`[default]`,`prefix`,`suffix`)),_(this,`localize`,new ol(this)),v(this,pp,h(P,8,this)),h(P,11,this),v(this,mp,h(P,12,this,!1)),h(P,15,this),v(this,hp,h(P,16,this,!1)),h(P,19,this),v(this,gp,h(P,20,this,``)),h(P,23,this),v(this,_p,h(P,24,this,``)),h(P,27,this),v(this,vp,h(P,28,this,`default`)),h(P,31,this),v(this,yp,h(P,32,this,`medium`)),h(P,35,this),v(this,bp,h(P,36,this,!1)),h(P,39,this),v(this,xp,h(P,40,this,!1)),h(P,43,this),v(this,Sp,h(P,44,this,!1)),h(P,47,this),v(this,Cp,h(P,48,this,!1)),h(P,51,this),v(this,wp,h(P,52,this,!1)),h(P,55,this),v(this,Tp,h(P,56,this,!1)),h(P,59,this),v(this,Ep,h(P,60,this,!1)),h(P,63,this),v(this,Dp,h(P,64,this,!1)),h(P,67,this),v(this,Op,h(P,68,this,`button`)),h(P,71,this),v(this,kp,h(P,72,this,``)),h(P,75,this),v(this,Ap,h(P,76,this,``)),h(P,79,this),v(this,jp,h(P,80,this,``)),h(P,83,this),v(this,Mp,h(P,84,this)),h(P,87,this),v(this,Np,h(P,88,this,`noreferrer noopener`)),h(P,91,this),v(this,Pp,h(P,92,this)),h(P,95,this),v(this,Fp,h(P,96,this)),h(P,99,this),v(this,Ip,h(P,100,this)),h(P,103,this),v(this,Lp,h(P,104,this)),h(P,107,this),v(this,Rp,h(P,108,this)),h(P,111,this),v(this,zp,h(P,112,this)),h(P,115,this),v(this,Bp,h(P,116,this)),h(P,119,this)}get validity(){return this.isButton()?this.button.validity:wd}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),Nf(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=ul(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?md`a`:md`button`;return gd`
      <${r}
        part="base"
        class=${D({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
        ?disabled=${T(n?void 0:this.disabled)}
        type=${T(n?void 0:this.type)}
        title=${this.title}
        name=${T(n?void 0:this.name)}
        value=${T(n?void 0:this.value)}
        href=${T(n&&!this.disabled?this.href:void 0)}
        target=${T(n?this.target:void 0)}
        download=${T(n?this.download:void 0)}
        rel=${T(n?this.rel:void 0)}
        role=${T(n?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        ${this.swipe?gd`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?gd`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:gd`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?gd` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?gd`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};P=p(fp),pp=new WeakMap,mp=new WeakMap,hp=new WeakMap,gp=new WeakMap,_p=new WeakMap,vp=new WeakMap,yp=new WeakMap,bp=new WeakMap,xp=new WeakMap,Sp=new WeakMap,Cp=new WeakMap,wp=new WeakMap,Tp=new WeakMap,Ep=new WeakMap,Dp=new WeakMap,Op=new WeakMap,kp=new WeakMap,Ap=new WeakMap,jp=new WeakMap,Mp=new WeakMap,Np=new WeakMap,Pp=new WeakMap,Fp=new WeakMap,Ip=new WeakMap,Lp=new WeakMap,Rp=new WeakMap,zp=new WeakMap,Bp=new WeakMap,g(P,4,`button`,dp,F,pp),g(P,4,`hasFocus`,up,F,mp),g(P,4,`invalid`,lp,F,hp),g(P,4,`title`,cp,F,gp),g(P,4,`tema`,sp,F,_p),g(P,4,`variant`,op,F,vp),g(P,4,`size`,ap,F,yp),g(P,4,`caret`,ip,F,bp),g(P,4,`disabled`,rp,F,xp),g(P,4,`loading`,np,F,Sp),g(P,4,`outline`,tp,F,Cp),g(P,4,`pill`,ep,F,wp),g(P,4,`circle`,$f,F,Tp),g(P,4,`swipe`,Qf,F,Ep),g(P,4,`expand`,Zf,F,Dp),g(P,4,`type`,Xf,F,Op),g(P,4,`name`,Yf,F,kp),g(P,4,`value`,Jf,F,Ap),g(P,4,`href`,qf,F,jp),g(P,4,`target`,Kf,F,Mp),g(P,4,`rel`,Gf,F,Np),g(P,4,`download`,Wf,F,Pp),g(P,4,`form`,Uf,F,Fp),g(P,4,`formAction`,Hf,F,Ip),g(P,4,`formEnctype`,Vf,F,Lp),g(P,4,`formMethod`,Bf,F,Rp),g(P,4,`formNoValidate`,zf,F,zp),g(P,4,`formTarget`,Rf,F,Bp),g(P,1,`handleDisabledChange`,Lf,F),g(P,1,`handleLoadingChange`,If,F),m(P,F),_(F,`styles`,[hl,dl,Ff]),_(F,`dependencies`,{"kk-icon":Au,"kk-spinner":jf}),F.define(`kk-button`);var Vp=y`
  :host {
    --kk-card-border-color: var(--kk-color-neutral-200);
    --kk-card-border-radius: var(--kk-border-radius-medium);
    --kk-card-border-width: 1px;
    --kk-card-padding: var(--kk-spacing-large);
    --kk-card-image-size: 12rem;
    /*
     * A tinta da variante sai da folha de tema, onde a receita é única para cartão,
     * alerta e indicador. Ficam como botões do componente para quem precise de um
     * cartão mais ou menos tingido que os irmãos — o que não pode é cada componente
     * escolher a própria força e a família se desfazer.
     */
    --kk-card-tint-extent: var(--kk-tint-extent);
    --kk-card-tint-strength: var(--kk-tint-strength);

    /*
     * NÃO declare container-type aqui.
     *
     * Houve uma tentativa de pôr container-type: inline-size neste :host, para uma
     * consulta @container que reduzia o padding abaixo de 300px. Só que essa
     * propriedade aplica contenção de tamanho inline — o conteúdo deixa de contribuir
     * para a largura do próprio elemento —, e num elemento dimensionado pelo conteúdo,
     * como este, as duas coisas juntas resolvem para ZERO. O cartão sumia da tela: 0px
     * em bloco comum, 0px como item de flex, 0px até com max-width declarado, porque
     * max-width limita mas não define largura. Sobrava um risco vertical.
     *
     * Contenção inline só é segura em elemento de largura definida — e um cartão, que
     * tanto ocupa a linha inteira quanto fica lado a lado num flex, não é um deles. Se
     * o padding responsivo voltar a fazer falta, ele tem de vir de outro mecanismo (um
     * atributo size, por exemplo), não de container query no host.
     */
    display: inline-block;
  }

  .card {
    display: flex;
    flex-direction: column;
    background-color: var(--kk-panel-background-color);
    box-shadow: var(--kk-shadow-x-small);
    border: solid var(--kk-card-border-width) var(--kk-card-border-color);
    border-radius: var(--kk-card-border-radius);
  }

  /*
   * O cartão com variante: uma faixa de acento no topo e o corpo tingido pela mesma
   * cor, desbotando para o fundo do painel.
   *
   * É a mesma gramática de kk-alert e kk-stat — faixa de acento e véu da mesma cor —,
   * e isso é de propósito: um alerta, um cartão de destaque e um indicador lado a
   * lado têm de parecer da mesma família. A receita do véu (força e alcance) está em
   * themes/kobi.css, com o porquê escrito lá; aqui fica só a montagem.
   *
   * Cada variante declara só a cor de acento; a tinta sai dela. Um segundo token por
   * variante seria uma segunda chance de as duas discordarem.
   *
   * --kk-card-accent-color fica sem valor no cartão comum: sem variante nenhuma
   * regra daqui se aplica, e a aparência é a do cartão sem tinta.
   */
  .card--variant {
    --kk-card-tint-color: color-mix(
      in oklab,
      var(--kk-card-accent-color) var(--kk-card-tint-strength),
      transparent
    );

    border-block-start-width: calc(var(--kk-card-border-width) * 3);
    border-block-start-color: var(--kk-card-accent-color);
    background-image: linear-gradient(
      to bottom,
      var(--kk-card-tint-color),
      transparent var(--kk-card-tint-extent)
    );
  }

  .card--primary {
    --kk-card-accent-color: var(--kk-color-primary-600);
  }

  .card--success {
    --kk-card-accent-color: var(--kk-color-success-600);
  }

  .card--neutral {
    --kk-card-accent-color: var(--kk-color-neutral-600);
  }

  .card--warning {
    --kk-card-accent-color: var(--kk-color-warning-600);
  }

  .card--danger {
    --kk-card-accent-color: var(--kk-color-danger-600);
  }

  .card__image {
    display: flex;
    border-start-start-radius: var(--kk-card-border-radius);
    border-start-end-radius: var(--kk-card-border-radius);
    margin: calc(-1 * var(--kk-card-border-width));
    overflow: hidden;
  }

  .card__image::slotted(img) {
    display: block;
    width: 100%;
  }

  .card:not(.card--has-image) .card__image {
    display: none;
  }

  .card__header {
    display: block;
    border-block-end: solid var(--kk-card-border-width) var(--kk-card-border-color);
    padding: calc(var(--kk-card-padding) / 2) var(--kk-card-padding);
  }

  .card:not(.card--has-header) .card__header {
    display: none;
  }

  .card:not(.card--has-image) .card__header {
    border-start-start-radius: var(--kk-card-border-radius);
    border-start-end-radius: var(--kk-card-border-radius);
  }

  .card__body {
    display: block;
    padding: var(--kk-card-padding);
  }

  .card--has-footer .card__footer {
    display: block;
    border-block-start: solid var(--kk-card-border-width) var(--kk-card-border-color);
    padding: var(--kk-card-padding);
  }

  .card:not(.card--has-footer) .card__footer {
    display: none;
  }

  /*
   * O cartão horizontal é uma grade de duas colunas — imagem e conteúdo —, e não um
   * flex em linha: o conteúdo precisa empilhar cabeçalho, corpo e rodapé por dentro,
   * o que exige uma coluna própria em vez de virar mais um irmão da imagem.
   */
  .card--horizontal {
    display: grid;
    grid-template-columns: var(--kk-card-image-size) minmax(0, 1fr);
    grid-template-rows: auto 1fr auto;
  }

  .card--horizontal .card__image {
    grid-row: 1 / -1;
    block-size: 100%;
    margin: calc(-1 * var(--kk-card-border-width));
    margin-inline-end: 0;
    border-radius: 0;
    border-start-start-radius: var(--kk-card-border-radius);
    border-end-start-radius: var(--kk-card-border-radius);
  }

  .card--horizontal .card__image::slotted(img) {
    block-size: 100%;
    object-fit: cover;
  }

  /* Sem imagem, o conteúdo toma a largura toda em vez de deixar a coluna vazia. */
  .card--horizontal:not(.card--has-image) {
    grid-template-columns: minmax(0, 1fr);
  }

  .card--horizontal .card__header,
  .card--horizontal .card__body,
  .card--horizontal .card__footer {
    grid-column: -2;
  }
`,Hp,Up,Wp,Gp,Kp,qp,Jp=class extends (Wp=A,Up=[O({reflect:!0})],Hp=[O({reflect:!0})],Wp){constructor(){super(...arguments),_(this,`hasSlotController`,new Yl(this,`footer`,`header`,`image`)),v(this,Kp,h(Gp,8,this,`vertical`)),h(Gp,11,this),v(this,qp,h(Gp,12,this,`default`)),h(Gp,15,this)}render(){return b`
      <div
        part="base"
        class=${D({card:!0,"card--horizontal":this.orientation===`horizontal`,"card--has-footer":this.hasSlotController.test(`footer`),"card--has-image":this.hasSlotController.test(`image`),"card--has-header":this.hasSlotController.test(`header`),"card--variant":this.variant!=="default",[`card--${this.variant}`]:this.variant!=="default"})}
      >
        <slot name="image" part="image" class="card__image"></slot>
        <slot name="header" part="header" class="card__header"></slot>
        <slot part="body" class="card__body"></slot>
        <slot name="footer" part="footer" class="card__footer"></slot>
      </div>
    `}};Gp=p(Wp),Kp=new WeakMap,qp=new WeakMap,g(Gp,4,`orientation`,Up,Jp,Kp),g(Gp,4,`variant`,Hp,Jp,qp),m(Gp,Jp),_(Jp,`styles`,[hl,Vp]),Jp.define(`kk-card`);var Yp=y`
  :host {
    display: inline-block;
  }

  .checkbox {
    position: relative;
    display: inline-flex;
    align-items: flex-start;
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-input-font-weight);
    color: var(--kk-input-label-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .checkbox--small {
    --kk-checkbox-toggle-size: var(--kk-toggle-size-small);
    font-size: var(--kk-input-font-size-small);
  }

  .checkbox--medium {
    --kk-checkbox-toggle-size: var(--kk-toggle-size-medium);
    font-size: var(--kk-input-font-size-medium);
  }

  .checkbox--large {
    --kk-checkbox-toggle-size: var(--kk-toggle-size-large);
    font-size: var(--kk-input-font-size-large);
  }

  .checkbox__control {
    flex: 0 0 auto;
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--kk-checkbox-toggle-size);
    height: var(--kk-checkbox-toggle-size);
    border: solid var(--kk-input-border-width) var(--kk-input-border-color);
    border-radius: 2px;
    background-color: var(--kk-input-background-color);
    color: var(--kk-color-neutral-0);
    transition:
      var(--kk-transition-fast) border-color,
      var(--kk-transition-fast) background-color,
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) box-shadow;
  }

  .checkbox__input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  .checkbox__checked-icon,
  .checkbox__indeterminate-icon {
    display: inline-flex;
    width: var(--kk-checkbox-toggle-size);
    height: var(--kk-checkbox-toggle-size);
  }

  /* Hover */
  .checkbox:not(.checkbox--checked):not(.checkbox--disabled) .checkbox__control:hover {
    border-color: var(--kk-input-border-color-hover);
    background-color: var(--kk-input-background-color-hover);
  }

  /* Focus */
  .checkbox:not(.checkbox--checked):not(.checkbox--disabled) .checkbox__input:focus-visible ~ .checkbox__control {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Marcado/indeterminado */
  .checkbox--checked .checkbox__control,
  .checkbox--indeterminate .checkbox__control {
    border-color: var(--kk-color-primary-600);
    background-color: var(--kk-color-primary-600);
  }

  /* Marcado/indeterminado + hover */
  .checkbox.checkbox--checked:not(.checkbox--disabled) .checkbox__control:hover,
  .checkbox.checkbox--indeterminate:not(.checkbox--disabled) .checkbox__control:hover {
    border-color: var(--kk-color-primary-500);
    background-color: var(--kk-color-primary-500);
  }

  /* Marcado/indeterminado + foco */
  .checkbox.checkbox--checked:not(.checkbox--disabled) .checkbox__input:focus-visible ~ .checkbox__control,
  .checkbox.checkbox--indeterminate:not(.checkbox--disabled) .checkbox__input:focus-visible ~ .checkbox__control {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Disabled */
  .checkbox--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .checkbox__label {
    display: inline-block;
    color: var(--kk-input-label-color);
    line-height: var(--kk-checkbox-toggle-size);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) .checkbox__label::after {
    content: var(--kk-input-required-content);
    color: var(--kk-input-required-content-color);
    margin-inline-start: var(--kk-input-required-content-offset);
  }
`,Xp=pl(class extends ml{constructor(e){if(super(e),e.type!==fl.PROPERTY&&e.type!==fl.ATTRIBUTE&&e.type!==fl.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Ql(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===rt||t===x)return t;let n=e.element,r=e.name;if(e.type===fl.PROPERTY){if(t===n[r])return rt}else if(e.type===fl.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return rt}else if(e.type===fl.ATTRIBUTE&&n.getAttribute(r)===t+``)return rt;return eu(e),t}}),Zp=y`
  .form-control .form-control__label {
    display: none;
  }

  .form-control .form-control__help-text {
    display: none;
  }

  /* Label */
  .form-control--has-label .form-control__label {
    display: inline-block;
    color: var(--kk-input-label-color);
    margin-block-end: var(--kk-spacing-3x-small);
  }

  .form-control--has-label.form-control--small .form-control__label {
    font-size: var(--kk-input-label-font-size-small);
  }

  .form-control--has-label.form-control--medium .form-control__label {
    font-size: var(--kk-input-label-font-size-medium);
  }

  .form-control--has-label.form-control--large .form-control__label {
    font-size: var(--kk-input-label-font-size-large);
  }

  :host([required]) .form-control--has-label .form-control__label::after {
    content: var(--kk-input-required-content);
    margin-inline-start: var(--kk-input-required-content-offset);
    color: var(--kk-input-required-content-color);
  }

  /* Texto de ajuda */
  .form-control--has-help-text .form-control__help-text {
    display: block;
    color: var(--kk-input-help-text-color);
    margin-block-start: var(--kk-spacing-3x-small);
  }

  .form-control--has-help-text.form-control--small .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-small);
  }

  .form-control--has-help-text.form-control--medium .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-medium);
  }

  .form-control--has-help-text.form-control--large .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-large);
  }

  .form-control--has-help-text.form-control--radio-group .form-control__help-text {
    margin-block-start: var(--kk-spacing-2x-small);
  }

  /* Validation */
  :host(:state(--invalid)) .form-control__label {
    color: var(--kk-danger-fg);
  }

  :host(:state(--invalid)) .form-control__help-text {
    color: var(--kk-danger-fg);
  }
`,Qp,$p,em,tm,nm,rm,im,am,om,sm,cm,lm,um,dm,fm,pm,I,mm,hm,gm,_m,vm,ym,bm,xm,Sm,Cm,wm,Tm,Em=class extends (pm=A,fm=[yl(`input[type="checkbox"]`)],dm=[k()],um=[O()],lm=[O()],cm=[O()],sm=[O({reflect:!0})],om=[O({type:Boolean,reflect:!0})],am=[O({type:Boolean,reflect:!0})],im=[O({type:Boolean,reflect:!0})],rm=[xl(`checked`)],nm=[O({reflect:!0,converter:_d})],tm=[O({type:Boolean,reflect:!0})],em=[O({attribute:`help-text`})],$p=[wl(`disabled`,{waitUntilFirstUpdate:!0})],Qp=[wl([`checked`,`indeterminate`,`value`],{waitUntilFirstUpdate:!0})],pm){constructor(){super(...arguments),h(I,5,this),_(this,`validade`,new Pf(this,{interacaoEm:[`kk-input`]})),_(this,`hasSlotController`,new Yl(this,`help-text`)),v(this,mm,h(I,8,this)),h(I,11,this),v(this,hm,h(I,12,this,!1)),h(I,15,this),v(this,gm,h(I,16,this,``)),h(I,19,this),v(this,_m,h(I,20,this,``)),h(I,23,this),v(this,vm,h(I,24,this)),h(I,27,this),v(this,ym,h(I,28,this,`medium`)),h(I,31,this),v(this,bm,h(I,32,this,!1)),h(I,35,this),v(this,xm,h(I,36,this,!1)),h(I,39,this),v(this,Sm,h(I,40,this,!1)),h(I,43,this),_(this,`defaultChecked`,h(I,56,this,!1)),h(I,59,this),v(this,Cm,h(I,44,this,``)),h(I,47,this),v(this,wm,h(I,48,this,!1)),h(I,51,this),v(this,Tm,h(I,52,this,``)),h(I,55,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleClick(){this.checked=!this.checked,this.indeterminate=!1,this.emit(`kk-change`)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.input.indeterminate=this.indeterminate,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.aplicar(this.input.validity.valid,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(this.input.validity,Mf(this.input),this.input)}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return b`
      <div
        class=${D({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${D({checkbox:!0,"checkbox--checked":this.checked,"checkbox--disabled":this.disabled,"checkbox--focused":this.hasFocus,"checkbox--indeterminate":this.indeterminate,"checkbox--small":this.size===`small`,"checkbox--medium":this.size===`medium`,"checkbox--large":this.size===`large`})}
        >
          <input
            class="checkbox__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${T(this.value)}
            .indeterminate=${Xp(this.indeterminate)}
            .checked=${Xp(this.checked)}
            .disabled=${this.disabled}
            .required=${this.required}
            aria-checked=${this.checked?`true`:`false`}
            aria-describedby="help-text"
            @click=${this.handleClick}
            @input=${this.handleInput}
            @blur=${this.handleBlur}
            @focus=${this.handleFocus}
          />

          <span
            part="control${this.checked?` control--checked`:``}${this.indeterminate?` control--indeterminate`:``}"
            class="checkbox__control"
          >
            ${this.checked?b`
                  <kk-icon part="checked-icon" class="checkbox__checked-icon" library="system" name="check"></kk-icon>
                `:``}
            ${!this.checked&&this.indeterminate?b`
                  <kk-icon
                    part="indeterminate-icon"
                    class="checkbox__indeterminate-icon"
                    library="system"
                    name="indeterminate"
                  ></kk-icon>
                `:``}
          </span>

          <div part="label" class="checkbox__label">
            <slot></slot>
          </div>
        </label>

        <div
          aria-hidden=${t?`false`:`true`}
          class="form-control__help-text"
          id="help-text"
          part="form-control-help-text"
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};I=p(pm),mm=new WeakMap,hm=new WeakMap,gm=new WeakMap,_m=new WeakMap,vm=new WeakMap,ym=new WeakMap,bm=new WeakMap,xm=new WeakMap,Sm=new WeakMap,Cm=new WeakMap,wm=new WeakMap,Tm=new WeakMap,g(I,4,`input`,fm,Em,mm),g(I,4,`hasFocus`,dm,Em,hm),g(I,4,`title`,um,Em,gm),g(I,4,`name`,lm,Em,_m),g(I,4,`value`,cm,Em,vm),g(I,4,`size`,sm,Em,ym),g(I,4,`disabled`,om,Em,bm),g(I,4,`checked`,am,Em,xm),g(I,4,`indeterminate`,im,Em,Sm),g(I,4,`form`,nm,Em,Cm),g(I,4,`required`,tm,Em,wm),g(I,4,`helpText`,em,Em,Tm),g(I,1,`handleDisabledChange`,$p,Em),g(I,1,`handleStateChange`,Qp,Em),g(I,5,`defaultChecked`,rm,Em),m(I,Em),_(Em,`styles`,[hl,Zp,Yp]),_(Em,`dependencies`,{"kk-icon":Au}),_(Em,`formAssociated`,!0),Em.define(`kk-checkbox`);var Dm=y`
  .campo {
    display: flex;
    width: 100%;
  }

  .campo .input {
    cursor: pointer;
  }

  .campo .input__control {
    cursor: inherit;
    caret-color: transparent;
  }

  /* A margem é dos dois lados: só à direita, o ícone fica torto na faixa do sufixo. */
  .campo__icone {
    color: var(--kk-input-icon-color);
  }

  .input--small .campo__icone {
    margin-inline: calc(var(--kk-input-spacing-small) / 2);
  }

  .input--medium .campo__icone {
    margin-inline: calc(var(--kk-input-spacing-medium) / 2);
  }

  .input--large .campo__icone {
    margin-inline: calc(var(--kk-input-spacing-large) / 2);
  }

  /* Abrir e fechar é CSS, como no kk-select: opacidade e escala no painel do popup. */
  .campo::part(popup) {
    opacity: 0;
    scale: 0.95;
    transition:
      opacity var(--kk-transition-fast) ease,
      scale var(--kk-transition-fast) ease;
  }

  .campo--aberto::part(popup) {
    opacity: 1;
    scale: 1;
  }

  @starting-style {
    .campo--aberto::part(popup) {
      opacity: 0;
      scale: 0.95;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .campo::part(popup) {
      transition: none;
    }
  }

  .campo[data-current-placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .campo[data-current-placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  /*
   * O calendário que não cabe junto do campo: a cortina cobre a tela e o centra. O popup
   * perde a escala, que faria da cortina \`fixed\` presa a ele, e o \`safe\` deixa a tela
   * menor que o calendário rolar até o começo dele.
   */
  .campo--no-centro::part(popup) {
    scale: none;
    transform: none;
  }

  .campo--no-centro .campo__painel {
    position: fixed;
    inset: 0;
    display: grid;
    place-items: safe center;
    overflow: auto;
    background: var(--kk-overlay-background-color);
  }

  /* O calendário traz a moldura dele; o painel só lhe dá a sombra de quem flutua. */
  .campo__painel ::slotted(kk-calendar),
  .calendario-interno {
    border-radius: var(--kk-border-radius-large);
    box-shadow: var(--kk-shadow-large);
  }
`,Om=y`
  :host {
    --kk-popup-arrow-color: var(--kk-color-neutral-1000);
    --kk-popup-arrow-size: 6px;

    /*
     * Estas contas descontam o tamanho da seta depois do giro de 45º. A constante 0,7071 é o
     * sen(45), que dá a diagonal do contêiner da seta depois de girado.
     */
    --kk-popup-arrow-size-diagonal: calc(var(--kk-popup-arrow-size) * 0.7071);
    --kk-popup-arrow-padding-offset: calc(var(--kk-popup-arrow-size-diagonal) - var(--kk-popup-arrow-size));

    display: contents;
  }

  /*
   * O popup e a ponte de hover moram na camada superior, pela Popover API: é o que os livra de serem
   * cortados pelo overflow de um ancestral ou presos no transform dele. Os estilos que o navegador dá a um
   * popover são de painel avulso, e por isso os dois elementos são despidos deles primeiro.
   */
  .popup,
  .popup-hover-bridge {
    margin: 0;
    border: none;
    padding: 0;
    width: auto;
    height: auto;
    overflow: visible;
    color: inherit;
    background: transparent;
  }

  .popup {
    position: fixed;
    inset: auto;
    isolation: isolate;
    max-width: var(--kk-popup-auto-size-available-width, none);
    max-height: var(--kk-popup-auto-size-available-height, none);
  }

  /* A âncora saiu de vista pela rolagem: não há mais o que apontar, e o popup sai do caminho. */
  :host([data-anchor-hidden]) .popup,
  :host([data-anchor-hidden]) .popup-hover-bridge {
    visibility: hidden;
  }

  .popup__arrow {
    position: absolute;
    width: calc(var(--kk-popup-arrow-size-diagonal) * 2);
    height: calc(var(--kk-popup-arrow-size-diagonal) * 2);
    rotate: 45deg;
    background: var(--kk-popup-arrow-color);
    z-index: -1;
  }

  /* Ponte de hover */
  .popup-hover-bridge {
    position: fixed;
    inset: 0;
    clip-path: polygon(
      var(--kk-popup-hover-bridge-top-left-x, 0) var(--kk-popup-hover-bridge-top-left-y, 0),
      var(--kk-popup-hover-bridge-top-right-x, 0) var(--kk-popup-hover-bridge-top-right-y, 0),
      var(--kk-popup-hover-bridge-bottom-right-x, 0) var(--kk-popup-hover-bridge-bottom-right-y, 0),
      var(--kk-popup-hover-bridge-bottom-left-x, 0) var(--kk-popup-hover-bridge-bottom-left-y, 0)
    );
  }

  /*
   * O Safari sem a API de popover (antes do 17): nada esconde o [popover]
   * fechado, e não há camada do topo. O estado aberto é o atributo que o
   * internal/popover.ts escreve, e a camada é o z-index dos menus.
   */
  @supports not selector(:popover-open) {
    .popup:not([data-popover-aberto]),
    .popup-hover-bridge:not([data-popover-aberto]) {
      display: none;
    }

    .popup,
    .popup-hover-bridge {
      z-index: var(--kk-z-index-dropdown);
    }
  }
`,km=typeof HTMLElement<`u`&&typeof HTMLElement.prototype.showPopover==`function`,Am=`data-popover-aberto`;function jm(e){return km?e.matches(`:popover-open`):e.hasAttribute(Am)}function Mm(e){jm(e)||(km?e.showPopover():e.setAttribute(Am,``))}function Nm(e){jm(e)&&(km?e.hidePopover():e.removeAttribute(Am))}var Pm={top:`bottom`,bottom:`top`,left:`right`,right:`left`};function Fm(e){return e.split(`-`)[0]}function Im(e){return e.split(`-`)[1]}function Lm(e){return e===`top`||e===`bottom`}function Rm(e){let t=Im(e),n=Pm[Fm(e)];return t===void 0?n:`${n}-${t}`}function zm(e,t){let n={esquerda:0,topo:0,direita:window.innerWidth,base:window.innerHeight},r=e===void 0?[]:Array.isArray(e)?e:[e];for(let e of r){let t=e.getBoundingClientRect();n.esquerda=Math.max(n.esquerda,t.left),n.topo=Math.max(n.topo,t.top),n.direita=Math.min(n.direita,t.right),n.base=Math.min(n.base,t.bottom)}return{esquerda:n.esquerda+t,topo:n.topo+t,direita:n.direita-t,base:n.base-t}}function Bm(e,t,n,r,i,a){let o=Fm(r),s=Im(r),c=0,l=0;return Lm(o)?(l=o===`top`?e.top-n-i:e.bottom+i,c=s===`start`?e.left:s===`end`?e.right-t:e.left+(e.width-t)/2,c+=a):(c=o===`left`?e.left-t-i:e.right+i,l=s===`start`?e.top:s===`end`?e.bottom-n:e.top+(e.height-n)/2,l+=a),{x:c,y:l}}function Vm(e,t,n,r,i){return Math.max(0,i.esquerda-e)+Math.max(0,i.topo-t)+Math.max(0,e+n-i.direita)+Math.max(0,t+r-i.base)}function Hm(e,t,n,r,i,a){switch(i){case`top`:return Math.max(0,a.topo-t);case`bottom`:return Math.max(0,t+r-a.base);case`left`:return Math.max(0,a.esquerda-e);case`right`:return Math.max(0,e+n-a.direita)}}function Um(e,t,n,r){let i=r.direita-r.esquerda,a=r.base-r.topo;switch(t){case`top`:return{largura:i,altura:e.top-r.topo-n};case`bottom`:return{largura:i,altura:r.base-e.bottom-n};case`left`:return{largura:e.left-r.esquerda-n,altura:a};case`right`:return{largura:r.direita-e.right-n,altura:a}}}function Wm(e){let t=e.contextElement??(e instanceof Element?e:void 0);if(t===void 0)return!1;let n=t.getBoundingClientRect();if(n.width===0&&n.height===0)return!0;for(let e=t.parentElement;e!==null;e=e.parentElement){let t=getComputedStyle(e);if(!/auto|scroll|hidden|clip/.test(t.overflow+t.overflowX+t.overflowY))continue;let r=e.getBoundingClientRect();if(n.bottom<=r.top||n.top>=r.bottom||n.right<=r.left||n.left>=r.right)return!0}return!1}function Gm(e,t,n){let r=n.distancia??0,i=n.desvio??0,a=e.getBoundingClientRect();if(n.espelhar!==void 0){let e=n.espelhar===`width`||n.espelhar===`both`,r=n.espelhar===`height`||n.espelhar===`both`;t.style.width=e?`${a.width}px`:``,t.style.height=r?`${a.height}px`:``}else t.style.width=``,t.style.height=``;let o=t.offsetWidth,s=t.offsetHeight,c=n.posicionamento,l=zm(n.virarLimite,n.virarPreenchimento??0);if(n.virar===!0){let e=[n.posicionamento,...n.virarAlternativas??[Rm(n.posicionamento)]],t=n.posicionamento,u=1/0,d=!1;for(let n of e){let{x:e,y:c}=Bm(a,o,s,n,r,i);if(Hm(e,c,o,s,Fm(n),l)===0){t=n,d=!0;break}let f=Vm(e,c,o,s,l);f<u&&(u=f,t=n)}c=d||(n.virarEstrategia??`melhor-encaixe`)===`melhor-encaixe`?t:n.posicionamento}let u=Fm(c),{x:d,y:f}=Bm(a,o,s,c,r,i);if(n.deslizar===!0){let e=zm(n.deslizarLimite,n.deslizarPreenchimento??0);Lm(u)?d=Math.min(Math.max(d,e.esquerda),Math.max(e.esquerda,e.direita-o)):f=Math.min(Math.max(f,e.topo),Math.max(e.topo,e.base-s))}let p=n.medirEspaco===!0?Um(a,u,r,zm(n.medirLimite,n.medirPreenchimento??0)):{largura:1/0,altura:1/0},ee={};if(n.seta!==void 0){let e=n.setaPreenchimento??0,t=Lm(u)?n.seta.offsetWidth:n.seta.offsetHeight;if(Lm(u)){let n=a.left+a.width/2-d-t/2;ee.x=Math.min(Math.max(n,e),o-t-e)}else{let n=a.top+a.height/2-f-t/2;ee.y=Math.min(Math.max(n,e),s-t-e)}}return{x:Math.round(d),y:Math.round(f),posicionamento:c,espacoLivre:p,ancoraOculta:Wm(e),seta:ee}}function Km(e,t,n){let r=e.contextElement??(e instanceof Element?e:void 0),i=[window];for(let e=r?.parentElement??null;e!==null;e=e.parentElement){let t=getComputedStyle(e);/auto|scroll|overlay/.test(t.overflow+t.overflowX+t.overflowY)&&i.push(e)}for(let e of i)e.addEventListener(`scroll`,n,{passive:!0,capture:!0});window.addEventListener(`resize`,n,{passive:!0});let a=new ResizeObserver(n);return r!==void 0&&a.observe(r),a.observe(t),n(),()=>{for(let e of i)e.removeEventListener(`scroll`,n,{capture:!0});window.removeEventListener(`resize`,n),a.disconnect()}}function qm(e){return(Array.isArray(e)?e:String(e).split(` `)).map(e=>e.trim()).filter(e=>e!==``)}function Jm(e){return typeof e==`object`&&!!e&&`getBoundingClientRect`in e&&(`contextElement`in e?e.contextElement instanceof Element:!0)}var Ym,Xm,Zm,Qm,$m,eh,th,nh,rh,ih,ah,oh,sh,ch,lh,uh,dh,fh,ph,mh,hh,gh,_h,vh,yh,L,bh,xh,Sh,Ch,wh,Th,Eh,Dh,Oh,kh,Ah,jh,Mh,Nh,Ph,Fh,Ih,Lh,Rh,zh,Bh,Vh,Hh,Uh,R=class extends (yh=A,vh=[yl(`.popup`)],_h=[yl(`.popup__arrow`)],gh=[yl(`.popup-hover-bridge`)],hh=[O()],mh=[O({type:Boolean,reflect:!0})],ph=[O({reflect:!0})],fh=[O({type:Number})],dh=[O({type:Number})],uh=[O({type:Boolean})],lh=[O({attribute:`arrow-placement`})],ch=[O({attribute:`arrow-padding`,type:Number})],sh=[O({type:Boolean})],oh=[O({attribute:`flip-fallback-placements`,converter:{fromAttribute:e=>e.split(` `).map(e=>e.trim()).filter(e=>e!==``),toAttribute:e=>e.join(` `)}})],ah=[O({attribute:`flip-fallback-strategy`})],ih=[O({type:Object})],rh=[O({attribute:`flip-padding`,type:Number})],nh=[O({type:Boolean})],th=[O({type:Object})],eh=[O({attribute:`shift-padding`,type:Number})],$m=[O({attribute:`auto-size`})],Qm=[O()],Zm=[O({type:Object})],Xm=[O({attribute:`auto-size-padding`,type:Number})],Ym=[O({attribute:`hover-bridge`,type:Boolean})],yh){constructor(){super(...arguments),_(this,`anchorEl`),_(this,`cleanup`),_(this,`localize`,new ol(this)),v(this,bh,h(L,8,this)),h(L,11,this),v(this,xh,h(L,12,this)),h(L,15,this),v(this,Sh,h(L,16,this)),h(L,19,this),v(this,Ch,h(L,20,this)),h(L,23,this),v(this,wh,h(L,24,this,!1)),h(L,27,this),v(this,Th,h(L,28,this,`top`)),h(L,31,this),v(this,Eh,h(L,32,this,0)),h(L,35,this),v(this,Dh,h(L,36,this,0)),h(L,39,this),v(this,Oh,h(L,40,this,!1)),h(L,43,this),v(this,kh,h(L,44,this,`anchor`)),h(L,47,this),v(this,Ah,h(L,48,this,10)),h(L,51,this),v(this,jh,h(L,52,this,!1)),h(L,55,this),v(this,Mh,h(L,56,this,``)),h(L,59,this),v(this,Nh,h(L,60,this,`best-fit`)),h(L,63,this),v(this,Ph,h(L,64,this)),h(L,67,this),v(this,Fh,h(L,68,this,0)),h(L,71,this),v(this,Ih,h(L,72,this,!1)),h(L,75,this),v(this,Lh,h(L,76,this)),h(L,79,this),v(this,Rh,h(L,80,this,0)),h(L,83,this),v(this,zh,h(L,84,this)),h(L,87,this),v(this,Bh,h(L,88,this)),h(L,91,this),v(this,Vh,h(L,92,this)),h(L,95,this),v(this,Hh,h(L,96,this,0)),h(L,99,this),v(this,Uh,h(L,100,this,!1)),h(L,103,this),_(this,`updateHoverBridge`,()=>{if(this.hoverBridge&&this.anchorEl){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes(`top`)||this.placement.includes(`bottom`),r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0;n?e.top<t.top?(r=e.left,i=e.bottom,a=e.right,o=e.bottom,s=t.left,c=t.top,l=t.right,u=t.top):(r=t.left,i=t.bottom,a=t.right,o=t.bottom,s=e.left,c=e.top,l=e.right,u=e.top):e.left<t.left?(r=e.right,i=e.top,a=t.left,o=t.top,s=e.right,c=e.bottom,l=t.left,u=t.bottom):(r=t.right,i=t.top,a=e.left,o=e.top,s=t.right,c=t.bottom,l=e.left,u=e.bottom),this.style.setProperty(`--kk-popup-hover-bridge-top-left-x`,`${r}px`),this.style.setProperty(`--kk-popup-hover-bridge-top-left-y`,`${i}px`),this.style.setProperty(`--kk-popup-hover-bridge-top-right-x`,`${a}px`),this.style.setProperty(`--kk-popup-hover-bridge-top-right-y`,`${o}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-left-x`,`${s}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-left-y`,`${c}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-right-x`,`${l}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-right-y`,`${u}px`)}})}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),(e.has(`active`)||e.has(`hoverBridge`))&&this.syncTopLayer(),e.has(`active`)&&(this.active?this.start():this.stop()),e.has(`anchor`)&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}syncTopLayer(){if(!this.isConnected||!this.popup||!this.hoverBridgeEl)return;let e=this.active&&this.hoverBridge;e&&!jm(this.hoverBridgeEl)&&Nm(this.popup),e?Mm(this.hoverBridgeEl):Nm(this.hoverBridgeEl),this.active?Mm(this.popup):Nm(this.popup)}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor==`string`){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchorEl=this.anchor instanceof Element||Jm(this.anchor)?this.anchor:this.querySelector(`[slot="anchor"]`);this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.active&&this.start()}start(){!this.anchorEl||!this.active||(this.cleanup=Km(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(e=>{this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute(`data-current-placement`),this.removeAttribute(`data-anchor-hidden`),this.style.removeProperty(`--kk-popup-auto-size-available-width`),this.style.removeProperty(`--kk-popup-auto-size-available-height`),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl)return;let{x:e,y:t,posicionamento:n,espacoLivre:r,ancoraOculta:i,seta:a}=Gm(this.anchorEl,this.popup,{posicionamento:this.placement,distancia:this.distance,desvio:this.skidding,virar:this.flip,...this.flipFallbackPlacements.length>0?{virarAlternativas:qm(this.flipFallbackPlacements)}:{},virarEstrategia:this.flipFallbackStrategy===`best-fit`?`melhor-encaixe`:`inicial`,virarLimite:this.flipBoundary,virarPreenchimento:this.flipPadding,deslizar:this.shift,deslizarLimite:this.shiftBoundary,deslizarPreenchimento:this.shiftPadding,medirEspaco:!!this.autoSize,medirLimite:this.autoSizeBoundary,medirPreenchimento:this.autoSizePadding,...this.sync?{espelhar:this.sync}:{},...this.arrow?{seta:this.arrowEl,setaPreenchimento:this.arrowPadding}:{}});if(this.setAttribute(`data-current-placement`,n),this.toggleAttribute(`data-anchor-hidden`,i),this.autoSize===`vertical`||this.autoSize===`both`?this.style.setProperty(`--kk-popup-auto-size-available-height`,`${r.altura}px`):this.style.removeProperty(`--kk-popup-auto-size-available-height`),this.autoSize===`horizontal`||this.autoSize===`both`?this.style.setProperty(`--kk-popup-auto-size-available-width`,`${r.largura}px`):this.style.removeProperty(`--kk-popup-auto-size-available-width`),Object.assign(this.popup.style,{left:`${e}px`,top:`${t}px`}),this.arrow){let e=this.localize.dir()===`rtl`,t={top:`bottom`,right:`left`,bottom:`top`,left:`right`}[n.split(`-`)[0]],r=``,i=``,o=``,s=``;if(this.arrowPlacement===`start`){let t=typeof a.x==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``;r=typeof a.y==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``,i=e?t:``,s=e?``:t}else if(this.arrowPlacement===`end`){let t=typeof a.x==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``;i=e?``:t,s=e?t:``,o=typeof a.y==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``}else this.arrowPlacement===`center`?(s=typeof a.x==`number`?`calc(50% - var(--kk-popup-arrow-size-diagonal))`:``,r=typeof a.y==`number`?`calc(50% - var(--kk-popup-arrow-size-diagonal))`:``):(s=typeof a.x==`number`?`${a.x}px`:``,r=typeof a.y==`number`?`${a.y}px`:``);Object.assign(this.arrowEl.style,{top:r,right:i,bottom:o,left:s,[t]:`calc(var(--kk-popup-arrow-size-diagonal) * -1)`})}requestAnimationFrame(()=>this.updateHoverBridge()),this.emit(`kk-reposition`)}render(){return b`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span part="hover-bridge" class="popup-hover-bridge" popover="manual"></span>

      <div
        part="popup"
        popover="manual"
        class=${D({popup:!0,"popup--has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?b`<div part="arrow" class="popup__arrow" role="presentation"></div>`:``}
      </div>
    `}};L=p(yh),bh=new WeakMap,xh=new WeakMap,Sh=new WeakMap,Ch=new WeakMap,wh=new WeakMap,Th=new WeakMap,Eh=new WeakMap,Dh=new WeakMap,Oh=new WeakMap,kh=new WeakMap,Ah=new WeakMap,jh=new WeakMap,Mh=new WeakMap,Nh=new WeakMap,Ph=new WeakMap,Fh=new WeakMap,Ih=new WeakMap,Lh=new WeakMap,Rh=new WeakMap,zh=new WeakMap,Bh=new WeakMap,Vh=new WeakMap,Hh=new WeakMap,Uh=new WeakMap,g(L,4,`popup`,vh,R,bh),g(L,4,`arrowEl`,_h,R,xh),g(L,4,`hoverBridgeEl`,gh,R,Sh),g(L,4,`anchor`,hh,R,Ch),g(L,4,`active`,mh,R,wh),g(L,4,`placement`,ph,R,Th),g(L,4,`distance`,fh,R,Eh),g(L,4,`skidding`,dh,R,Dh),g(L,4,`arrow`,uh,R,Oh),g(L,4,`arrowPlacement`,lh,R,kh),g(L,4,`arrowPadding`,ch,R,Ah),g(L,4,`flip`,sh,R,jh),g(L,4,`flipFallbackPlacements`,oh,R,Mh),g(L,4,`flipFallbackStrategy`,ah,R,Nh),g(L,4,`flipBoundary`,ih,R,Ph),g(L,4,`flipPadding`,rh,R,Fh),g(L,4,`shift`,nh,R,Ih),g(L,4,`shiftBoundary`,th,R,Lh),g(L,4,`shiftPadding`,eh,R,Rh),g(L,4,`autoSize`,$m,R,zh),g(L,4,`sync`,Qm,R,Bh),g(L,4,`autoSizeBoundary`,Zm,R,Vh),g(L,4,`autoSizePadding`,Xm,R,Hh),g(L,4,`hoverBridge`,Ym,R,Uh),m(L,R),_(R,`styles`,[hl,Om]);var Wh=y`
  :host {
    display: block;
  }

  .input {
    flex: 1 1 auto;
    display: inline-flex;
    align-items: stretch;
    justify-content: start;
    position: relative;
    width: 100%;
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-input-font-weight);
    letter-spacing: var(--kk-input-letter-spacing);
    vertical-align: middle;
    overflow: hidden;
    cursor: text;
    transition:
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) border,
      var(--kk-transition-fast) box-shadow,
      var(--kk-transition-fast) background-color;
  }

  /* Campo padrão */
  .input--standard {
    background-color: var(--kk-input-background-color);
    border: solid var(--kk-input-border-width) var(--kk-input-border-color);
  }

  :host(:not(:state(--disabled))) .input--standard:hover {
    background-color: var(--kk-input-background-color-hover);
    border-color: var(--kk-input-border-color-hover);
  }

  :host(:state(--focused):not(:state(--disabled))) .input--standard {
    background-color: var(--kk-input-background-color-focus);
    border-color: var(--kk-input-border-color-focus);
    box-shadow: 0 0 0 var(--kk-focus-ring-width) var(--kk-input-focus-ring-color);
  }

  :host(:state(--focused):not(:state(--disabled))) .input--standard .input__control {
    color: var(--kk-input-color-focus);
  }

  :host(:state(--disabled)) .input.input--standard {
    background-color: var(--kk-input-background-color-disabled);
    border-color: var(--kk-input-border-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  :host(:state(--disabled)) .input.input--standard .input__control {
    color: var(--kk-input-color-disabled);
  }

  :host(:state(--disabled)) .input.input--standard .input__control::placeholder {
    color: var(--kk-input-placeholder-color-disabled);
  }

  /* Validation */
  :host(:state(--invalid)) .input--standard {
    border-color: var(--kk-color-danger-600);
  }

  :host(:state(--invalid):state(--focused)) .input--standard {
    /*
     * Sem light-dark() aqui: dentro de uma folha de componente ele não passa pelo
     * rebaixamento do build do Note, e o Safari anterior ao 17.5 descartava o
     * anel inteiro. Metade do vermelho sobre o fundo serve aos dois temas.
     */
    box-shadow: 0 0 0 var(--kk-focus-ring-width) color-mix(in srgb, var(--kk-color-danger-600), transparent 50%);
  }

  /* Campo preenchido */
  .input--filled {
    border: none;
    background-color: var(--kk-input-filled-background-color);
    color: var(--kk-input-color);
  }

  :host(:not(:state(--disabled))) .input--filled:hover {
    background-color: var(--kk-input-filled-background-color-hover);
  }

  :host(:state(--focused):not(:state(--disabled))) .input--filled {
    background-color: var(--kk-input-filled-background-color-focus);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  :host(:state(--disabled)) .input.input--filled {
    background-color: var(--kk-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .input__control {
    flex: 1 1 auto;
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    min-width: 0;
    height: 100%;
    color: var(--kk-input-color);
    border: none;
    box-shadow: none;
    padding: 0;
    margin: 0;
    cursor: inherit;
    -webkit-appearance: none;
  }

  .input__control::-webkit-search-decoration,
  .input__control::-webkit-search-cancel-button,
  .input__control::-webkit-search-results-button,
  .input__control::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  .input__control:-webkit-autofill,
  .input__control:-webkit-autofill:hover,
  .input__control:-webkit-autofill:focus,
  .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--kk-input-height-large) var(--kk-input-background-color-hover) inset !important;
    -webkit-text-fill-color: var(--kk-color-primary-500);
    caret-color: var(--kk-input-color);
  }

  .input--filled .input__control:-webkit-autofill,
  .input--filled .input__control:-webkit-autofill:hover,
  .input--filled .input__control:-webkit-autofill:focus,
  .input--filled .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--kk-input-height-large) var(--kk-input-filled-background-color) inset !important;
  }

  .input__control::placeholder {
    color: var(--kk-input-placeholder-color);
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:not(:state(--disabled))) .input:hover .input__control {
    color: var(--kk-input-color-hover);
  }

  .input__control:focus {
    outline: none;
  }

  /*
   * Sem fundo próprio: prefixo e sufixo são partes do campo, não etiquetas
   * grudadas nele. Pintá-los com um tom seu os separava do miolo — e separava
   * de um jeito que nenhum ajuste de token consertava, porque o campo tem três
   * fundos (normal, preenchido, desabilitado) e um tom fixo só podia acertar
   * um. Transparente, os três acertam sozinhos.
   */
  .input__prefix,
  .input__suffix {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    cursor: default;
    background-color: transparent;
  }

  .input__prefix ::slotted(kk-icon),
  .input__suffix ::slotted(kk-icon) {
    color: var(--kk-input-icon-color);
  }

  /*
   * Modificadores de tamanho
   */

  .input--small {
    border-radius: var(--kk-input-border-radius-small);
    font-size: var(--kk-input-font-size-small);
    height: var(--kk-input-height-small);
  }

  .input--small .input__control {
    height: calc(var(--kk-input-height-small) - var(--kk-input-border-width) * 2);
    padding: 0 var(--kk-input-spacing-small);
  }

  .input--small .input__clear,
  .input--small .input__password-toggle {
    width: calc(1em + var(--kk-input-spacing-small) * 2);
  }

  .input--small .input__prefix ::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-small);
    padding-inline-end: var(--kk-input-spacing-small);
  }

  .input--small .input__suffix ::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-small);
  }

  .input--medium {
    border-radius: var(--kk-input-border-radius-medium);
    font-size: var(--kk-input-font-size-medium);
    height: var(--kk-input-height-medium);
  }

  .input--medium .input__control {
    height: calc(var(--kk-input-height-medium) - var(--kk-input-border-width) * 2);
    padding: 0 var(--kk-input-spacing-medium);
  }

  .input--medium .input__clear,
  .input--medium .input__password-toggle {
    width: calc(1em + var(--kk-input-spacing-medium) * 2);
  }

  .input--medium .input__prefix ::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-medium);
    padding-inline-end: var(--kk-input-spacing-medium);
  }

  .input--medium .input__suffix ::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-medium);
  }

  .input--large {
    border-radius: var(--kk-input-border-radius-large);
    font-size: var(--kk-input-font-size-large);
    height: var(--kk-input-height-large);
  }

  .input--large .input__control {
    height: calc(var(--kk-input-height-large) - var(--kk-input-border-width) * 2);
    padding: 0 var(--kk-input-spacing-large);
  }

  .input--large .input__clear,
  .input--large .input__password-toggle {
    width: calc(1em + var(--kk-input-spacing-large) * 2);
  }

  .input--large .input__prefix ::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-large);
    padding-inline-end: var(--kk-input-spacing-large);
  }

  .input--large .input__suffix ::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-large);
  }

  /*
   * Modificador pill
   */

  .input--pill.input--small {
    border-radius: var(--kk-input-height-small);
  }

  .input--pill.input--medium {
    border-radius: var(--kk-input-height-medium);
  }

  .input--pill.input--large {
    border-radius: var(--kk-input-height-large);
  }

  /*
   * Limpar + mostrar senha
   */

  .input__clear,
  .input__password-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: inherit;
    color: var(--kk-input-icon-color);
    border: none;
    background: none;
    padding: 0;
    transition: var(--kk-transition-fast) color;
    cursor: pointer;
  }

  .input__clear:hover,
  .input__password-toggle:hover {
    color: var(--kk-input-icon-color-hover);
  }

  .input__clear:focus,
  .input__password-toggle:focus {
    outline: none;
  }

  /* Sem o botão de senha do próprio Edge. */
  ::-ms-reveal {
    display: none;
  }

  /* Sem as setas do campo numérico do navegador. */
  .input--no-spin-buttons input[type='number']::-webkit-outer-spin-button,
  .input--no-spin-buttons input[type='number']::-webkit-inner-spin-button {
    -webkit-appearance: none;
    display: none;
  }

  .input--no-spin-buttons input[type='number'] {
    -moz-appearance: textfield;
  }

  /*
   * O alto contraste do sistema (forced-colors) apaga toda box-shadow, e o anel
   * de foco deste campo é uma: quem navega por teclado perdia de vista em que
   * campo está. Ali o foco vira contorno na cor de destaque do sistema.
   */
  @media (forced-colors: active) {
    :host(:state(--focused)) .input--standard,
    :host(:state(--focused)) .input--filled {
      outline: var(--kk-focus-ring-width) solid Highlight;
      outline-offset: var(--kk-focus-ring-offset);
    }
  }
`,Gh,Kh,qh,Jh,Yh,Xh,Zh,Qh,$h,eg,tg,ng,rg,ig,ag,og,sg,cg,lg,ug,dg,fg,pg,mg,hg,gg,_g,vg,yg,bg,xg,Sg,Cg,wg,Tg,Eg,Dg,Og,z,kg,Ag,jg,Mg,Ng,Pg,Fg,Ig,Lg,Rg,zg,Bg,Vg,Hg,Ug,Wg,Gg,Kg,qg,Jg,Yg,Xg,Zg,Qg,$g,e_,t_,n_,r_,i_,a_,o_,s_,B=class extends (Og=A,Dg=[yl(`.input__control`)],Eg=[k()],Tg=[O()],wg=[O({reflect:!0})],Cg=[O()],Sg=[O()],xg=[xl()],bg=[O({reflect:!0})],yg=[O({type:Boolean,reflect:!0})],vg=[O({type:Boolean,reflect:!0})],_g=[O()],gg=[O({attribute:`help-text`})],hg=[O({type:Boolean})],mg=[O({type:Boolean,reflect:!0})],pg=[O()],fg=[O({type:Boolean,reflect:!0})],dg=[O({attribute:`password-toggle`,type:Boolean})],ug=[O({attribute:`password-visible`,type:Boolean})],lg=[O({attribute:`no-spin-buttons`,type:Boolean})],cg=[O({reflect:!0,converter:_d})],sg=[O({type:Boolean,reflect:!0})],og=[O()],ag=[O({type:Number})],ig=[O({type:Number})],rg=[O()],ng=[O()],tg=[O()],eg=[O()],$h=[O({converter:{fromAttribute:e=>e!==`off`,toAttribute:e=>e?`on`:`off`}})],Qh=[O()],Zh=[O({type:Boolean})],Xh=[O()],Yh=[O({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],Jh=[O()],qh=[wl(`disabled`,{waitUntilFirstUpdate:!0})],Kh=[wl(`step`,{waitUntilFirstUpdate:!0})],Gh=[wl(`value`,{waitUntilFirstUpdate:!0})],Og){constructor(){super(...arguments),h(z,5,this),_(this,`validade`,new Pf(this,{interacaoEm:[`kk-blur`,`kk-input`]})),_(this,`hasSlotController`,new Yl(this,`help-text`,`label`)),_(this,`localize`,new ol(this)),v(this,kg,h(z,8,this)),h(z,11,this),v(this,Ag,h(z,12,this,!1)),h(z,15,this),v(this,jg,h(z,16,this,``)),h(z,19,this),_(this,`__numberInput`,Object.assign(document.createElement(`input`),{type:`number`})),_(this,`__dateInput`,Object.assign(document.createElement(`input`),{type:`date`})),v(this,Mg,h(z,20,this,`text`)),h(z,23,this),v(this,Ng,h(z,24,this,``)),h(z,27,this),v(this,Pg,h(z,28,this,``)),h(z,31,this),_(this,`defaultValue`,h(z,140,this,``)),h(z,143,this),v(this,Fg,h(z,32,this,`medium`)),h(z,35,this),v(this,Ig,h(z,36,this,!1)),h(z,39,this),v(this,Lg,h(z,40,this,!1)),h(z,43,this),v(this,Rg,h(z,44,this,``)),h(z,47,this),v(this,zg,h(z,48,this,``)),h(z,51,this),v(this,Bg,h(z,52,this,!1)),h(z,55,this),v(this,Vg,h(z,56,this,!1)),h(z,59,this),v(this,Hg,h(z,60,this,``)),h(z,63,this),v(this,Ug,h(z,64,this,!1)),h(z,67,this),v(this,Wg,h(z,68,this,!1)),h(z,71,this),v(this,Gg,h(z,72,this,!1)),h(z,75,this),v(this,Kg,h(z,76,this,!1)),h(z,79,this),v(this,qg,h(z,80,this,``)),h(z,83,this),v(this,Jg,h(z,84,this,!1)),h(z,87,this),v(this,Yg,h(z,88,this)),h(z,91,this),v(this,Xg,h(z,92,this)),h(z,95,this),v(this,Zg,h(z,96,this)),h(z,99,this),v(this,Qg,h(z,100,this)),h(z,103,this),v(this,$g,h(z,104,this)),h(z,107,this),v(this,e_,h(z,108,this)),h(z,111,this),v(this,t_,h(z,112,this)),h(z,115,this),v(this,n_,h(z,116,this,!0)),h(z,119,this),v(this,r_,h(z,120,this)),h(z,123,this),v(this,i_,h(z,124,this)),h(z,127,this),v(this,a_,h(z,128,this)),h(z,131,this),v(this,o_,h(z,132,this,!0)),h(z,135,this),v(this,s_,h(z,136,this)),h(z,139,this)}get valueAsDate(){return this.__dateInput.type=this.type,this.__dateInput.value=this.value,this.input?.valueAsDate||this.__dateInput.valueAsDate}set valueAsDate(e){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=e,this.value=this.__dateInput.value}get valueAsNumber(){return this.__numberInput.value=this.value,this.input?.valueAsNumber||this.__numberInput.valueAsNumber}set valueAsNumber(e){this.__numberInput.valueAsNumber=e,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.value),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleChange(){this.value=this.input.value,this.emit(`kk-change`)}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.emit(`kk-clear`),this.emit(`kk-input`),this.emit(`kk-change`)),this.input.focus()}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleInput(){this.value=this.input.value,this.updateValidity(),this.emit(`kk-input`)}handleKeyDown(e){let t=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key===`Enter`&&!t&&setTimeout(()=>{if(!e.defaultPrevented&&!e.isComposing){let e=this._internals.form;typeof e?.requestSubmit==`function`?e.requestSubmit():e?.dispatchEvent(new Event(`submit`,{bubbles:!0,cancelable:!0}))}})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.input.disabled=this.disabled,this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}async handleValueChange(){this._internals.setFormValue(this.value),await this.updateComplete,this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){`showPicker`in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){let e=this.input.validity.valid;this.toggleState(`--empty`,!this.value),this.validade.aplicar(e,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(this.input.validity,Mf(this.input),this.input)}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value==`number`||this.value.length>0);return b`
      <div
        part="form-control"
        class=${D({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${n?`false`:`true`}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${D({input:!0,"input--small":this.size===`small`,"input--medium":this.size===`medium`,"input--large":this.size===`large`,"input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
          >
            <span part="prefix" class="input__prefix">
              <slot name="prefix"></slot>
            </span>

            <input
              part="input"
              id="input"
              class="input__control"
              type=${this.type===`password`&&this.passwordVisible?`text`:this.type}
              title=${this.title}
              name=${T(this.name)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${T(this.placeholder)}
              minlength=${T(this.minlength)}
              maxlength=${T(this.maxlength)}
              min=${T(this.min)}
              max=${T(this.max)}
              step=${T(this.step)}
              .value=${Xp(this.value)}
              autocapitalize=${T(this.autocapitalize)}
              autocomplete=${T(this.autocomplete)}
              autocorrect=${this.autocorrect?`on`:`off`}
              ?autofocus=${this.autofocus}
              spellcheck=${this.spellcheck}
              pattern=${T(this.pattern)}
              enterkeyhint=${T(this.enterkeyhint)}
              inputmode=${T(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @keydown=${this.handleKeyDown}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            />

            ${i?b`
                  <button
                    part="clear-button"
                    class="input__clear"
                    type="button"
                    aria-label=${this.localize.term(`clearEntry`)}
                    @click=${this.handleClearClick}
                    tabindex="-1"
                  >
                    <slot name="clear-icon">
                      <kk-icon name="circle-x" library="system"></kk-icon>
                    </slot>
                  </button>
                `:``}
            ${this.passwordToggle&&!this.disabled?b`
                  <button
                    part="password-toggle-button"
                    class="input__password-toggle"
                    type="button"
                    aria-label=${this.localize.term(this.passwordVisible?`hidePassword`:`showPassword`)}
                    @click=${this.handlePasswordToggle}
                    tabindex="-1"
                  >
                    ${this.passwordVisible?b`
                          <slot name="show-password-icon">
                            <kk-icon name="eye-off" library="system"></kk-icon>
                          </slot>
                        `:b`
                          <slot name="hide-password-icon">
                            <kk-icon name="eye" library="system"></kk-icon>
                          </slot>
                        `}
                  </button>
                `:``}

            <span part="suffix" class="input__suffix">
              <slot name="suffix"></slot>
            </span>
          </div>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};z=p(Og),kg=new WeakMap,Ag=new WeakMap,jg=new WeakMap,Mg=new WeakMap,Ng=new WeakMap,Pg=new WeakMap,Fg=new WeakMap,Ig=new WeakMap,Lg=new WeakMap,Rg=new WeakMap,zg=new WeakMap,Bg=new WeakMap,Vg=new WeakMap,Hg=new WeakMap,Ug=new WeakMap,Wg=new WeakMap,Gg=new WeakMap,Kg=new WeakMap,qg=new WeakMap,Jg=new WeakMap,Yg=new WeakMap,Xg=new WeakMap,Zg=new WeakMap,Qg=new WeakMap,$g=new WeakMap,e_=new WeakMap,t_=new WeakMap,n_=new WeakMap,r_=new WeakMap,i_=new WeakMap,a_=new WeakMap,o_=new WeakMap,s_=new WeakMap,g(z,4,`input`,Dg,B,kg),g(z,4,`hasFocus`,Eg,B,Ag),g(z,4,`title`,Tg,B,jg),g(z,4,`type`,wg,B,Mg),g(z,4,`name`,Cg,B,Ng),g(z,4,`value`,Sg,B,Pg),g(z,4,`size`,bg,B,Fg),g(z,4,`filled`,yg,B,Ig),g(z,4,`pill`,vg,B,Lg),g(z,4,`label`,_g,B,Rg),g(z,4,`helpText`,gg,B,zg),g(z,4,`clearable`,hg,B,Bg),g(z,4,`disabled`,mg,B,Vg),g(z,4,`placeholder`,pg,B,Hg),g(z,4,`readonly`,fg,B,Ug),g(z,4,`passwordToggle`,dg,B,Wg),g(z,4,`passwordVisible`,ug,B,Gg),g(z,4,`noSpinButtons`,lg,B,Kg),g(z,4,`form`,cg,B,qg),g(z,4,`required`,sg,B,Jg),g(z,4,`pattern`,og,B,Yg),g(z,4,`minlength`,ag,B,Xg),g(z,4,`maxlength`,ig,B,Zg),g(z,4,`min`,rg,B,Qg),g(z,4,`max`,ng,B,$g),g(z,4,`step`,tg,B,e_),g(z,4,`autocapitalize`,eg,B,t_),g(z,4,`autocorrect`,$h,B,n_),g(z,4,`autocomplete`,Qh,B,r_),g(z,4,`autofocus`,Zh,B,i_),g(z,4,`enterkeyhint`,Xh,B,a_),g(z,4,`spellcheck`,Yh,B,o_),g(z,4,`inputmode`,Jh,B,s_),g(z,1,`handleDisabledChange`,qh,B),g(z,1,`handleStepChange`,Kh,B),g(z,1,`handleValueChange`,Gh,B),g(z,5,`defaultValue`,xg,B),m(z,B),_(B,`styles`,[hl,Zp,Wh]),_(B,`dependencies`,{"kk-icon":Au}),_(B,`formAssociated`,!0);var c_=y`
  :host {
    --kk-calendar-day-size: var(--kk-input-height-medium);
    --kk-calendar-selected-color: var(--kk-color-primary-600);
    --kk-calendar-weekend-color: var(--kk-color-danger-700);
    --kk-calendar-holiday-color: var(--kk-color-danger-700);

    display: inline-block;
    color: var(--kk-color-neutral-900);
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-small);
  }

  .calendario {
    display: inline-flex;
    flex-direction: column;
    gap: var(--kk-spacing-x-small);
    padding: var(--kk-spacing-small);
    background-color: var(--kk-panel-background-color);
    border: var(--kk-panel-border-width) solid var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-large);
  }

  .calendario--desabilitado {
    opacity: 0.5;
  }

  .calendario__corpo {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kk-spacing-large);
  }

  .calendario--deslizavel .calendario__corpo {
    touch-action: pan-y;
  }

  .calendario__mes {
    display: flex;
    flex-direction: column;
    gap: var(--kk-spacing-2x-small);
  }

  .calendario__cabecalho {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--kk-spacing-2x-small);
  }

  .calendario__seta,
  .calendario__seta-vazia {
    flex: 0 0 auto;
    inline-size: var(--kk-calendar-day-size);
    font-size: var(--kk-font-size-large);
  }

  .calendario__titulo {
    display: flex;
    flex: 1 1 auto;
    justify-content: center;
    gap: var(--kk-spacing-3x-small);
  }

  .calendario__botao-titulo,
  .calendario__rotulo {
    padding: var(--kk-spacing-3x-small) var(--kk-spacing-x-small);
    border: none;
    border-radius: var(--kk-border-radius-medium);
    background: none;
    color: inherit;
    font: inherit;
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-semibold);
    text-transform: capitalize;
  }

  .calendario__botao-titulo {
    cursor: pointer;
  }

  .calendario__botao-titulo:hover:not(:disabled) {
    background-color: var(--kk-surface-muted);
  }

  .calendario__botao-titulo:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .calendario__grade,
  .calendario__escolha {
    display: flex;
    flex-direction: column;
    gap: var(--kk-spacing-3x-small);
  }

  .calendario__fileira {
    display: grid;
    grid-template-columns: repeat(7, var(--kk-calendar-day-size));
    gap: var(--kk-spacing-3x-small) 0;
  }

  .calendario--com-semanas .calendario__fileira {
    grid-template-columns: repeat(8, var(--kk-calendar-day-size));
  }

  .calendario__cabeca {
    display: flex;
  }

  .calendario__dia-da-semana,
  .calendario__numero-da-semana,
  .calendario__semana-rotulo {
    display: flex;
    align-items: center;
    justify-content: center;
    inline-size: var(--kk-calendar-day-size);
    block-size: calc(var(--kk-calendar-day-size) * 0.75);
    padding: 0;
    border: none;
    background: none;
    color: var(--kk-color-text-muted);
    font: inherit;
    font-size: var(--kk-font-size-x-small);
    font-weight: var(--kk-font-weight-semibold);
    text-transform: uppercase;
  }

  .calendario__dia-da-semana,
  .calendario__numero-da-semana {
    cursor: pointer;
  }

  .calendario__numero-da-semana {
    block-size: var(--kk-calendar-day-size);
    text-transform: none;
  }

  .calendario__dia {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    inline-size: var(--kk-calendar-day-size);
    min-block-size: var(--kk-calendar-day-size);
    border-radius: var(--kk-border-radius-medium);
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    transition:
      var(--kk-transition-fast) background-color,
      var(--kk-transition-fast) color;
  }

  .calendario__dia:hover:not(.calendario__dia--desabilitado):not(.calendario__dia--escolhido) {
    background-color: var(--kk-surface-muted);
  }

  .calendario__dia:focus-visible,
  .calendario__celula:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
    z-index: 1;
  }

  .calendario__dia--vazio {
    cursor: default;
  }

  .calendario__dia--fim-de-semana .calendario__numero {
    color: var(--kk-calendar-weekend-color);
  }

  .calendario__dia--feriado .calendario__numero {
    color: var(--kk-calendar-holiday-color);
    font-weight: var(--kk-font-weight-bold);
  }

  .calendario__dia--fora,
  .calendario__dia--fora .calendario__numero {
    color: var(--kk-color-text-muted);
  }

  .calendario__dia--hoje {
    box-shadow: inset 0 0 0 1px var(--kk-calendar-selected-color);
  }

  .calendario__dia--hoje .calendario__numero {
    font-weight: var(--kk-font-weight-bold);
  }

  /* O meio do período é tinta do acento, e as pontas, cor cheia: a faixa se lê inteira. */
  .calendario__dia--na-faixa {
    border-radius: 0;
    background-image: linear-gradient(
      color-mix(in oklab, var(--kk-calendar-selected-color) var(--kk-tint-strength), transparent),
      color-mix(in oklab, var(--kk-calendar-selected-color) var(--kk-tint-strength), transparent)
    );
  }

  .calendario__dia--previa {
    background-image: linear-gradient(
      color-mix(in oklab, var(--kk-calendar-selected-color) var(--kk-tint-strength), transparent),
      color-mix(in oklab, var(--kk-calendar-selected-color) var(--kk-tint-strength), transparent)
    );
    outline: 1px dashed var(--kk-calendar-selected-color);
    outline-offset: -1px;
  }

  .calendario__dia--escolhido,
  .calendario__celula--escolhida {
    background-color: var(--kk-calendar-selected-color);
    color: var(--kk-color-neutral-0);
  }

  .calendario__dia--escolhido .calendario__numero {
    color: var(--kk-color-neutral-0);
  }

  .calendario__dia--inicio:not(.calendario__dia--fim) {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  .calendario__dia--fim:not(.calendario__dia--inicio) {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  .calendario__dia--desabilitado,
  .calendario__celula--desabilitada {
    color: var(--kk-color-text-muted);
    opacity: 0.4;
    cursor: not-allowed;
  }

  .calendario__dia--desabilitado .calendario__numero {
    text-decoration: line-through;
  }

  .calendario__marca {
    position: absolute;
    inset-block-end: var(--kk-spacing-3x-small);
    inline-size: var(--kk-spacing-2x-small);
    block-size: var(--kk-spacing-2x-small);
    border-radius: var(--kk-border-radius-circle);
    background-color: var(--kk-color-primary-600);
  }

  .calendario__marca--success {
    background-color: var(--kk-color-success-600);
  }

  .calendario__marca--warning {
    background-color: var(--kk-color-warning-600);
  }

  .calendario__marca--danger {
    background-color: var(--kk-color-danger-600);
  }

  .calendario__marca--neutral {
    background-color: var(--kk-color-neutral-600);
  }

  .calendario__dia--escolhido .calendario__marca {
    background-color: var(--kk-color-neutral-0);
  }

  .calendario__extra {
    font-size: var(--kk-font-size-2x-small);
    line-height: 1;
    color: var(--kk-color-text-muted);
  }

  .calendario__dia--escolhido .calendario__extra {
    color: var(--kk-color-neutral-0);
  }

  /* A contagem de dias do período em curso, sobre o dia em que ele terminaria. */
  .calendario__dia[data-dica]::after {
    content: attr(data-dica);
    position: absolute;
    inset-block-end: calc(100% + var(--kk-spacing-3x-small));
    inset-inline-start: 50%;
    z-index: 2;
    translate: -50% 0;
    padding: var(--kk-spacing-3x-small) var(--kk-spacing-x-small);
    border-radius: var(--kk-border-radius-medium);
    background-color: var(--kk-tooltip-background-color);
    color: var(--kk-tooltip-color);
    font-size: var(--kk-font-size-x-small);
    white-space: nowrap;
    pointer-events: none;
  }

  .calendario__fileira-de-escolha {
    display: grid;
    grid-template-columns: repeat(3, calc(var(--kk-calendar-day-size) * 7 / 3));
    gap: var(--kk-spacing-2x-small);
  }

  .calendario--com-semanas .calendario__fileira-de-escolha {
    grid-template-columns: repeat(3, calc(var(--kk-calendar-day-size) * 8 / 3));
  }

  .calendario__celula {
    display: flex;
    align-items: center;
    justify-content: center;
    min-block-size: calc(var(--kk-calendar-day-size) * 1.25);
    border-radius: var(--kk-border-radius-medium);
    text-transform: capitalize;
    cursor: pointer;
  }

  .calendario__celula:hover:not(.calendario__celula--desabilitada):not(.calendario__celula--escolhida) {
    background-color: var(--kk-surface-muted);
  }

  .calendario__celula--atual:not(.calendario__celula--escolhida) {
    box-shadow: inset 0 0 0 1px var(--kk-calendar-selected-color);
  }

  .calendario__rodape {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--kk-spacing-small);
  }

  .calendario__hora {
    flex: 1 1 auto;
  }

  .calendario__recolher {
    margin-inline-start: auto;
    transition: rotate var(--kk-transition-fast);
  }

  .calendario__recolher--aberto {
    rotate: 180deg;
  }

  @media (forced-colors: active) {
    .calendario__dia--escolhido,
    .calendario__celula--escolhida {
      background-color: Highlight;
      color: HighlightText;
    }

    .calendario__dia--hoje {
      outline: 1px solid CanvasText;
    }
  }
`,l_={dias:new Set,faixas:[]};function u_(e){let t=Array.isArray(e)?e:String(e??``).split(/[\s,]+/),n=new Set,r=[];for(let e of t){let[t=``,i]=e.trim().split(`:`);i===void 0?Ts(t)&&n.add(t):Ts(t)&&Ts(i)&&r.push(t<=i?[t,i]:[i,t])}return{dias:n,faixas:r}}function d_(e,t){return e.dias.has(t)||e.faixas.some(([e,n])=>t>=e&&t<=n)}function f_(e){return e.dias.size===0&&e.faixas.length===0}function p_(e){let t=Array.isArray(e)?e:String(e??``).split(/[\s,]+/);return[...new Set(t.map(Number).filter(e=>Number.isInteger(e)&&e>=0&&e<=6))]}function m_(e){return e-(e%12+12)%12}function h_(e,t){return t.min!==void 0&&t.min!==``&&e<t.min||t.max!==void 0&&t.max!==``&&e>t.max||t.passadoDesabilitado&&e<t.hoje||t.hojeDesabilitado&&e===t.hoje||t.diasDesabilitados.includes(Is(e))||!f_(t.permitidas)&&!d_(t.permitidas,e)?!0:d_(t.desabilitadas,e)}function g_(e,t,n=366){let r=e;for(let i=1;i<=n;i++){let n=Ds(e,-i);if(h_(n,t))break;r=n}let i=e;for(let r=1;r<=n;r++){let n=Ds(e,r);if(h_(n,t))break;i=n}return[r,i]}function __(e){let t=String(e??``).split(/\s+/).map(e=>e.slice(0,10)).filter(Ts);return[...new Set(t)].sort()}function v_(e){return/T(\d{2}:\d{2})/.exec(String(e??``))?.[1]??``}var y_={fromAttribute:e=>(e??``).split(/[\s,]+/).filter(Boolean)},b_={fromAttribute:e=>p_(e)};function x_(e){return[Number(e.slice(0,4)),Number(e.slice(5,7))]}var S_,C_,w_,T_,E_,D_,O_,k_,A_,j_,M_,N_,P_,F_,I_,L_,R_,z_,B_,V_,H_,U_,W_,G_,K_,q_,J_,Y_,X_,Z_,Q_,$_,e1,t1,n1,r1,i1,a1,o1,s1,c1,l1,V,u1,d1,f1,p1,m1,h1,g1,_1,v1,y1,b1,x1,S1,C1,w1,T1,E1,D1,O1,k1,A1,j1,M1,N1,P1,F1,I1,L1,R1,z1,B1,V1,H1,U1,W1,G1,K1,q1,J1,Y1,H=class extends (l1=A,c1=[k()],s1=[k()],o1=[k()],a1=[k()],i1=[k()],r1=[O()],n1=[O()],t1=[xl()],e1=[O({reflect:!0})],$_=[O({reflect:!0})],Q_=[O({type:Number})],Z_=[O({type:Number})],X_=[O()],Y_=[O()],J_=[O()],q_=[O({attribute:`first-day-of-week`,type:Number})],K_=[O({attribute:`disabled-dates`,converter:y_})],G_=[O({attribute:`enabled-dates`,converter:y_})],W_=[O({attribute:`disabled-weekdays`,converter:b_})],U_=[O({attribute:`disable-past`,type:Boolean})],H_=[O({attribute:`disable-today`,type:Boolean})],V_=[O({attribute:`contiguous-range`,type:Boolean})],B_=[O({attribute:`hide-outside-days`,type:Boolean})],z_=[O({attribute:`week-numbers`,type:Boolean})],R_=[O({converter:b_})],L_=[O({converter:y_})],I_=[O({attribute:!1})],F_=[O({attribute:!1})],P_=[O({attribute:`no-deselect`,type:Boolean})],N_=[O({type:Boolean,reflect:!0})],M_=[O({type:Boolean})],j_=[O({type:Number})],A_=[O({attribute:`with-time`,type:Boolean})],k_=[O({attribute:`time-min`})],O_=[O({attribute:`time-max`})],D_=[O({attribute:`time-step`,type:Number})],E_=[O()],T_=[O({type:Boolean,reflect:!0})],w_=[O({type:Boolean,reflect:!0})],C_=[O({type:Boolean,reflect:!0})],S_=[O({reflect:!0,converter:_d})],l1){constructor(){super(...arguments),_(this,`localize`,new ol(this)),_(this,`validade`,new Pf(this,{interacaoEm:[`kk-change`]})),v(this,u1,h(V,8,this,``)),h(V,11,this),v(this,d1,h(V,12,this,`dias`)),h(V,15,this),v(this,f1,h(V,16,this,``)),h(V,19,this),v(this,p1,h(V,20,this,``)),h(V,23,this),v(this,m1,h(V,24,this,``)),h(V,27,this),_(this,`focarDepois`,!1),_(this,`direcao`,0),_(this,`trocouDeVista`,!1),_(this,`ultimoValor`,``),_(this,`toque`,null),_(this,`ignorarClique`,!1),v(this,h1,h(V,28,this,``)),h(V,31,this),v(this,g1,h(V,32,this,``)),h(V,35,this),_(this,`defaultValue`,h(V,168,this,``)),h(V,171,this),v(this,_1,h(V,36,this,`day`)),h(V,39,this),v(this,v1,h(V,40,this,`single`)),h(V,43,this),v(this,y1,h(V,44,this,1)),h(V,47,this),v(this,b1,h(V,48,this,1)),h(V,51,this),v(this,x1,h(V,52,this,``)),h(V,55,this),v(this,S1,h(V,56,this,``)),h(V,59,this),v(this,C1,h(V,60,this,``)),h(V,63,this),v(this,w1,h(V,64,this)),h(V,67,this),v(this,T1,h(V,68,this,[])),h(V,71,this),v(this,E1,h(V,72,this,[])),h(V,75,this),v(this,D1,h(V,76,this,[])),h(V,79,this),v(this,O1,h(V,80,this,!1)),h(V,83,this),v(this,k1,h(V,84,this,!1)),h(V,87,this),v(this,A1,h(V,88,this,!1)),h(V,91,this),v(this,j1,h(V,92,this,!1)),h(V,95,this),v(this,M1,h(V,96,this,!1)),h(V,99,this),v(this,N1,h(V,100,this)),h(V,103,this),v(this,P1,h(V,104,this,[])),h(V,107,this),v(this,F1,h(V,108,this,{})),h(V,111,this),v(this,I1,h(V,112,this)),h(V,115,this),v(this,L1,h(V,116,this,!1)),h(V,119,this),v(this,R1,h(V,120,this,!1)),h(V,123,this),v(this,z1,h(V,124,this,!1)),h(V,127,this),v(this,B1,h(V,128,this,200)),h(V,131,this),v(this,V1,h(V,132,this,!1)),h(V,135,this),v(this,H1,h(V,136,this,``)),h(V,139,this),v(this,U1,h(V,140,this,``)),h(V,143,this),v(this,W1,h(V,144,this,1)),h(V,147,this),v(this,G1,h(V,148,this,``)),h(V,151,this),v(this,K1,h(V,152,this,!1)),h(V,155,this),v(this,q1,h(V,156,this,!1)),h(V,159,this),v(this,J1,h(V,160,this,!1)),h(V,163,this),v(this,Y1,h(V,164,this,``)),h(V,167,this),_(this,`conjuntoDesabilitado`,l_),_(this,`conjuntoPermitido`,l_),_(this,`conjuntoDeFeriados`,l_),_(this,`regrasDoDesenho`,null),_(this,`mensagemPropria`,``),_(this,`recolhendo`,!1),_(this,`focoVisivel`,``)}get selectedDates(){return this.type===`month`||this.type===`year`?this.value.split(/\s+/).filter(Boolean).sort():__(this.value)}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get hoje(){return this.today||Ss()}get primeiroDia(){let e=this.firstDayOfWeek;return e!==void 0&&Number.isInteger(e)&&e>=0&&e<=6?e:Qs(this.localize.lang()).primeiro}get fimDeSemana(){return this.weekends??[...Qs(this.localize.lang()).fimDeSemana]}get regras(){let e={min:this.min,max:this.max,hoje:this.hoje,desabilitadas:this.conjuntoDesabilitado,permitidas:this.conjuntoPermitido,diasDesabilitados:this.disabledWeekdays,passadoDesabilitado:this.disablePast,hojeDesabilitado:this.disableToday},[t,n]=this.selectedDates;if(this.selection===`range`&&this.contiguousRange&&t!==void 0&&n===void 0){let[n,r]=g_(t,e);return{...e,min:n,max:r}}return e}desabilitado(e){return this.regrasDoDesenho??=this.regras,h_(e,this.regrasDoDesenho)}willUpdate(e){super.willUpdate(e),this.regrasDoDesenho=null,e.has(`disabledDates`)&&(this.conjuntoDesabilitado=u_(this.disabledDates)),e.has(`enabledDates`)&&(this.conjuntoPermitido=u_(this.enabledDates)),e.has(`holidays`)&&(this.conjuntoDeFeriados=u_(this.holidays)),e.has(`type`)&&(this.vista=this.type===`month`?`meses`:this.type===`year`?`anos`:`dias`);let t=e.has(`value`)&&this.value!==this.ultimoValor,n=e.has(`type`)&&!this.recolhendo;this.recolhendo=!1,(this.ancora===``||n||t)&&(this.ultimoValor=this.value,this.mostrarData(this.selectedDates[0]??this.hoje,this.ancora!==``&&!e.has(`type`)))}firstUpdated(){this.atualizarFormulario()}updated(e){super.updated(e),e.has(`disabled`)&&this.toggleState(`--disabled`,this.disabled),(e.has(`value`)||e.has(`required`)||e.has(`selection`))&&this.atualizarFormulario(),this.focarDepois&&(this.focarDepois=!1,this.shadowRoot?.querySelector(`[data-foco]`)?.focus()),(this.direcao!==0||this.trocouDeVista)&&(this.animarCorpo(),this.direcao=0,this.trocouDeVista=!1)}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this.horaPendente=``}atualizarFormulario(){let e=this.selectedDates;if(this.name!==``&&e.length>1){let t=new FormData;for(let n of e)t.append(this.name,n);this._internals.setFormValue(t)}else this._internals.setFormValue(this.value===``?null:this.value);this.updateValidity()}updateValidity(){let e=this.selectedDates,t={},n=``;this.mensagemPropria===``?this.required&&e.length===0?(t={valueMissing:!0},n=this.localize.term(`valueMissing`)):this.selection===`range`&&e.length===1&&(t={tooShort:!0},n=this.localize.term(`calendarRangeIncomplete`)):(t={customError:!0},n=this.mensagemPropria),this.validade.aplicar(n===``,(e,t)=>this.toggleState(e,t));let r=this.shadowRoot?.querySelector(`[data-foco]`)??void 0;this._internals.setValidity(t,n,r)}setCustomValidity(e){this.mensagemPropria=e,this.updateValidity()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}getForm(){return this._internals.form}showDate(e){/^\d{4}(-\d{2}(-\d{2})?)?/.test(e)&&this.mostrarData(e,!0)}focus(e){let t=this.shadowRoot?.querySelector(`[data-foco]`);t?t.focus(e):(this.focarDepois=!0,this.requestUpdate())}mostrarData(e,t){let n=/^\d{4}$/.test(e)?`${e}-01-01`:/^\d{4}-\d{2}$/.test(e)?`${e}-01`:e,r=this.limitar(n.slice(0,10));if(this.type===`week`){let e=Ls(r,this.primeiroDia);t&&Rs(this.ancora||e,this.primeiroDia).includes(r)||(this.ancora=e)}else if(this.vista===`anos`)this.ancora=String(m_(Number(r.slice(0,4))));else if(this.vista===`meses`)this.ancora=r.slice(0,4);else{let e=r.slice(0,7),n=Array.from({length:this.quantosMeses},(t,n)=>js(this.ancora||e,n));t&&n.includes(e)||(this.ancora=e)}this.foco=this.type===`month`?r.slice(0,7):this.type===`year`?r.slice(0,4):r}limitar(e){return this.min!==``&&e<this.min?this.min:this.max!==``&&e>this.max?this.max:e}get quantosMeses(){return this.type===`day`?Math.max(1,Math.min(12,Math.trunc(this.months)||1)):1}navegar(e){let t=this.ancoraVizinha(e);t!==null&&(this.direcao=e,this.ancora=t,this.foco=this.focoNaAncora(),this.anunciarNavegacao())}ancoraVizinha(e){if(this.vista===`anos`){let t=Number(this.ancora)+e*12;return this.min!==``&&t+11<Number(this.min.slice(0,4))||this.max!==``&&t>Number(this.max.slice(0,4))?null:String(t)}if(this.vista===`meses`){let t=Number(this.ancora)+e;return this.min!==``&&t<Number(this.min.slice(0,4))||this.max!==``&&t>Number(this.max.slice(0,4))?null:String(t)}if(this.type===`week`){let t=Ds(this.ancora,e*7);return this.min!==``&&Ds(t,6)<this.min||this.max!==``&&t>this.max?null:t}let t=Math.max(1,Math.trunc(this.step)||1),n=js(this.ancora,e*t),r=js(n,this.quantosMeses-1);return this.min!==``&&As(r,31)<this.min||this.max!==``&&`${n}-01`>this.max?null:n}focoNaAncora(){if(this.vista===`anos`)return this.ancora;if(this.vista===`meses`)return`${this.ancora}-${(this.foco.slice(5,7)||`01`).padEnd(2,`0`)}`;if(this.type===`week`){let e=(Is(this.foco||this.ancora)-this.primeiroDia+7)%7;return this.limitar(Ds(this.ancora,e))}let e=Number(this.foco.slice(8,10))||1,t=this.ancora;return this.limitar(As(t,e))}anunciarNavegacao(){let[e=0,t=1]=(this.type===`week`?Vs(Rs(this.ancora,this.primeiroDia)):this.ancora).split(`-`).map(Number);this.emit(`kk-calendar-navigate`,{detail:{year:e,month:t,type:this.type}})}abrirVista(e){if(this.disabled)return;let t=this.type===`week`?Vs(Rs(this.ancora,this.primeiroDia)):this.ancora;this.vista=e,this.trocouDeVista=!0,e===`meses`?(this.ancora=t.slice(0,4),this.foco=t.slice(0,7)):e===`anos`&&(this.ancora=String(m_(Number(t.slice(0,4)))),this.foco=t.slice(0,4)),this.focarDepois=!0}voltarAosDias(e){this.vista=`dias`,this.trocouDeVista=!0;let t=this.limitar(`${e}-01`);this.ancora=this.type===`week`?Ls(t,this.primeiroDia):e,this.foco=t,this.focarDepois=!0,this.anunciarNavegacao()}alternarRecolhido(){if(this.recolhendo=!0,this.type===`day`){let e=this.selectedDates.filter(e=>e.startsWith(this.ancora)),t=this.hoje.startsWith(this.ancora)?this.hoje:void 0,n=e[0]??t??`${this.ancora}-01`;this.type=`week`,this.ancora=Ls(n,this.primeiroDia),this.foco=n}else{let e=Vs(Rs(this.ancora,this.primeiroDia));this.type=`day`,this.ancora=e}this.trocouDeVista=!0,this.anunciarNavegacao()}animarCorpo(){if(this.animation<=0||tf())return;let e=this.shadowRoot?.querySelector(`.calendario__corpo`);if(!e||typeof e.animate!=`function`)return;let t=this.localize.dir()===`rtl`?-1:1,n=this.direcao*t*16;e.animate([{opacity:0,transform:`translateX(${n}px)`},{opacity:1,transform:`none`}],{duration:this.animation,easing:`cubic-bezier(0.4, 0, 0.2, 1)`})}gravar(e,t){let n=[...new Set(e)].sort().join(` `),r=this.horaPendente||v_(this.value);this.withTime&&this.selection===`single`&&n!==``&&r!==``&&(n=`${n}T${r}`),n!==this.value&&(this.value=n,this.ultimoValor=n,this.emit(`kk-input`),t&&this.emit(`kk-change`))}escolherDia(e){if(this.disabled||this.readonly||this.desabilitado(e))return;let t=this.selectedDates,n=t.includes(e);switch(this.selection){case`single`:n&&!this.noDeselect?this.gravar([],!0):this.gravar([e],!0);break;case`multiple`:n&&!this.noDeselect?this.gravar(t.filter(t=>t!==e),!0):n||this.gravar([...t,e],!0);break;case`range`:{let[n,r]=t;n===void 0||r!==void 0?this.gravar([e],!1):e===n?this.noDeselect||this.gravar([],!0):this.gravar([n,e],!0),this.pairando=``;break}}if(this.type===`day`&&this.vista===`dias`){let t=e.slice(0,7);Array.from({length:this.quantosMeses},(e,t)=>js(this.ancora,t)).includes(t)||(this.direcao=t<this.ancora?-1:1,this.ancora=t<this.ancora?t:js(t,-(this.quantosMeses-1)),this.anunciarNavegacao())}this.foco=e}escolherMes(e){if(!(this.disabled||this.mesForaDoAlcance(e))){if(this.type===`month`){if(this.readonly||this.selection===`none`)return;let t=this.value===e;this.gravarSimples(t&&!this.noDeselect?``:e),this.foco=e;return}this.voltarAosDias(e)}}escolherAno(e){if(this.disabled||this.anoForaDoAlcance(e))return;if(this.type===`year`){if(this.readonly||this.selection===`none`)return;let t=this.value===e;this.gravarSimples(t&&!this.noDeselect?``:e),this.foco=e;return}let t=`${e}-${(this.foco.slice(5,7)||`01`).padEnd(2,`0`)}`;this.type===`month`?(this.vista=`meses`,this.ancora=e,this.foco=t,this.trocouDeVista=!0,this.focarDepois=!0):this.voltarAosDias(this.mesForaDoAlcance(t)?this.limitar(`${t}-01`).slice(0,7):t)}gravarSimples(e){e!==this.value&&(this.value=e,this.ultimoValor=e,this.emit(`kk-input`),this.emit(`kk-change`))}mesForaDoAlcance(e){return this.min!==``&&e<this.min.slice(0,7)||this.max!==``&&e>this.max.slice(0,7)}anoForaDoAlcance(e){return this.min!==``&&e<this.min.slice(0,4)||this.max!==``&&e>this.max.slice(0,4)}aoEscolherHora(e){let t=e.target.value;this.horaPendente=t;let[n]=this.selectedDates;if(n===void 0||this.readonly||this.disabled)return;let r=t===``?n:`${n}T${t}`;r!==this.value&&this.gravarSimples(r)}clicarNaSemana(e){if(this.disabled)return;let{ano:t,semana:n}=Bs(e),r=new CustomEvent(`kk-calendar-week`,{bubbles:!0,composed:!0,cancelable:!0,detail:{year:t,week:n,dates:e}});if(!this.dispatchEvent(r)||this.readonly)return;let i=e.filter(e=>!this.desabilitado(e));i.length!==0&&(this.selection===`range`?this.gravar([i[0]??``,i.at(-1)??``],!0):this.selection===`multiple`&&this.gravar([...this.selectedDates,...i],!0))}clicarNoDiaDaSemana(e,t){let n=Hs(t).filter(t=>Is(t)===e);this.emit(`kk-calendar-weekday`,{detail:{weekday:e,dates:n}})}aoTeclarNosDias(e){let t=this.localize.dir()===`rtl`?-1:1,n=this.foco,r=null;switch(e.key){case`ArrowLeft`:r=Ds(n,-t);break;case`ArrowRight`:r=Ds(n,t);break;case`ArrowUp`:r=Ds(n,-7);break;case`ArrowDown`:r=Ds(n,7);break;case`Home`:r=Ls(n,this.primeiroDia);break;case`End`:r=Ds(Ls(n,this.primeiroDia),6);break;case`PageUp`:r=Os(n,e.shiftKey?-12:-1);break;case`PageDown`:r=Os(n,e.shiftKey?12:1);break;case`Enter`:case` `:e.preventDefault(),this.escolherDia(n);return;default:return}e.preventDefault(),this.moverFoco(this.limitar(r))}moverFoco(e){if(this.type===`week`)Rs(this.ancora,this.primeiroDia).includes(e)||(this.direcao=e<this.ancora?-1:1,this.ancora=Ls(e,this.primeiroDia),this.anunciarNavegacao());else{let t=e.slice(0,7);Array.from({length:this.quantosMeses},(e,t)=>js(this.ancora,t)).includes(t)||(this.direcao=t<this.ancora?-1:1,this.ancora=t<this.ancora?t:js(t,-(this.quantosMeses-1)),this.anunciarNavegacao())}this.foco=e,this.selection===`range`&&(this.pairando=e),this.focarDepois=!0}aoTeclarNaEscolha(e,t){let n=this.vista===`anos`,r=this.localize.dir()===`rtl`?-1:1,i=Number(n?this.foco:this.foco.slice(5,7)),a=0;switch(e.key){case`ArrowLeft`:a=-r;break;case`ArrowRight`:a=r;break;case`ArrowUp`:a=-t;break;case`ArrowDown`:a=t;break;case`Enter`:case` `:e.preventDefault(),n?this.escolherAno(this.foco):this.escolherMes(this.foco);return;case`Escape`:if(this.type!==`day`&&this.type!==`week`)return;e.preventDefault(),this.voltarAosDias((this.type===`week`?Vs(Rs(this.ancora,this.primeiroDia)):this.ancora).slice(0,7));return;default:return}if(e.preventDefault(),n){let e=i+a;if(this.anoForaDoAlcance(String(e)))return;let t=m_(e);String(t)!==this.ancora&&(this.direcao=a<0?-1:1,this.ancora=String(t)),this.foco=String(e)}else{let e=js(this.foco.slice(0,7),a);if(this.mesForaDoAlcance(e))return;e.slice(0,4)!==this.ancora&&(this.direcao=a<0?-1:1,this.ancora=e.slice(0,4)),this.foco=e}this.focarDepois=!0}aoApertar(e){!this.swipe||e.button!==0||(this.toque={x:e.clientX,y:e.clientY,id:e.pointerId})}aoSoltar(e){let t=this.toque;if(this.toque=null,!this.swipe||t===null||t.id!==e.pointerId)return;let n=e.clientX-t.x,r=e.clientY-t.y,i=e.currentTarget.clientWidth||1;if(Math.abs(n)<Math.max(40,i/4)||Math.abs(n)<Math.abs(r))return;this.ignorarClique=!0,window.setTimeout(()=>{this.ignorarClique=!1});let a=this.localize.dir()===`rtl`?-1:1;this.navegar(n*a<0?1:-1)}aoClicarNoDia(e){this.ignorarClique||this.escolherDia(e)}desenharCabecalho(e,t,n,r){let i=this.localize.dir()===`rtl`,a=this.ancoraVizinha(-1)===null,o=this.ancoraVizinha(1)===null,[s,c]=this.vista===`anos`?[`calendarPreviousYears`,`calendarNextYears`]:this.vista===`meses`?[`calendarPreviousYear`,`calendarNextYear`]:this.type===`week`?[`calendarPreviousWeek`,`calendarNextWeek`]:[`calendarPreviousMonth`,`calendarNextMonth`];return b`
      <div part="header" class="calendario__cabecalho">
        ${n?b`<kk-icon-button
              part="nav-button"
              class="calendario__seta"
              name=${i?`chevron-right`:`chevron-left`}
              library="system"
              label=${this.localize.term(s)}
              ?disabled=${a||this.disabled}
              @click=${()=>this.navegar(-1)}
            ></kk-icon-button>`:b`<span class="calendario__seta-vazia"></span>`}
        <div class="calendario__titulo" aria-live="polite">${this.desenharTitulo(e,t)}</div>
        ${r?b`<kk-icon-button
              part="nav-button"
              class="calendario__seta"
              name=${i?`chevron-left`:`chevron-right`}
              library="system"
              label=${this.localize.term(c)}
              ?disabled=${o||this.disabled}
              @click=${()=>this.navegar(1)}
            ></kk-icon-button>`:b`<span class="calendario__seta-vazia"></span>`}
      </div>
    `}desenharTitulo(e,t){if(this.vista===`anos`){let e=Number(this.ancora);return b`<span part="title" class="calendario__rotulo">${e} – ${e+11}</span>`}let n=t.slice(0,4),r=b`<button
      part="title"
      type="button"
      class="calendario__botao-titulo"
      aria-label=${`${this.localize.term(`calendarChooseYear`)}: ${n}`}
      ?disabled=${this.disabled}
      @click=${()=>this.abrirVista(`anos`)}
    >
      ${n}
    </button>`;return this.vista===`meses`?r:b`
      <button
        part="title"
        type="button"
        class="calendario__botao-titulo"
        aria-label=${`${this.localize.term(`calendarChooseMonth`)}: ${e}`}
        ?disabled=${this.disabled}
        @click=${()=>this.abrirVista(`meses`)}
      >
        ${e}
      </button>
      ${r}
    `}desenharDiasDaSemana(e){let t=Rs(`${e}-01`,this.primeiroDia);return b`
      <div class="calendario__fileira calendario__fileira--cabecalho" role="row">
        ${this.weekNumbers?b`<span
              class="calendario__semana-rotulo"
              role="columnheader"
              aria-label=${this.localize.term(`calendarWeek`)}
            >#</span>`:x}
        ${t.map(t=>b`<span class="calendario__cabeca" role="columnheader">
            <button
              part="weekday"
              type="button"
              class="calendario__dia-da-semana"
              tabindex="-1"
              aria-label=${this.localize.escrita().diaDaSemanaDe(t)}
              @click=${()=>this.clicarNoDiaDaSemana(Is(t),e)}
            >
              ${this.localize.escrita().inicialDe(t)}
            </button>
          </span>`)}
      </div>
    `}desenharSemana(e,t){let{semana:n}=Bs(e);return b`
      <div class="calendario__fileira" role="row">
        ${this.weekNumbers?b`<span class="calendario__cabeca" role="rowheader">
              <button
                part="week-number"
                type="button"
                class="calendario__numero-da-semana"
                tabindex="-1"
                aria-label=${this.localize.term(`calendarWeekNumber`,n)}
                @click=${()=>this.clicarNaSemana(e)}
              >
                ${n}
              </button>
            </span>`:x}
        ${e.map(e=>this.desenharDia(e,t))}
      </div>
    `}desenharDia(e,t){let n=t!==null&&!e.startsWith(t);if(n&&this.hideOutsideDays)return b`<span class="calendario__dia calendario__dia--vazio" role="gridcell"></span>`;let r=this.selectedDates,[i,a]=r,o=this.selection===`range`,s=r.includes(e),c=o&&(e===i||e===a),l=o&&i!==void 0&&a===void 0&&this.pairando!==``?this.pairando:``,[u,d]=l!==``&&i!==void 0?[i,l].sort():[i,a],f=o&&u!==void 0&&d!==void 0&&e>u&&e<d,p=f&&a===void 0,ee=this.desabilitado(e),te=this.annotations[e],ne=this.fimDeSemana.includes(Is(e)),m=d_(this.conjuntoDeFeriados,e),h=e===this.focoVisivel&&!n,g=this.dayContent?.(e),_=this.localize.escrita().dataLonga(e,{comAno:!0}),re=o&&e===l&&i!==void 0?this.localize.term(`calendarRangeDays`,Math.abs(Ms(i,e))+1):``;return b`<div
      part="day"
      class=${D({calendario__dia:!0,"calendario__dia--fora":n,"calendario__dia--hoje":e===this.hoje,"calendario__dia--escolhido":s&&(!o||c),"calendario__dia--inicio":o&&e===(u??i),"calendario__dia--fim":o&&d!==void 0&&e===d,"calendario__dia--na-faixa":f,"calendario__dia--previa":p,"calendario__dia--desabilitado":ee,"calendario__dia--fim-de-semana":ne,"calendario__dia--feriado":m})}
      role="gridcell"
      tabindex=${h?`0`:`-1`}
      ?data-foco=${h}
      data-data=${e}
      data-dica=${re||x}
      title=${te?.label??x}
      aria-label=${te?.label?`${_}, ${te.label}`:_}
      aria-selected=${this.selection===`none`?x:s||f?`true`:`false`}
      aria-disabled=${ee?`true`:`false`}
      aria-current=${e===this.hoje?`date`:x}
      @click=${()=>this.aoClicarNoDia(e)}
      @pointerenter=${()=>{o&&i!==void 0&&a===void 0&&(this.pairando=e)}}
      @focus=${()=>{this.foco=e}}
    >
      <span class="calendario__numero">${Number(e.slice(8,10))}</span>
      ${te?b`<span class="calendario__marca calendario__marca--${te.variant??`primary`}" aria-hidden="true"></span>`:x}
      ${g==null||g===``?x:b`<span class="calendario__extra">${g}</span>`}
    </div>`}desenharMes(e,t){let n=this.localize.escrita().mes(x_(e)[1]),r=zs(e,this.primeiroDia);return b`
      <div part="month" class="calendario__mes">
        ${this.desenharCabecalho(n,e,t===0,t===this.quantosMeses-1)}
        <div
          class="calendario__grade"
          role="grid"
          aria-label=${this.localize.escrita().mesEAno(...x_(e))}
          aria-multiselectable=${this.selection===`multiple`||this.selection===`range`?`true`:x}
          aria-readonly=${this.readonly||this.selection===`none`?`true`:x}
          @keydown=${this.aoTeclarNosDias}
          @pointerleave=${()=>{this.pairando=``}}
        >
          ${this.desenharDiasDaSemana(e)}
          ${r.map(t=>this.desenharSemana(t,e))}
        </div>
      </div>
    `}desenharSemanaSo(){let e=Rs(this.ancora,this.primeiroDia),t=Vs(e),n=this.localize.escrita().mes(x_(t)[1]);return b`
      <div part="month" class="calendario__mes">
        ${this.desenharCabecalho(n,t,!0,!0)}
        <div
          class="calendario__grade"
          role="grid"
          aria-label=${this.localize.escrita().mesEAno(...x_(t))}
          aria-multiselectable=${this.selection===`multiple`||this.selection===`range`?`true`:x}
          @keydown=${this.aoTeclarNosDias}
          @pointerleave=${()=>{this.pairando=``}}
        >
          ${this.desenharDiasDaSemana(t)} ${this.desenharSemana(e,null)}
        </div>
      </div>
    `}desenharMeses(){let e=this.ancora,t=this.type===`month`?this.selectedDates:[];return b`
      <div part="month" class="calendario__mes">
        ${this.desenharCabecalho(``,`${e}-01`,!0,!0)}
        <div class="calendario__escolha" role="grid" aria-label=${e} @keydown=${e=>this.aoTeclarNaEscolha(e,3)}>
          ${[0,1,2,3].map(n=>b`<div class="calendario__fileira-de-escolha" role="row">
              ${[0,1,2].map(r=>{let i=`${e}-${String(n*3+r+1).padStart(2,`0`)}`,a=this.mesForaDoAlcance(i),o=t.includes(i),s=i===this.foco;return b`<div
                  part="picker-cell"
                  class=${D({calendario__celula:!0,"calendario__celula--escolhida":o,"calendario__celula--atual":this.hoje.startsWith(i),"calendario__celula--desabilitada":a})}
                  role="gridcell"
                  tabindex=${s?`0`:`-1`}
                  ?data-foco=${s}
                  aria-selected=${o?`true`:`false`}
                  aria-disabled=${a?`true`:`false`}
                  aria-label=${this.localize.escrita().mesEAno(...x_(i))}
                  @click=${()=>this.escolherMes(i)}
                  @focus=${()=>{this.foco=i}}
                >
                  ${this.localize.escrita().mesCurto(x_(i)[1])}
                </div>`})}
            </div>`)}
        </div>
      </div>
    `}desenharAnos(){let e=Number(this.ancora),t=this.type===`year`?this.selectedDates:[];return b`
      <div part="month" class="calendario__mes">
        ${this.desenharCabecalho(``,`${e}-01`,!0,!0)}
        <div
          class="calendario__escolha"
          role="grid"
          aria-label=${`${e} \u2013 ${e+11}`}
          @keydown=${e=>this.aoTeclarNaEscolha(e,3)}
        >
          ${[0,1,2,3].map(n=>b`<div class="calendario__fileira-de-escolha" role="row">
              ${[0,1,2].map(r=>{let i=String(e+n*3+r),a=this.anoForaDoAlcance(i),o=t.includes(i),s=i===this.foco;return b`<div
                  part="picker-cell"
                  class=${D({calendario__celula:!0,"calendario__celula--escolhida":o,"calendario__celula--atual":this.hoje.startsWith(i),"calendario__celula--desabilitada":a})}
                  role="gridcell"
                  tabindex=${s?`0`:`-1`}
                  ?data-foco=${s}
                  aria-selected=${o?`true`:`false`}
                  aria-disabled=${a?`true`:`false`}
                  @click=${()=>this.escolherAno(i)}
                  @focus=${()=>{this.foco=i}}
                >
                  ${i}
                </div>`})}
            </div>`)}
        </div>
      </div>
    `}desenharRodape(){let e=this.withTime&&this.selection===`single`&&(this.type===`day`||this.type===`week`),t=this.collapsible&&this.quantosMeses===1&&(this.type===`day`||this.type===`week`);if(!e&&!t)return x;let[n]=this.selectedDates,r=v_(this.value)||this.horaPendente;return b`
      <div part="footer" class="calendario__rodape">
        ${e?b`<kk-input
              part="time"
              class="calendario__hora"
              type="time"
              size="small"
              label=${this.localize.term(`calendarTime`)}
              .value=${r}
              min=${this.timeMin||x}
              max=${this.timeMax||x}
              step=${Math.max(1,Math.trunc(this.timeStep)||1)*60}
              ?disabled=${this.disabled||this.readonly||n===void 0}
              @kk-change=${this.aoEscolherHora}
            ></kk-input>`:x}
        ${t?b`<kk-icon-button
              class=${D({calendario__recolher:!0,"calendario__recolher--aberto":this.type===`day`})}
              name="chevron-down"
              library="system"
              label=${this.localize.term(this.type===`day`?`calendarCollapse`:`calendarExpand`)}
              ?disabled=${this.disabled}
              @click=${this.alternarRecolhido}
            ></kk-icon-button>`:x}
      </div>
    `}calcularFocoVisivel(){if(this.vista!==`dias`){this.focoVisivel=this.foco;return}let e=this.type===`week`?Rs(this.ancora,this.primeiroDia):Array.from({length:this.quantosMeses},(e,t)=>js(this.ancora,t)).flatMap(Hs);this.focoVisivel=e.includes(this.foco)?this.foco:e[0]??this.foco}render(){this.calcularFocoVisivel();let e;return e=this.vista===`anos`?this.desenharAnos():this.vista===`meses`?this.desenharMeses():this.type===`week`?this.desenharSemanaSo():Array.from({length:this.quantosMeses},(e,t)=>this.desenharMes(js(this.ancora,t),t)),b`
      <div
        part="base"
        class=${D({calendario:!0,"calendario--desabilitado":this.disabled,"calendario--varios":this.quantosMeses>1&&this.vista===`dias`,"calendario--com-semanas":this.weekNumbers,"calendario--deslizavel":this.swipe})}
        role="group"
        aria-label=${this.label||this.localize.term(`calendar`)}
        aria-disabled=${this.disabled?`true`:`false`}
      >
        <div
          class="calendario__corpo"
          @pointerdown=${this.aoApertar}
          @pointerup=${this.aoSoltar}
          @pointercancel=${()=>{this.toque=null}}
        >
          ${e}
        </div>
        ${this.desenharRodape()}
      </div>
    `}};V=p(l1),u1=new WeakMap,d1=new WeakMap,f1=new WeakMap,p1=new WeakMap,m1=new WeakMap,h1=new WeakMap,g1=new WeakMap,_1=new WeakMap,v1=new WeakMap,y1=new WeakMap,b1=new WeakMap,x1=new WeakMap,S1=new WeakMap,C1=new WeakMap,w1=new WeakMap,T1=new WeakMap,E1=new WeakMap,D1=new WeakMap,O1=new WeakMap,k1=new WeakMap,A1=new WeakMap,j1=new WeakMap,M1=new WeakMap,N1=new WeakMap,P1=new WeakMap,F1=new WeakMap,I1=new WeakMap,L1=new WeakMap,R1=new WeakMap,z1=new WeakMap,B1=new WeakMap,V1=new WeakMap,H1=new WeakMap,U1=new WeakMap,W1=new WeakMap,G1=new WeakMap,K1=new WeakMap,q1=new WeakMap,J1=new WeakMap,Y1=new WeakMap,g(V,4,`ancora`,c1,H,u1),g(V,4,`vista`,s1,H,d1),g(V,4,`foco`,o1,H,f1),g(V,4,`pairando`,a1,H,p1),g(V,4,`horaPendente`,i1,H,m1),g(V,4,`name`,r1,H,h1),g(V,4,`value`,n1,H,g1),g(V,4,`type`,e1,H,_1),g(V,4,`selection`,$_,H,v1),g(V,4,`months`,Q_,H,y1),g(V,4,`step`,Z_,H,b1),g(V,4,`min`,X_,H,x1),g(V,4,`max`,Y_,H,S1),g(V,4,`today`,J_,H,C1),g(V,4,`firstDayOfWeek`,q_,H,w1),g(V,4,`disabledDates`,K_,H,T1),g(V,4,`enabledDates`,G_,H,E1),g(V,4,`disabledWeekdays`,W_,H,D1),g(V,4,`disablePast`,U_,H,O1),g(V,4,`disableToday`,H_,H,k1),g(V,4,`contiguousRange`,V_,H,A1),g(V,4,`hideOutsideDays`,B_,H,j1),g(V,4,`weekNumbers`,z_,H,M1),g(V,4,`weekends`,R_,H,N1),g(V,4,`holidays`,L_,H,P1),g(V,4,`annotations`,I_,H,F1),g(V,4,`dayContent`,F_,H,I1),g(V,4,`noDeselect`,P_,H,L1),g(V,4,`collapsible`,N_,H,R1),g(V,4,`swipe`,M_,H,z1),g(V,4,`animation`,j_,H,B1),g(V,4,`withTime`,A_,H,V1),g(V,4,`timeMin`,k_,H,H1),g(V,4,`timeMax`,O_,H,U1),g(V,4,`timeStep`,D_,H,W1),g(V,4,`label`,E_,H,G1),g(V,4,`disabled`,T_,H,K1),g(V,4,`readonly`,w_,H,q1),g(V,4,`required`,C_,H,J1),g(V,4,`form`,S_,H,Y1),g(V,5,`defaultValue`,t1,H),m(V,H),_(H,`styles`,[hl,c_]),_(H,`formAssociated`,!0),_(H,`dependencies`,{"kk-icon":Au,"kk-icon-button":$d,"kk-input":B});var X1=100,Z1=4,Q1,$1,e0,t0,n0,r0,i0,a0,o0,s0,c0,l0,u0,d0,f0,p0,m0,h0,g0,_0,v0,y0,b0,x0,S0,C0,U,w0,T0,E0,D0,O0,k0,A0,j0,M0,N0,P0,F0,I0,L0,R0,z0,B0,V0,H0,U0,W0,G0,K0,q0,W=class extends (C0=A,S0=[yl(`.campo`)],x0=[yl(`.input__control`)],b0=[yl(`.campo__painel`)],y0=[yl(`[part~="base"]`)],v0=[k()],_0=[k()],g0=[k()],h0=[O()],m0=[O()],p0=[xl()],f0=[O()],d0=[O({attribute:`help-text`})],u0=[O()],l0=[O({reflect:!0})],c0=[O({type:Boolean,reflect:!0})],s0=[O({type:Boolean,reflect:!0})],o0=[O({type:Boolean})],a0=[O({type:Boolean,reflect:!0})],i0=[O({reflect:!0})],r0=[O({type:Boolean,reflect:!0})],n0=[O({type:Boolean,reflect:!0})],t0=[O({type:Boolean,reflect:!0})],e0=[O({reflect:!0,converter:_d})],$1=[O()],Q1=[O({attribute:!1})],C0){constructor(){super(...arguments),_(this,`validade`,new Pf(this,{interacaoEm:[`kk-blur`,`kk-change`]})),_(this,`hasSlotController`,new Yl(this,`help-text`,`label`)),_(this,`localize`,new ol(this)),_(this,`closeWatcher`,null),_(this,`temporizador`,0),_(this,`abertoAntes`,!1),_(this,`mensagemPropria`,``),v(this,w0,h(U,8,this)),h(U,11,this),v(this,T0,h(U,12,this)),h(U,15,this),v(this,E0,h(U,16,this)),h(U,19,this),v(this,D0,h(U,20,this)),h(U,23,this),v(this,O0,h(U,24,this,!1)),h(U,27,this),v(this,k0,h(U,28,this,null)),h(U,31,this),v(this,A0,h(U,32,this,!1)),h(U,35,this),v(this,j0,h(U,36,this,``)),h(U,39,this),v(this,M0,h(U,40,this,``)),h(U,43,this),_(this,`defaultValue`,h(U,104,this,``)),h(U,107,this),v(this,N0,h(U,44,this,``)),h(U,47,this),v(this,P0,h(U,48,this,``)),h(U,51,this),v(this,F0,h(U,52,this,``)),h(U,55,this),v(this,I0,h(U,56,this,`medium`)),h(U,59,this),v(this,L0,h(U,60,this,!1)),h(U,63,this),v(this,R0,h(U,64,this,!1)),h(U,67,this),v(this,z0,h(U,68,this,!1)),h(U,71,this),v(this,B0,h(U,72,this,!1)),h(U,75,this),v(this,V0,h(U,76,this,`bottom-start`)),h(U,79,this),v(this,H0,h(U,80,this,!1)),h(U,83,this),v(this,U0,h(U,84,this,!1)),h(U,87,this),v(this,W0,h(U,88,this,!1)),h(U,91,this),v(this,G0,h(U,92,this,``)),h(U,95,this),v(this,K0,h(U,96,this,`short`)),h(U,99,this),v(this,q0,h(U,100,this)),h(U,103,this),_(this,`aoMudarNoCalendario`,e=>{let t=e.target;!(t instanceof H)||t!==this.calendar||(e.stopImmediatePropagation(),this.value=t.value,this.emit(e.type),e.type===`kk-change`&&this.fechaSozinho(t)&&(window.clearTimeout(this.temporizador),this.temporizador=window.setTimeout(()=>{this.hide(),this.input?.focus({preventScroll:!0})},X1)))}),_(this,`aoFocarFora`,e=>{e.composedPath().includes(this)||this.hide()}),_(this,`aoApertarFora`,e=>{e.composedPath().includes(this)||this.hide()}),_(this,`aoTeclarNoDocumento`,e=>{e.key!==`Escape`||!this.open||this.closeWatcher||e.defaultPrevented||(e.preventDefault(),e.stopPropagation(),this.hide(),this.input.focus({preventScroll:!0}))})}get calendar(){return this.calendarioDoSlot??this.shadowRoot?.querySelector(`.calendario-interno`)??null}get selectedDates(){let e=this.calendar?.type??`day`;return e===`month`||e===`year`?this.value.split(/\s+/).filter(Boolean).sort():__(this.value)}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}connectedCallback(){super.connectedCallback(),this.addEventListener(`kk-input`,this.aoMudarNoCalendario),this.addEventListener(`kk-change`,this.aoMudarNoCalendario)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`kk-input`,this.aoMudarNoCalendario),this.removeEventListener(`kk-change`,this.aoMudarNoCalendario),this.removerOuvintes(),window.clearTimeout(this.temporizador)}firstUpdated(){this.aoTrocarOSlot(),this.atualizarFormulario()}updated(e){if(super.updated(e),e.has(`disabled`)&&(this.toggleState(`--disabled`,this.disabled),this.disabled&&(this.open=!1)),e.has(`value`)){let e=this.calendar;e&&e.value!==this.value&&(e.value=this.value)}(e.has(`value`)||e.has(`required`))&&this.atualizarFormulario(),this.open!==this.abertoAntes&&(this.abertoAntes=this.open,this.aoAbrirOuFechar())}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue}atualizarFormulario(){let e=this.selectedDates;if(this.name!==``&&e.length>1){let t=new FormData;for(let n of e)t.append(this.name,n);this._internals.setFormValue(t)}else this._internals.setFormValue(this.value===``?null:this.value);this.updateValidity()}updateValidity(){let e=this.selectedDates,t={},n=``;this.mensagemPropria===``?this.required&&e.length===0?(t={valueMissing:!0},n=this.localize.term(`valueMissing`)):this.calendar?.selection===`range`&&e.length===1&&(t={tooShort:!0},n=this.localize.term(`calendarRangeIncomplete`)):(t={customError:!0},n=this.mensagemPropria),this.toggleState(`--empty`,e.length===0),this.validade.aplicar(n===``,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(t,n,this.input??void 0)}setCustomValidity(e){this.mensagemPropria=e,this.updateValidity()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}getForm(){return this._internals.form}async show(){if(!(this.open||this.disabled||this.readonly))return this.open=!0,ud(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,ud(this,`kk-after-hide`)}focus(e){this.input.focus(e)}blur(){this.input.blur()}aoTrocarOSlot(){let e=this.querySelector(`:scope > kk-calendar`);this.calendarioDoSlot=e,e&&(this.value===``&&e.value!==``?this.value=e.value:e.value=this.value)}fechaSozinho(e){return e.selection===`multiple`||e.withTime&&e.selection===`single`?!1:e.value!==``}async aoAbrirOuFechar(){if(this.open&&!this.disabled){this.emit(`kk-show`),this.adicionarOuvintes(),this.noCentro=!1,this.popup.active=!0,await this.updateComplete;let e=this.calendar;if(e){let[t]=this.selectedDates;t!==void 0&&e.showDate(t),await e.updateComplete,this.noCentro=!this.cabeJuntoDoCampo(),await this.updateComplete,e.focus({preventScroll:!0})}await nf(this,this.popup.popup),this.emit(`kk-after-show`)}else this.emit(`kk-hide`),this.removerOuvintes(),await nf(this,this.popup.popup),this.open||(this.popup.active=!1),this.emit(`kk-after-hide`)}cabeJuntoDoCampo(){let{offsetWidth:e,offsetHeight:t}=this.painel,n=this.caixa.getBoundingClientRect(),r=window.innerHeight-n.bottom;return e<=window.innerWidth&&Math.max(r,n.top)>=t+Z1}aoApertarNoPainel(e){this.noCentro&&e.target===this.painel&&this.hide()}adicionarOuvintes(){document.addEventListener(`focusin`,this.aoFocarFora),document.addEventListener(`keydown`,this.aoTeclarNoDocumento),document.addEventListener(`mousedown`,this.aoApertarFora),this.getRootNode()!==document&&this.getRootNode().addEventListener(`focusin`,this.aoFocarFora),`CloseWatcher`in window&&(this.closeWatcher?.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.open&&(this.hide(),this.input.focus({preventScroll:!0}))})}removerOuvintes(){document.removeEventListener(`focusin`,this.aoFocarFora),document.removeEventListener(`keydown`,this.aoTeclarNoDocumento),document.removeEventListener(`mousedown`,this.aoApertarFora),this.getRootNode()!==document&&this.getRootNode().removeEventListener(`focusin`,this.aoFocarFora),this.closeWatcher?.destroy(),this.closeWatcher=null}aoTeclarNoCampo(e){this.disabled||this.readonly||((e.key===`Enter`||e.key===` `||e.key===`ArrowDown`)&&!this.open?(e.preventDefault(),this.open=!0):(e.key===`Backspace`||e.key===`Delete`)&&this.clearable&&this.value!==``&&(e.preventDefault(),this.limpar()))}aoApertarNoCampo(e){this.disabled||this.readonly||e.composedPath().some(e=>e instanceof HTMLElement&&e.classList.contains(`input__clear`))||(e.preventDefault(),this.input.focus({preventScroll:!0}),this.open=!this.open)}limpar(){this.value=``,this.emit(`kk-clear`),this.emit(`kk-input`),this.emit(`kk-change`),this.input.focus({preventScroll:!0})}aoFocar(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}aoDesfocar(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}texto(){let e=this.selectedDates;if(e.length===0)return``;if(this.valueFormatter)return this.valueFormatter(e);let t=this.calendar,n=t?.type??`day`;if(n===`year`)return e.join(`, `);let r=this.localize.escrita();if(n===`month`)return e.map(e=>r.mesEAno(Number(e.slice(0,4)),Number(e.slice(5,7)))).join(`, `);let i=v_(this.value),a=e=>{let t=r.dataNoEstilo(e,this.format);return i===``?t:r.comHora(t,i)};return t?.selection===`range`?e.map(a).join(` – `):e.map(a).join(`, `)}render(){let e=this.label!==``||this.hasSlotController.test(`label`),t=this.helpText!==``||this.hasSlotController.test(`help-text`),n=this.texto(),r=this.clearable&&!this.disabled&&!this.readonly&&this.value!==``;return b`
      <div
        part="form-control"
        class=${D({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":e,"form-control--has-help-text":t})}
      >
        <label
          id="label"
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${e?`false`:`true`}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <kk-popup
            class=${D({campo:!0,"campo--aberto":this.open,"campo--no-centro":this.noCentro})}
            placement=${this.placement}
            flip
            shift
            distance=${Z1}
          >
            <div
              part="base"
              slot="anchor"
              class=${D({input:!0,"input--small":this.size===`small`,"input--medium":this.size===`medium`,"input--large":this.size===`large`,"input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":n===``})}
              @mousedown=${this.aoApertarNoCampo}
            >
              <span part="prefix" class="input__prefix"><slot name="prefix"></slot></span>

              <input
                part="input"
                id="input"
                class="input__control"
                type="text"
                readonly
                role="combobox"
                aria-haspopup="dialog"
                aria-expanded=${this.open?`true`:`false`}
                aria-controls="painel"
                aria-describedby="help-text"
                autocomplete="off"
                .value=${Xp(n)}
                placeholder=${this.placeholder||x}
                ?disabled=${this.disabled}
                @keydown=${this.aoTeclarNoCampo}
                @focus=${this.aoFocar}
                @blur=${this.aoDesfocar}
              />

              ${r?b`<button
                    part="clear-button"
                    class="input__clear"
                    type="button"
                    tabindex="-1"
                    aria-label=${this.localize.term(`clearEntry`)}
                    @click=${this.limpar}
                  >
                    <kk-icon name="circle-x" library="system"></kk-icon>
                  </button>`:x}

              <span part="suffix" class="input__suffix">
                <slot name="suffix"><kk-icon class="campo__icone" name="calendar" library="system"></kk-icon></slot>
              </span>
            </div>

            <div
              id="painel"
              part="panel"
              class="campo__painel"
              @mousedown=${this.aoApertarNoPainel}
              role="dialog"
              aria-labelledby=${e?`label`:x}
              aria-label=${e?x:this.localize.term(`calendar`)}
            >
              <slot @slotchange=${this.aoTrocarOSlot}></slot>
              ${this.calendarioDoSlot===null?b`<kk-calendar
                    class="calendario-interno"
                    .value=${this.value}
                    @kk-input=${this.aoMudarNoCalendario}
                    @kk-change=${this.aoMudarNoCalendario}
                  ></kk-calendar>`:x}
            </div>
          </kk-popup>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${t?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};U=p(C0),w0=new WeakMap,T0=new WeakMap,E0=new WeakMap,D0=new WeakMap,O0=new WeakMap,k0=new WeakMap,A0=new WeakMap,j0=new WeakMap,M0=new WeakMap,N0=new WeakMap,P0=new WeakMap,F0=new WeakMap,I0=new WeakMap,L0=new WeakMap,R0=new WeakMap,z0=new WeakMap,B0=new WeakMap,V0=new WeakMap,H0=new WeakMap,U0=new WeakMap,W0=new WeakMap,G0=new WeakMap,K0=new WeakMap,q0=new WeakMap,g(U,4,`popup`,S0,W,w0),g(U,4,`input`,x0,W,T0),g(U,4,`painel`,b0,W,E0),g(U,4,`caixa`,y0,W,D0),g(U,4,`hasFocus`,v0,W,O0),g(U,4,`calendarioDoSlot`,_0,W,k0),g(U,4,`noCentro`,g0,W,A0),g(U,4,`name`,h0,W,j0),g(U,4,`value`,m0,W,M0),g(U,4,`label`,f0,W,N0),g(U,4,`helpText`,d0,W,P0),g(U,4,`placeholder`,u0,W,F0),g(U,4,`size`,l0,W,I0),g(U,4,`filled`,c0,W,L0),g(U,4,`pill`,s0,W,R0),g(U,4,`clearable`,o0,W,z0),g(U,4,`open`,a0,W,B0),g(U,4,`placement`,i0,W,V0),g(U,4,`disabled`,r0,W,H0),g(U,4,`readonly`,n0,W,U0),g(U,4,`required`,t0,W,W0),g(U,4,`form`,e0,W,G0),g(U,4,`format`,$1,W,K0),g(U,4,`valueFormatter`,Q1,W,q0),g(U,5,`defaultValue`,p0,W),m(U,W),_(W,`styles`,[hl,Zp,Wh,Dm]),_(W,`formAssociated`,!0),_(W,`dependencies`,{"kk-calendar":H,"kk-icon":Au,"kk-popup":R}),W.define(`kk-date-picker`);var J0=y`
  :host {
    display: contents;
  }

  .dialog {
    padding: 0;
    border: none;
    background: none;
    max-width: 100vw;
    max-height: 100vh;
    overflow: visible;
  }

  .dialog::backdrop {
    background-color: var(--kk-overlay-background-color);
    transition:
      opacity var(--kk-dialog-transition, var(--kk-transition-slow)),
      display var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete,
      overlay var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete;
    opacity: 0;
  }

  /*
   * :modal, e não :show-modal — o segundo não existe em CSS, e um seletor
   * inválido derruba a regra inteira em silêncio, e o painel ficaria parado em
   * opacity 0 depois do showModal(): aberto de fato, prendendo o foco
   * inclusive, mas invisível.
   */
  .dialog:modal::backdrop {
    opacity: 1;
  }

  @starting-style {
    .dialog:modal::backdrop {
      opacity: 0;
    }
  }

  .dialog__panel {
    display: flex;
    flex-direction: column;
    z-index: 2;
    width: var(--kk-dialog-width, auto);
    max-width: calc(100vw - var(--kk-spacing-2x-large));
    max-height: calc(100vh - var(--kk-spacing-2x-large));
    background-color: var(--kk-panel-background-color);
    border-radius: var(--kk-border-radius-large);
    box-shadow: var(--kk-shadow-x-large);
    overflow: hidden;

    /* Estado de partida da animação */
    opacity: 0;
    scale: 0.9;
    transition:
      opacity var(--kk-dialog-transition, var(--kk-transition-slow)),
      scale var(--kk-dialog-transition, var(--kk-transition-slow)),
      display var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete,
      overlay var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete;
  }

  .dialog:modal .dialog__panel {
    opacity: 1;
    scale: 1;
  }

  @starting-style {
    .dialog:modal .dialog__panel {
      opacity: 0;
      scale: 0.9;
    }
  }

  .dialog__header {
    display: flex;
    align-items: center;
    padding: var(--kk-spacing-large);
  }

  .dialog__title {
    flex: 1 1 auto;
    font-size: var(--kk-font-size-large);
    line-height: var(--kk-line-height-dense);
    margin: 0;
  }

  .dialog__header-actions {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    gap: var(--kk-spacing-x-small);
  }

  .dialog__body {
    flex: 1 1 auto;
    padding: var(--kk-spacing-large);
    overflow: auto;
    -webkit-overflow-scrolling: touch;
  }

  .dialog__footer {
    flex: 0 0 auto;
    padding: var(--kk-spacing-large);
    text-align: end;
    display: grid;
    grid-auto-flow: column;
    gap: 16px;
  }
`,Y0,X0,Z0,Q0,$0,ev,tv,nv,rv,iv,av,ov,sv,cv=class extends (tv=A,ev=[yl(`.dialog`)],$0=[O({type:Boolean,reflect:!0})],Q0=[O({reflect:!0})],Z0=[O({attribute:`no-header`,type:Boolean,reflect:!0})],X0=[O({attribute:`has-form`,type:Boolean,reflect:!0})],Y0=[wl(`open`,{waitUntilFirstUpdate:!0})],tv){constructor(){super(...arguments),h(nv,5,this),_(this,`hasSlotController`,new Yl(this,`footer`)),_(this,`localize`,new ol(this)),v(this,rv,h(nv,8,this)),h(nv,11,this),v(this,iv,h(nv,12,this,!1)),h(nv,15,this),v(this,av,h(nv,16,this,``)),h(nv,19,this),v(this,ov,h(nv,20,this,!1)),h(nv,23,this),v(this,sv,h(nv,24,this,!1)),h(nv,27,this),_(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return b`
      <dialog
        part="base"
        class="dialog"
        @cancel=${this.handleCancel}
        @close=${this.handleClose}
        @click=${e=>e.target===this.dialog&&this.requestClose(`overlay`)}
      >
        <div
          part="panel"
          class="dialog__panel"
          role="dialog"
          aria-label=${T(this.noHeader?this.label:void 0)}
          aria-labelledby=${T(this.noHeader?void 0:`title`)}
        >
          ${this.noHeader?``:b`
                <header part="header" class="dialog__header">
                  <h2 part="title" class="dialog__title" id="title">
                    <slot name="label"> ${this.label.length>0?this.label:`﻿`} </slot>
                  </h2>
                  <div part="header-actions" class="dialog__header-actions">
                    <slot name="header-actions"></slot>
                    <kk-icon-button
                      part="close-button"
                      exportparts="base:close-button__base"
                      class="dialog__close"
                      name="x"
                      label=${this.localize.term(`close`)}
                      library="system"
                      @click="${()=>this.requestClose(`close-button`)}"
                    ></kk-icon-button>
                  </div>
                </header>
              `}
          <div part="body" class="dialog__body"><slot></slot></div>

          ${this.hasSlotController.test(`footer`)?b`
                <footer part="footer" class="dialog__footer">
                  <slot name="footer"></slot>
                </footer>
              `:``}
        </div>
      </dialog>
    `}};nv=p(tv),rv=new WeakMap,iv=new WeakMap,av=new WeakMap,ov=new WeakMap,sv=new WeakMap,g(nv,4,`dialog`,ev,cv,rv),g(nv,4,`open`,$0,cv,iv),g(nv,4,`label`,Q0,cv,av),g(nv,4,`noHeader`,Z0,cv,ov),g(nv,4,`hasForm`,X0,cv,sv),g(nv,1,`handleOpenChange`,Y0,cv),m(nv,cv),_(cv,`styles`,[hl,J0]),_(cv,`dependencies`,{"kk-icon-button":$d}),cv.define(`kk-dialog`),Au.define(`kk-icon`),$d.define(`kk-icon-button`),B.define(`kk-input`);var lv=y`
  :host {
    display: block;
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:focus) {
    outline: none;
  }

  .option {
    position: relative;
    display: flex;
    align-items: center;
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-normal);
    line-height: var(--kk-line-height-normal);
    letter-spacing: var(--kk-letter-spacing-normal);
    color: var(--kk-color-neutral-700);
    padding: var(--kk-spacing-x-small) var(--kk-spacing-medium) var(--kk-spacing-x-small) var(--kk-spacing-x-small);
    transition: var(--kk-transition-fast) fill;
    cursor: pointer;
  }

  .option--hover:not(.option--current):not(.option--disabled) {
    background-color: var(--kk-color-neutral-100);
    color: var(--kk-color-neutral-1000);
  }

  .option--current,
  .option--current.option--disabled {
    background-color: var(--kk-color-primary-600);
    color: var(--kk-color-neutral-0);
    opacity: 1;
  }

  .option--disabled {
    outline: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .option__label {
    flex: 1 1 auto;
    display: inline-block;
    line-height: var(--kk-line-height-dense);
  }

  .option .option__check {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    visibility: hidden;
    padding-inline-end: var(--kk-spacing-2x-small);
  }

  .option--selected .option__check {
    visibility: visible;
  }

  .option__prefix,
  .option__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .option__prefix::slotted(*) {
    margin-inline-end: var(--kk-spacing-x-small);
  }

  .option__suffix::slotted(*) {
    margin-inline-start: var(--kk-spacing-x-small);
  }

  @media (forced-colors: active) {
    :host(:hover:not([aria-disabled='true'])) .option {
      outline: dashed 1px SelectedItem;
      outline-offset: -1px;
    }
  }
`,uv,dv,fv,pv,mv,hv,gv,_v,vv,yv,bv,xv,Sv,Cv,wv,Tv,Ev,Dv=class extends (yv=A,vv=[yl(`.option__label`)],_v=[k()],gv=[k()],hv=[k()],mv=[O({reflect:!0})],pv=[O({type:Boolean,reflect:!0})],fv=[wl(`disabled`)],dv=[wl(`selected`)],uv=[wl(`value`)],yv){constructor(){super(...arguments),h(bv,5,this),_(this,`isInitialized`,!1),v(this,xv,h(bv,8,this)),h(bv,11,this),v(this,Sv,h(bv,12,this,!1)),h(bv,15,this),v(this,Cv,h(bv,16,this,!1)),h(bv,19,this),v(this,wv,h(bv,20,this,!1)),h(bv,23,this),v(this,Tv,h(bv,24,this,``)),h(bv,27,this),v(this,Ev,h(bv,28,this,!1)),h(bv,31,this)}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`option`),this.setAttribute(`aria-selected`,`false`)}handleDefaultSlotChange(){this.isInitialized?customElements.whenDefined(`kk-select`).then(()=>{let e=this.closest(`kk-select`);e&&e.handleDefaultSlotChange()}):this.isInitialized=!0}handleMouseEnter(){this.hasHover=!0}handleMouseLeave(){this.hasHover=!1}handleDisabledChange(){this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`)}handleSelectedChange(){this.setAttribute(`aria-selected`,this.selected?`true`:`false`)}handleValueChange(){typeof this.value!=`string`&&(this.value=String(this.value)),this.value.includes(` `)&&(console.error(`Option values cannot include a space. All spaces have been replaced with underscores.`,this),this.value=this.value.replaceAll(` `,`_`))}getTextLabel(){let e=this.childNodes,t=``;return[...e].forEach(e=>{e.nodeType===Node.ELEMENT_NODE&&(e.hasAttribute(`slot`)||(t+=e.textContent)),e.nodeType===Node.TEXT_NODE&&(t+=e.textContent)}),t.trim()}render(){return b`
      <div
        part="base"
        class=${D({option:!0,"option--current":this.current,"option--disabled":this.disabled,"option--selected":this.selected,"option--hover":this.hasHover})}
        @mouseenter=${this.handleMouseEnter}
        @mouseleave=${this.handleMouseLeave}
      >
        <kk-icon part="checked-icon" class="option__check" name="check" library="system" aria-hidden="true"></kk-icon>
        <slot part="prefix" name="prefix" class="option__prefix"></slot>
        <slot part="label" class="option__label" @slotchange=${this.handleDefaultSlotChange}></slot>
        <slot part="suffix" name="suffix" class="option__suffix"></slot>
      </div>
    `}};bv=p(yv),xv=new WeakMap,Sv=new WeakMap,Cv=new WeakMap,wv=new WeakMap,Tv=new WeakMap,Ev=new WeakMap,g(bv,4,`defaultSlot`,vv,Dv,xv),g(bv,4,`current`,_v,Dv,Sv),g(bv,4,`selected`,gv,Dv,Cv),g(bv,4,`hasHover`,hv,Dv,wv),g(bv,4,`value`,mv,Dv,Tv),g(bv,4,`disabled`,pv,Dv,Ev),g(bv,1,`handleDisabledChange`,fv,Dv),g(bv,1,`handleSelectedChange`,dv,Dv),g(bv,1,`handleValueChange`,uv,Dv),m(bv,Dv),_(Dv,`styles`,[hl,lv]),_(Dv,`dependencies`,{"kk-icon":Au}),Dv.define(`kk-option`);var Ov=y`
  :host {
    --kk-password-strength-height: var(--kk-spacing-3x-small);
    --kk-password-strength-gap: var(--kk-spacing-3x-small);
    --kk-password-strength-track-color: var(--kk-color-neutral-200);
    --kk-password-strength-weak-color: var(--kk-color-danger-600);
    --kk-password-strength-fair-color: var(--kk-color-warning-600);
    --kk-password-strength-good-color: var(--kk-color-primary-600);
    --kk-password-strength-strong-color: var(--kk-color-success-600);

    display: block;
  }

  .forca {
    --forca-cor: var(--kk-password-strength-track-color);
  }

  .forca--weak {
    --forca-cor: var(--kk-password-strength-weak-color);
  }

  .forca--fair {
    --forca-cor: var(--kk-password-strength-fair-color);
  }

  .forca--good {
    --forca-cor: var(--kk-password-strength-good-color);
  }

  .forca--strong {
    --forca-cor: var(--kk-password-strength-strong-color);
  }

  .forca__medidor {
    display: flex;
    gap: var(--kk-password-strength-gap);
  }

  .forca__segmento {
    flex: 1 1 0;
    block-size: var(--kk-password-strength-height);
    border-radius: var(--kk-border-radius-pill);
    background-color: var(--kk-password-strength-track-color);
    transition: background-color var(--kk-transition-medium);
  }

  .forca__segmento--aceso {
    background-color: var(--forca-cor);
  }

  .forca__texto {
    margin-block-start: var(--kk-spacing-3x-small);
    color: var(--kk-color-text-muted);
    font-size: var(--kk-input-help-text-font-size-medium);
  }

  /* Vazio, o texto não guarda linha — mas fica no lugar, porque é a região viva. */
  .forca__texto--vazio {
    margin: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .forca__segmento {
      transition: none;
    }
  }

  @media (forced-colors: active) {
    .forca__segmento {
      border: solid 1px CanvasText;
    }

    .forca__segmento--aceso {
      background-color: Highlight;
    }
  }
`,kv=[`weak`,`fair`,`good`,`strong`],Av={minLength:1,extraLength:1,longPassword:1,lowercase:1,uppercase:1,numbers:1,special:1,multipleSpecial:1};function jv(e,t=8,n={}){if(e===``)return 0;let r={...Av,...n},i=e.match(/[^\dA-Za-z]/g)?.length??0;return[[e.length>=t,r.minLength],[e.length>=t+4,r.extraLength],[e.length>=16,r.longPassword],[/[a-z]/.test(e),r.lowercase],[/[A-Z]/.test(e),r.uppercase],[/\d/.test(e),r.numbers],[i>0,r.special],[i>1,r.multipleSpecial]].reduce((e,[t,n])=>e+(t?n:0),0)}function Mv(e,t=[2,4,6]){if(e<=0)return null;let n=t.findIndex(t=>e<=t);return kv[n===-1?kv.length-1:n]??null}var Nv,Pv,Fv,Iv,Lv,Rv,zv,Bv,Vv,Hv,Uv,G,Wv,Gv,Kv,qv,Jv,Yv,Xv,Zv,Qv,$v,ey=class extends (Uv=A,Hv=[k()],Vv=[O({attribute:`for`})],Bv=[O({attribute:!1})],zv=[O({attribute:`min-length`,type:Number})],Rv=[O({type:Number})],Lv=[O({converter:{fromAttribute:e=>(e??``).split(`,`).map(e=>Number(e.trim())).filter(Number.isFinite)}})],Iv=[O({attribute:!1})],Fv=[O({attribute:!1})],Pv=[O({attribute:!1})],Nv=[O()],Uv){constructor(){super(...arguments),_(this,`localize`,new ol(this)),_(this,`hasSlotController`,new Yl(this,`[default]`)),_(this,`campo`,null),v(this,Wv,h(G,8,this,``)),h(G,11,this),v(this,Gv,h(G,12,this,``)),h(G,15,this),v(this,Kv,h(G,16,this,``)),h(G,19,this),v(this,qv,h(G,20,this,8)),h(G,23,this),v(this,Jv,h(G,24,this,4)),h(G,27,this),v(this,Yv,h(G,28,this,[2,4,6])),h(G,31,this),v(this,Xv,h(G,32,this,{})),h(G,35,this),v(this,Zv,h(G,36,this)),h(G,39,this),v(this,Qv,h(G,40,this,{})),h(G,43,this),v(this,$v,h(G,44,this,``)),h(G,47,this),_(this,`nivelAnterior`,null),_(this,`aoDigitar`,()=>{this.senhaDoCampo=String(this.campo?.value??``)})}get level(){return Mv(this.score,this.thresholds)}get score(){let e=this.htmlFor?this.senhaDoCampo:this.value;return e===``?0:this.scorer?this.scorer(e):jv(e,this.minLength,this.weights)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.ligarCampo()}disconnectedCallback(){super.disconnectedCallback(),this.desligarCampo()}firstUpdated(){this.ligarCampo()}updated(e){super.updated(e),e.has(`htmlFor`)&&this.hasUpdated&&e.get(`htmlFor`)!==void 0&&this.ligarCampo();let t=this.level;t!==this.nivelAnterior&&(this.nivelAnterior=t,this.emit(`kk-strength-change`,{detail:{level:t,score:this.score}}))}ligarCampo(){if(this.desligarCampo(),!this.htmlFor)return;let e=this.getRootNode();this.campo=e.getElementById?.(this.htmlFor)??null,this.campo!==null&&(this.campo.addEventListener(`input`,this.aoDigitar),this.campo.addEventListener(`kk-input`,this.aoDigitar),this.aoDigitar())}desligarCampo(){this.campo?.removeEventListener(`input`,this.aoDigitar),this.campo?.removeEventListener(`kk-input`,this.aoDigitar),this.campo=null}textoDoNivel(e){return this.messages[e]??this.localize.term({weak:`passwordWeak`,fair:`passwordFair`,good:`passwordGood`,strong:`passwordStrong`}[e])}render(){let e=this.level,t=e===null?0:kv.indexOf(e)+1,n=Math.max(1,Math.round(this.segments)),r=Math.ceil(t/kv.length*n);return b`
      <div part="base" class=${D({forca:!0,[`forca--${e}`]:e!==null})}>
        <div
          part="meter"
          class="forca__medidor"
          role="meter"
          aria-label=${this.label||this.localize.term(`passwordStrength`)}
          aria-valuemin="0"
          aria-valuemax=${kv.length}
          aria-valuenow=${t}
          aria-valuetext=${e===null?x:this.textoDoNivel(e)}
        >
          ${Array.from({length:n},(e,t)=>b`<span
              part="segment"
              class=${D({forca__segmento:!0,"forca__segmento--aceso":t<r})}
            ></span>`)}
        </div>
        <div
          part="text"
          class=${D({forca__texto:!0,"forca__texto--vazio":e===null&&!this.hasSlotController.test(`[default]`)})}
          aria-live="polite"
        >
          ${e===null?b`<slot></slot>`:this.textoDoNivel(e)}
        </div>
      </div>
    `}};G=p(Uv),Wv=new WeakMap,Gv=new WeakMap,Kv=new WeakMap,qv=new WeakMap,Jv=new WeakMap,Yv=new WeakMap,Xv=new WeakMap,Zv=new WeakMap,Qv=new WeakMap,$v=new WeakMap,g(G,4,`senhaDoCampo`,Hv,ey,Wv),g(G,4,`htmlFor`,Vv,ey,Gv),g(G,4,`value`,Bv,ey,Kv),g(G,4,`minLength`,zv,ey,qv),g(G,4,`segments`,Rv,ey,Jv),g(G,4,`thresholds`,Lv,ey,Yv),g(G,4,`weights`,Iv,ey,Xv),g(G,4,`scorer`,Fv,ey,Zv),g(G,4,`messages`,Pv,ey,Qv),g(G,4,`label`,Nv,ey,$v),m(G,ey),_(ey,`styles`,[hl,Ov]),ey.define(`kk-password-strength`);var ty=y`
  :host {
    --kk-progress-bar-height: 1rem;
    --kk-progress-bar-track-color: var(--kk-color-neutral-200);
    --kk-progress-bar-indicator-color: var(--kk-color-primary-600);
    --kk-progress-bar-label-color: var(--kk-color-neutral-0);

    display: block;
  }

  .progress-bar {
    position: relative;
    background-color: var(--kk-progress-bar-track-color);
    height: var(--kk-progress-bar-height);
    border-radius: var(--kk-border-radius-pill);
    box-shadow: inset var(--kk-shadow-small);
    overflow: hidden;
  }

  .progress-bar__indicator {
    height: 100%;
    font-family: var(--kk-font-sans);
    font-size: 12px;
    font-weight: var(--kk-font-weight-normal);
    background-color: var(--kk-progress-bar-indicator-color);
    color: var(--kk-progress-bar-label-color);
    text-align: center;
    line-height: var(--kk-progress-bar-height);
    white-space: nowrap;
    overflow: hidden;
    transition:
      400ms width,
      400ms background-color;
    user-select: none;
    -webkit-user-select: none;
  }

  /* Indeterminate */
  .progress-bar--indeterminate .progress-bar__indicator {
    position: absolute;
    animation: indeterminate 2.5s infinite cubic-bezier(0.37, 0, 0.63, 1);
  }

  .progress-bar--indeterminate.progress-bar--rtl .progress-bar__indicator {
    animation-name: indeterminate-rtl;
  }

  @media (forced-colors: active) {
    .progress-bar {
      outline: solid 1px SelectedItem;
      background-color: var(--kk-color-neutral-0);
    }

    .progress-bar__indicator {
      outline: solid 1px SelectedItem;
      background-color: SelectedItem;
    }
  }

  @keyframes indeterminate {
    0% {
      left: -50%;
      width: 50%;
    }
    75%,
    100% {
      left: 100%;
      width: 50%;
    }
  }

  @keyframes indeterminate-rtl {
    0% {
      right: -50%;
      width: 50%;
    }
    75%,
    100% {
      right: 100%;
      width: 50%;
    }
  }
`,ny=`important`,ry=` !`+ny,iy=pl(class extends ml{constructor(e){if(super(e),e.type!==fl.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(ry);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?ny:``):n[e]=r}}return rt}}),ay,oy,sy,cy,ly,uy,dy,fy,py=class extends (cy=A,sy=[O({type:Number,reflect:!0})],oy=[O({type:Boolean,reflect:!0})],ay=[O()],cy){constructor(){super(...arguments),_(this,`localize`,new ol(this)),v(this,uy,h(ly,8,this,0)),h(ly,11,this),v(this,dy,h(ly,12,this,!1)),h(ly,15,this),v(this,fy,h(ly,16,this,``)),h(ly,19,this)}render(){return b`
      <div
        part="base"
        class=${D({"progress-bar":!0,"progress-bar--indeterminate":this.indeterminate,"progress-bar--rtl":this.localize.dir()===`rtl`})}
        role="progressbar"
        title=${T(this.title)}
        aria-label=${this.label.length>0?this.label:this.localize.term(`progress`)}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate?0:this.value}
      >
        <div part="indicator" class="progress-bar__indicator" style=${iy({width:`${this.value}%`})}>
          ${this.indeterminate?``:b` <slot part="label" class="progress-bar__label"></slot> `}
        </div>
      </div>
    `}};ly=p(cy),uy=new WeakMap,dy=new WeakMap,fy=new WeakMap,g(ly,4,`value`,sy,py,uy),g(ly,4,`indeterminate`,oy,py,dy),g(ly,4,`label`,ay,py,fy),m(ly,py),_(py,`styles`,[hl,ty]),py.define(`kk-progress-bar`);var my=y`
  :host {
    display: inline-block;
  }

  .tag {
    display: flex;
    align-items: center;
    border: solid 1px;
    line-height: 1;
    white-space: nowrap;
    user-select: none;
    -webkit-user-select: none;
  }

  .tag__remove::part(base) {
    color: inherit;
    padding: 0;
  }

  /* A cor é a do tema (styles/tema.styles.ts): uma regra para todos os papéis. */
  .tag:not(.tag--text) {
    background-color: var(--kk-tema-bg-subtle);
    border-color: var(--kk-tema-border);
    color: var(--kk-tema-fg-emphasis);
  }

  .tag:not(.tag--text):active > kk-icon-button {
    color: var(--kk-tema-fg);
  }

  /*
   * Modificadores de tamanho
   */

  .tag--small {
    font-size: var(--kk-button-font-size-small);
    height: calc(var(--kk-input-height-small) * 0.8);
    line-height: calc(var(--kk-input-height-small) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-small);
    padding: 0 var(--kk-spacing-x-small);
  }

  .tag--medium {
    font-size: var(--kk-button-font-size-medium);
    height: calc(var(--kk-input-height-medium) * 0.8);
    line-height: calc(var(--kk-input-height-medium) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-medium);
    padding: 0 var(--kk-spacing-small);
  }

  .tag--large {
    font-size: var(--kk-button-font-size-large);
    height: calc(var(--kk-input-height-large) * 0.8);
    line-height: calc(var(--kk-input-height-large) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-large);
    padding: 0 var(--kk-spacing-medium);
  }

  .tag__remove {
    margin-inline-start: var(--kk-spacing-x-small);
  }

  /*
   * Modificador pill
   */

  .tag--pill {
    border-radius: var(--kk-border-radius-pill);
  }
`,hy,gy,_y,vy,yy,by,xy,Sy,Cy,wy,Ty,Ey,Dy=class extends (by=A,yy=[O({reflect:!0})],vy=[O({reflect:!0})],_y=[O({reflect:!0})],gy=[O({type:Boolean,reflect:!0})],hy=[O({type:Boolean})],by){constructor(){super(...arguments),_(this,`localize`,new ol(this)),v(this,Sy,h(xy,8,this,``)),h(xy,11,this),v(this,Cy,h(xy,12,this,`neutral`)),h(xy,15,this),v(this,wy,h(xy,16,this,`medium`)),h(xy,19,this),v(this,Ty,h(xy,20,this,!1)),h(xy,23,this),v(this,Ey,h(xy,24,this,!1)),h(xy,27,this)}handleRemoveClick(){this.emit(`kk-remove`)}render(){let e=ul(this.tema,this.variant),t=!e&&this.variant===`text`;return b`
      <span
        part="base"
        class=${D({tag:!0,[`tema--${e??`neutral`}`]:!t,"tag--text":t,"tag--small":this.size===`small`,"tag--medium":this.size===`medium`,"tag--large":this.size===`large`,"tag--pill":this.pill,"tag--removable":this.removable})}
      >
        <slot part="content" class="tag__content"></slot>

        ${this.removable?b`
              <kk-icon-button
                part="remove-button"
                exportparts="base:remove-button__base"
                name="x"
                library="system"
                label=${this.localize.term(`remove`)}
                class="tag__remove"
                @click=${this.handleRemoveClick}
                tabindex="-1"
              ></kk-icon-button>
            `:``}
      </span>
    `}};xy=p(by),Sy=new WeakMap,Cy=new WeakMap,wy=new WeakMap,Ty=new WeakMap,Ey=new WeakMap,g(xy,4,`tema`,yy,Dy,Sy),g(xy,4,`variant`,vy,Dy,Cy),g(xy,4,`size`,_y,Dy,wy),g(xy,4,`pill`,gy,Dy,Ty),g(xy,4,`removable`,hy,Dy,Ey),m(xy,Dy),_(Dy,`styles`,[hl,dl,my]),_(Dy,`dependencies`,{"kk-icon-button":$d});var Oy=y`
  :host {
    display: block;
  }

  /** O popup. */
  .select {
    flex: 1 1 auto;
    display: inline-flex;
    width: 100%;
    position: relative;
    vertical-align: middle;
  }

  /*
   * Abrir e fechar a lista é CSS: opacidade e escala no painel do popup, com o @starting-style
   * dando o ponto de partida quando ele entra no top layer. A origem da escala vem do lado que
   * o posicionador escolheu (data-current-placement), e é por isso que o componente só desativa
   * o popup depois da transição. Quem espera o fim é o componente, pelo getAnimations().
   */
  .select::part(popup) {
    opacity: 0;
    scale: 0.9;
    transition:
      opacity var(--kk-select-transition, var(--kk-transition-fast)) ease,
      scale var(--kk-select-transition, var(--kk-transition-fast)) ease;
  }

  .select--open::part(popup) {
    opacity: 1;
    scale: 1;
  }

  @starting-style {
    .select--open::part(popup) {
      opacity: 0;
      scale: 0.9;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .select::part(popup) {
      transition: none;
    }
  }

  .select[data-current-placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .select[data-current-placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  /* Combobox */
  .select__combobox {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    position: relative;
    align-items: center;
    justify-content: start;
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-input-font-weight);
    letter-spacing: var(--kk-input-letter-spacing);
    vertical-align: middle;
    overflow: hidden;
    cursor: pointer;
    transition:
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) border,
      var(--kk-transition-fast) box-shadow,
      var(--kk-transition-fast) background-color;
  }

  .select__display-input {
    position: relative;
    width: 100%;
    font: inherit;
    border: none;
    background: none;
    color: var(--kk-input-color);
    cursor: inherit;
    overflow: hidden;
    padding: 0;
    margin: 0;
    -webkit-appearance: none;
  }

  .select__display-input::placeholder {
    color: var(--kk-input-placeholder-color);
  }

  .select:not(.select--disabled):hover .select__display-input {
    color: var(--kk-input-color-hover);
  }

  .select__display-input:focus {
    outline: none;
  }

  /* Com multiple, o campo de exibição fica escondido da vista. */
  .select--multiple:not(.select--placeholder-visible) .select__display-input {
    position: absolute;
    z-index: -1;
    inset-block-start: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  .select__value-input {
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    margin: 0;
    opacity: 0;
    z-index: -1;
  }

  .select__tags {
    display: flex;
    flex: 1;
    align-items: center;
    flex-wrap: wrap;
    margin-inline-start: var(--kk-spacing-2x-small);
  }

  .select__tags::slotted(kk-tag) {
    cursor: pointer !important;
  }

  .select--disabled .select__tags,
  .select--disabled .select__tags::slotted(kk-tag) {
    cursor: not-allowed !important;
  }

  /* Select padrão */
  .select--standard .select__combobox {
    background-color: var(--kk-input-background-color);
    border: solid var(--kk-input-border-width) var(--kk-input-border-color);
  }

  .select--standard.select--disabled .select__combobox {
    background-color: var(--kk-input-background-color-disabled);
    border-color: var(--kk-input-border-color-disabled);
    color: var(--kk-input-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
    outline: none;
  }

  .select--standard:not(.select--disabled).select--open .select__combobox,
  .select--standard:not(.select--disabled).select--focused .select__combobox {
    background-color: var(--kk-input-background-color-focus);
    border-color: var(--kk-input-border-color-focus);
    box-shadow: 0 0 0 var(--kk-focus-ring-width) var(--kk-input-focus-ring-color);
  }

  /* Select preenchido */
  .select--filled .select__combobox {
    border: none;
    background-color: var(--kk-input-filled-background-color);
    color: var(--kk-input-color);
  }

  .select--filled:hover:not(.select--disabled) .select__combobox {
    background-color: var(--kk-input-filled-background-color-hover);
  }

  .select--filled.select--disabled .select__combobox {
    background-color: var(--kk-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .select--filled:not(.select--disabled).select--open .select__combobox,
  .select--filled:not(.select--disabled).select--focused .select__combobox {
    background-color: var(--kk-input-filled-background-color-focus);
    outline: var(--kk-focus-ring);
  }

  /* Sizes */
  .select--small .select__combobox {
    border-radius: var(--kk-input-border-radius-small);
    font-size: var(--kk-input-font-size-small);
    min-height: var(--kk-input-height-small);
    padding-block: 0;
    padding-inline: var(--kk-input-spacing-small);
  }

  .select--small .select__clear {
    margin-inline-start: var(--kk-input-spacing-small);
  }

  .select--small .select__prefix::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-small);
  }

  .select--small.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-small);
  }

  .select--small.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-block: 2px;
    padding-inline-start: 0;
  }

  .select--small .select__tags {
    gap: 2px;
  }

  .select--medium .select__combobox {
    border-radius: var(--kk-input-border-radius-medium);
    font-size: var(--kk-input-font-size-medium);
    min-height: var(--kk-input-height-medium);
    padding-block: 0;
    padding-inline: var(--kk-input-spacing-medium);
  }

  .select--medium .select__clear {
    margin-inline-start: var(--kk-input-spacing-medium);
  }

  .select--medium .select__prefix::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-medium);
  }

  .select--medium.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-medium);
  }

  .select--medium.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-inline-start: 0;
    padding-block: 3px;
  }

  .select--medium .select__tags {
    gap: 3px;
  }

  .select--large .select__combobox {
    border-radius: var(--kk-input-border-radius-large);
    font-size: var(--kk-input-font-size-large);
    min-height: var(--kk-input-height-large);
    padding-block: 0;
    padding-inline: var(--kk-input-spacing-large);
  }

  .select--large .select__clear {
    margin-inline-start: var(--kk-input-spacing-large);
  }

  .select--large .select__prefix::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-large);
  }

  .select--large.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-large);
  }

  .select--large.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-inline-start: 0;
    padding-block: 4px;
  }

  .select--large .select__tags {
    gap: 4px;
  }

  /* Pills */
  .select--pill.select--small .select__combobox {
    border-radius: var(--kk-input-height-small);
  }

  .select--pill.select--medium .select__combobox {
    border-radius: var(--kk-input-height-medium);
  }

  .select--pill.select--large .select__combobox {
    border-radius: var(--kk-input-height-large);
  }

  /* Prefixo e sufixo. */
  .select__prefix,
  .select__suffix {
    flex: 0;
    display: inline-flex;
    align-items: center;
    color: var(--kk-input-placeholder-color);
  }

  .select__suffix::slotted(*) {
    margin-inline-start: var(--kk-spacing-small);
  }

  /* Botão de limpar */
  .select__clear {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: inherit;
    color: var(--kk-input-icon-color);
    border: none;
    background: none;
    padding: 0;
    transition: var(--kk-transition-fast) color;
    cursor: pointer;
  }

  .select__clear:hover {
    color: var(--kk-input-icon-color-hover);
  }

  .select__clear:focus {
    outline: none;
  }

  /* Ícone de expandir */
  .select__expand-icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    transition: var(--kk-transition-medium) rotate ease;
    rotate: 0;
    margin-inline-start: var(--kk-spacing-small);
  }

  .select--open .select__expand-icon {
    rotate: -180deg;
  }

  /* Listbox */
  .select__listbox {
    display: block;
    position: relative;
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-normal);
    box-shadow: var(--kk-shadow-large);
    background: var(--kk-panel-background-color);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-medium);
    padding-block: var(--kk-spacing-x-small);
    padding-inline: 0;
    overflow: auto;
    overscroll-behavior: none;

    /* Obedece ao tamanho automático do popup. */
    max-width: var(--kk-popup-auto-size-available-width);
    max-height: var(--kk-popup-auto-size-available-height);
  }

  .select__listbox ::slotted(kk-divider) {
    --kk-divider-spacing: var(--kk-spacing-x-small);
  }

  .select__listbox ::slotted(small) {
    display: block;
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-semibold);
    color: var(--kk-color-text-muted);
    padding-block: var(--kk-spacing-2x-small);
    padding-inline: var(--kk-spacing-x-large);
  }

  /*
   * O alto contraste do sistema (forced-colors) apaga toda box-shadow, e o anel
   * de foco deste campo é uma: quem navega por teclado perdia de vista em que
   * campo está. Ali o foco vira contorno na cor de destaque do sistema.
   */
  @media (forced-colors: active) {
    .select--focused .select__combobox,
    .select--open .select__combobox {
      outline: var(--kk-focus-ring-width) solid Highlight;
      outline-offset: var(--kk-focus-ring-offset);
    }
  }
`,ky=class extends ml{constructor(e){if(super(e),this.it=x,e.type!==fl.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===x||e==null)return this._t=void 0,this.it=e;if(e===rt)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};ky.directiveName=`unsafeHTML`,ky.resultType=1;var Ay=pl(ky);function jy(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function My(e,t,n=`vertical`,r=`smooth`){let i=jy(e,t),a=i.top+t.scrollTop,o=i.left+t.scrollLeft,s=t.scrollLeft,c=t.scrollLeft+t.offsetWidth,l=t.scrollTop,u=t.scrollTop+t.offsetHeight;(n===`horizontal`||n===`both`)&&(o<s?t.scrollTo({left:o,behavior:r}):o+e.clientWidth>c&&t.scrollTo({left:o-t.offsetWidth+e.clientWidth,behavior:r})),(n===`vertical`||n===`both`)&&(a<l?t.scrollTo({top:a,behavior:r}):a+e.clientHeight>u&&t.scrollTo({top:a-t.offsetHeight+e.clientHeight,behavior:r}))}var Ny,Py,Fy,Iy,Ly,Ry,zy,By,Vy,Hy,Uy,Wy,Gy,Ky,qy,Jy,Yy,Xy,Zy,Qy,$y,e2,t2,n2,r2,i2,a2,o2,s2,c2,l2,u2,K,d2,f2,p2,m2,h2,g2,_2,v2,y2,b2,x2,S2,C2,w2,T2,E2,D2,O2,k2,A2,j2,M2,N2,P2,F2,I2,L2,q=class extends (u2=A,l2=[yl(`.select`)],c2=[yl(`.select__combobox`)],s2=[yl(`.select__display-input`)],o2=[yl(`.select__value-input`)],a2=[yl(`.select__listbox`)],i2=[k()],r2=[k()],n2=[k()],t2=[k()],e2=[k()],$y=[O()],Qy=[k()],Zy=[O({attribute:`value`})],Xy=[O({reflect:!0})],Yy=[O()],Jy=[O({type:Boolean,reflect:!0})],qy=[O({attribute:`max-options-visible`,type:Number})],Ky=[O({type:Boolean,reflect:!0})],Gy=[O({type:Boolean})],Wy=[O({type:Boolean,reflect:!0})],Uy=[O({type:Boolean,reflect:!0})],Hy=[O({type:Boolean,reflect:!0})],Vy=[O()],By=[O({reflect:!0})],zy=[O({attribute:`help-text`})],Ry=[O({reflect:!0,converter:_d})],Ly=[O({type:Boolean,reflect:!0})],Iy=[O()],Fy=[wl(`disabled`,{waitUntilFirstUpdate:!0})],Py=[wl([`defaultValue`,`value`],{waitUntilFirstUpdate:!0})],Ny=[wl(`open`,{waitUntilFirstUpdate:!0})],u2){constructor(){super(...arguments),h(K,5,this),_(this,`validade`,new Pf(this,{interacaoEm:[`kk-blur`,`kk-input`]})),_(this,`hasSlotController`,new Yl(this,`help-text`,`label`)),_(this,`localize`,new ol(this)),_(this,`typeToSelectString`,``),_(this,`typeToSelectTimeout`),_(this,`closeWatcher`),v(this,d2,h(K,8,this)),h(K,11,this),v(this,f2,h(K,12,this)),h(K,15,this),v(this,p2,h(K,16,this)),h(K,19,this),v(this,m2,h(K,20,this)),h(K,23,this),v(this,h2,h(K,24,this)),h(K,27,this),_(this,`vigiaDosRotulos`,new MutationObserver(()=>{this.multiple?this.requestUpdate():this.displayLabel=this.selectedOptions[0]?.getTextLabel()??``})),v(this,g2,h(K,28,this,!1)),h(K,31,this),v(this,_2,h(K,32,this,``)),h(K,35,this),v(this,v2,h(K,36,this)),h(K,39,this),v(this,y2,h(K,40,this,[])),h(K,43,this),v(this,b2,h(K,44,this,!1)),h(K,47,this),v(this,x2,h(K,48,this,``)),h(K,51,this),_(this,`_value`,``),v(this,S2,h(K,52,this,``)),h(K,55,this),v(this,C2,h(K,56,this,`medium`)),h(K,59,this),v(this,w2,h(K,60,this,``)),h(K,63,this),v(this,T2,h(K,64,this,!1)),h(K,67,this),v(this,E2,h(K,68,this,3)),h(K,71,this),v(this,D2,h(K,72,this,!1)),h(K,75,this),v(this,O2,h(K,76,this,!1)),h(K,79,this),v(this,k2,h(K,80,this,!1)),h(K,83,this),v(this,A2,h(K,84,this,!1)),h(K,87,this),v(this,j2,h(K,88,this,!1)),h(K,91,this),v(this,M2,h(K,92,this,``)),h(K,95,this),v(this,N2,h(K,96,this,`bottom`)),h(K,99,this),v(this,P2,h(K,100,this,``)),h(K,103,this),v(this,F2,h(K,104,this,``)),h(K,107,this),v(this,I2,h(K,108,this,!1)),h(K,111,this),v(this,L2,h(K,112,this,e=>b`
      <kk-tag
        part="tag"
        exportparts="
              base:tag__base,
              content:tag__content,
              remove-button:tag__remove-button,
              remove-button__base:tag__remove-button__base
            "
        ?pill=${this.pill}
        size=${this.size}
        removable
        @kk-remove=${t=>this.handleTagRemove(t,e)}
      >
        ${e.getTextLabel()}
      </kk-tag>
    `)),h(K,115,this),_(this,`handleDocumentFocusIn`,e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}),_(this,`handleDocumentKeyDown`,e=>{let t=e.target,n=t.closest(`.select__clear`)!==null,r=t.closest(`kk-icon-button`)!==null;if(!(n||r)){if(e.key===`Escape`&&this.open&&!this.closeWatcher&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key===`Enter`||e.key===` `&&this.typeToSelectString===``){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if([`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key)){let t=this.getAllOptions(),n=t.indexOf(this.currentOption),r=Math.max(0,n);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key===`ArrowDown`?(r=n+1,r>t.length-1&&(r=0)):e.key===`ArrowUp`?(r=n-1,r<0&&(r=t.length-1)):e.key===`Home`?r=0:e.key===`End`&&(r=t.length-1),this.setCurrentOption(t[r])}if(e.key&&e.key.length===1||e.key===`Backspace`){let t=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key===`Backspace`)return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString=``,1e3),e.key===`Backspace`?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();let n=Fs(this.typeToSelectString);for(let e of t)if(Fs(e.getTextLabel()).startsWith(n)){this.setCurrentOption(e);break}}}}),_(this,`handleDocumentMouseDown`,e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()})}get value(){return this._value}set value(e){e=this.multiple?Array.isArray(e)?e:e.split(` `):Array.isArray(e)?e.join(` `):e,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get validity(){return this.valueInput.validity}get validationMessage(){return this.valueInput.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this.updateValidity()}connectedCallback(){super.connectedCallback(),setTimeout(()=>{this.handleDefaultSlotChange()}),this.vigiaDosRotulos.observe(this,{characterData:!0,subtree:!0}),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.vigiaDosRotulos.disconnect()}addOpenListeners(){document.addEventListener(`focusin`,this.handleDocumentFocusIn),document.addEventListener(`keydown`,this.handleDocumentKeyDown),document.addEventListener(`mousedown`,this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().addEventListener(`focusin`,this.handleDocumentFocusIn),`CloseWatcher`in window&&(this.closeWatcher?.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.open&&(this.hide(),this.displayInput.focus({preventScroll:!0}))})}removeOpenListeners(){document.removeEventListener(`focusin`,this.handleDocumentFocusIn),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`mousedown`,this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().removeEventListener(`focusin`,this.handleDocumentFocusIn),this.closeWatcher?.destroy()}handleFocus(){this.hasFocus=!0,this.displayInput.setSelectionRange(0,0),this.emit(`kk-focus`)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleLabelClick(){this.displayInput.focus()}handleComboboxMouseDown(e){let t=e.composedPath().some(e=>e instanceof Element&&e.tagName.toLowerCase()===`kk-icon-button`);this.disabled||t||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.key!==`Tab`&&(e.stopPropagation(),this.handleDocumentKeyDown(e))}handleClearClick(e){e.stopPropagation(),this.valueHasChanged=!0,this.value!==``&&(this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.emit(`kk-clear`),this.emit(`kk-input`),this.emit(`kk-change`)}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let t=e.target.closest(`kk-option`),n=this.value;t&&!t.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(t):this.setSelectedOptions(t),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.value!==n&&this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){customElements.get(`kk-option`)||customElements.whenDefined(`kk-option`).then(()=>this.handleDefaultSlotChange());let e=this.getAllOptions(),t=this.valueHasChanged?this.value:this.defaultValue,n=Array.isArray(t)?t:[t],r=[];e.forEach(e=>{r.push(e.value)}),this.setSelectedOptions(e.filter(e=>n.includes(e.value)))}handleTagRemove(e,t){e.stopPropagation(),this.valueHasChanged=!0,this.disabled||(this.toggleOptionSelection(t,!1),this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)}))}getAllOptions(){return[...this.querySelectorAll(`kk-option`)]}getFirstOption(){return this.querySelector(`kk-option`)}setCurrentOption(e){this.getAllOptions().forEach(e=>{e.current=!1,e.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus())}setSelectedOptions(e){let t=this.getAllOptions(),n=Array.isArray(e)?e:[e];t.forEach(e=>{e.selected=!1}),n.length&&n.forEach(e=>{e.selected=!0}),this.selectionChanged()}toggleOptionSelection(e,t){e.selected=t===!0||t===!1?t:!e.selected,this.selectionChanged()}selectionChanged(){let e=this.getAllOptions();this.selectedOptions=e.filter(e=>e.selected);let t=this.valueHasChanged;if(this.multiple){let e=this.selectedOptions.map(e=>e.value);this.value=e,this.displayLabel=this.placeholder&&this.value.length===0?``:this.localize.term(`numOptionsSelected`,this.selectedOptions.length);let t=new FormData;e.forEach(e=>{t.append(this.name,e)}),this._internals.setFormValue(t)}else{let e=this.selectedOptions[0],t=e?.value??``;this.value=t,this.displayLabel=e?.getTextLabel?.()??``,this._internals.setFormValue(t)}this.valueHasChanged=t,this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let n=this.getTag(e,t);return b`<div @kk-remove=${t=>this.handleTagRemove(t,e)}>
          ${typeof n==`string`?Ay(n):n}
        </div>`}return t===this.maxOptionsVisible?b`<kk-tag size=${this.size}>+${this.selectedOptions.length-t}</kk-tag>`:b``})}handleDisabledChange(){this.disabled&&(this.open=!1,this.handleOpenChange())}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===`value`){let e=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=e}}handleValueChange(){if(!this.valueHasChanged){let e=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=e}let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value];this.setSelectedOptions(e.filter(e=>t.includes(e.value)))}async handleOpenChange(){this.open&&!this.disabled?(this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption()),this.emit(`kk-show`),this.addOpenListeners(),this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await nf(this,this.popup.popup),this.currentOption&&My(this.currentOption,this.listbox,`vertical`,`auto`),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.removeOpenListeners(),await nf(this,this.popup.popup),this.open||(this.popup.active=!1),this.emit(`kk-after-hide`))}async show(){if(this.open||this.disabled)this.open=!1;else return this.open=!0,ud(this,`kk-after-show`)}async hide(){if(!this.open||this.disabled)this.open=!1;else return this.open=!1,ud(this,`kk-after-hide`)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.valueInput.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.aplicar(this.valueInput.validity.valid,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(this.valueInput.validity,Mf(this.valueInput),this.valueInput)}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=this.clearable&&!this.disabled&&this.value.length>0,a=this.placeholder&&this.value&&this.value.length<=0;return b`
      <div
        part="form-control"
        class=${D({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
      >
        <label
          id="label"
          part="form-control-label"
          class="form-control__label"
          aria-hidden=${n?`false`:`true`}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <kk-popup
            class=${D({select:!0,"select--standard":!0,"select--filled":this.filled,"select--pill":this.pill,"select--open":this.open,"select--disabled":this.disabled,"select--multiple":this.multiple,"select--focused":this.hasFocus,"select--placeholder-visible":a,"select--top":this.placement===`top`,"select--bottom":this.placement===`bottom`,"select--small":this.size===`small`,"select--medium":this.size===`medium`,"select--large":this.size===`large`})}
            placement=${this.placement}
            flip
            shift
            sync="width"
            auto-size="vertical"
            auto-size-padding="10"
          >
            <div
              part="combobox"
              class="select__combobox"
              slot="anchor"
              @keydown=${this.handleComboboxKeyDown}
              @mousedown=${this.handleComboboxMouseDown}
            >
              <slot part="prefix" name="prefix" class="select__prefix"></slot>

              <input
                part="display-input"
                class="select__display-input"
                type="text"
                placeholder=${this.placeholder}
                .disabled=${this.disabled}
                .value=${this.displayLabel}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                readonly
                aria-controls="listbox"
                aria-expanded=${this.open?`true`:`false`}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled?`true`:`false`}
                aria-describedby="help-text"
                role="combobox"
                tabindex="0"
                @focus=${this.handleFocus}
                @blur=${this.handleBlur}
              />

              ${this.multiple?b`<div part="tags" class="select__tags">${this.tags}</div>`:``}

              <input
                class="select__value-input"
                type="text"
                ?disabled=${this.disabled}
                ?required=${this.required}
                .value=${Array.isArray(this.value)?this.value.join(`, `):this.value}
                tabindex="-1"
                aria-hidden="true"
                @focus=${()=>this.focus()}
              />

              ${i?b`
                    <button
                      part="clear-button"
                      class="select__clear"
                      type="button"
                      aria-label=${this.localize.term(`clearEntry`)}
                      @mousedown=${this.handleClearMouseDown}
                      @click=${this.handleClearClick}
                      tabindex="-1"
                    >
                      <slot name="clear-icon">
                        <kk-icon name="circle-x" library="system"></kk-icon>
                      </slot>
                    </button>
                  `:``}

              <slot name="suffix" part="suffix" class="select__suffix"></slot>

              <slot name="expand-icon" part="expand-icon" class="select__expand-icon">
                <kk-icon library="system" name="chevron-down"></kk-icon>
              </slot>
            </div>

            <div
              id="listbox"
              role="listbox"
              aria-expanded=${this.open?`true`:`false`}
              aria-multiselectable=${this.multiple?`true`:`false`}
              aria-labelledby="label"
              part="listbox"
              class="select__listbox"
              tabindex="-1"
              @mouseup=${this.handleOptionClick}
              @slotchange=${this.handleDefaultSlotChange}
            >
              <slot></slot>
            </div>
          </kk-popup>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};K=p(u2),d2=new WeakMap,f2=new WeakMap,p2=new WeakMap,m2=new WeakMap,h2=new WeakMap,g2=new WeakMap,_2=new WeakMap,v2=new WeakMap,y2=new WeakMap,b2=new WeakMap,x2=new WeakMap,S2=new WeakMap,C2=new WeakMap,w2=new WeakMap,T2=new WeakMap,E2=new WeakMap,D2=new WeakMap,O2=new WeakMap,k2=new WeakMap,A2=new WeakMap,j2=new WeakMap,M2=new WeakMap,N2=new WeakMap,P2=new WeakMap,F2=new WeakMap,I2=new WeakMap,L2=new WeakMap,g(K,4,`popup`,l2,q,d2),g(K,4,`combobox`,c2,q,f2),g(K,4,`displayInput`,s2,q,p2),g(K,4,`valueInput`,o2,q,m2),g(K,4,`listbox`,a2,q,h2),g(K,4,`hasFocus`,i2,q,g2),g(K,4,`displayLabel`,r2,q,_2),g(K,4,`currentOption`,n2,q,v2),g(K,4,`selectedOptions`,t2,q,y2),g(K,4,`valueHasChanged`,e2,q,b2),g(K,4,`name`,$y,q,x2),g(K,3,`value`,Qy,q),g(K,4,`defaultValue`,Zy,q,S2),g(K,4,`size`,Xy,q,C2),g(K,4,`placeholder`,Yy,q,w2),g(K,4,`multiple`,Jy,q,T2),g(K,4,`maxOptionsVisible`,qy,q,E2),g(K,4,`disabled`,Ky,q,D2),g(K,4,`clearable`,Gy,q,O2),g(K,4,`open`,Wy,q,k2),g(K,4,`filled`,Uy,q,A2),g(K,4,`pill`,Hy,q,j2),g(K,4,`label`,Vy,q,M2),g(K,4,`placement`,By,q,N2),g(K,4,`helpText`,zy,q,P2),g(K,4,`form`,Ry,q,F2),g(K,4,`required`,Ly,q,I2),g(K,4,`getTag`,Iy,q,L2),g(K,1,`handleDisabledChange`,Fy,q),g(K,1,`handleValueChange`,Py,q),g(K,1,`handleOpenChange`,Ny,q),m(K,q),_(q,`styles`,[hl,Zp,Oy]),_(q,`dependencies`,{"kk-icon":Au,"kk-popup":R,"kk-tag":Dy}),_(q,`formAssociated`,!0),q.define(`kk-select`),jf.define(`kk-spinner`);var R2=y`
  :host {
    --kk-stat-icon-size: 3rem;

    display: block;
  }

  /*
   * O cartão é inline-block por natureza; num painel de indicadores ele precisa
   * preencher a célula da grade, senão cada um fica com a largura do próprio texto e
   * a faixa sai desalinhada.
   */
  .stat {
    inline-size: 100%;
  }

  .stat__layout {
    display: flex;
    align-items: center;
    gap: var(--kk-spacing-medium);
  }

  .stat__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    inline-size: var(--kk-stat-icon-size);
    block-size: var(--kk-stat-icon-size);
    border-radius: var(--kk-border-radius-large);
    font-size: calc(var(--kk-stat-icon-size) / 2);
    background-color: var(--kk-color-primary-100);
    color: var(--kk-primary-fg);
  }

  :host([variant='success']) .stat__icon {
    background-color: var(--kk-color-success-100);
    color: var(--kk-success-fg);
  }

  :host([variant='neutral']) .stat__icon {
    background-color: var(--kk-color-neutral-100);
    color: var(--kk-color-neutral-600);
  }

  :host([variant='warning']) .stat__icon {
    background-color: var(--kk-color-warning-100);
    color: var(--kk-warning-fg);
  }

  :host([variant='danger']) .stat__icon {
    background-color: var(--kk-color-danger-100);
    color: var(--kk-danger-fg);
  }

  .stat__info {
    display: flex;
    flex-direction: column;
    gap: var(--kk-spacing-3x-small);
    min-inline-size: 0;
  }

  .stat__label {
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-semibold);
    color: var(--kk-color-neutral-700);
  }

  .stat__description {
    font-size: var(--kk-font-size-x-small);
    color: var(--kk-color-text-muted);
  }

  .stat__value {
    font-size: var(--kk-font-size-large);
    font-weight: var(--kk-font-weight-bold);
    line-height: var(--kk-line-height-dense);
    color: var(--kk-color-neutral-900);
  }

  .stat__trend {
    display: inline-flex;
    align-items: center;
    gap: var(--kk-spacing-3x-small);
    font-size: var(--kk-font-size-x-small);
    font-weight: var(--kk-font-weight-semibold);
  }

  .stat__trend--up {
    color: var(--kk-success-fg);
  }

  .stat__trend--down {
    color: var(--kk-danger-fg);
  }

  .stat__trend-label {
    font-weight: var(--kk-font-weight-normal);
    color: var(--kk-color-text-muted);
  }
`,z2,B2,V2,H2,U2,W2,G2,K2,q2,J,J2,Y2,X2,Z2,Q2,$2,e4,t4,n4=class extends (q2=A,K2=[O()],G2=[O()],W2=[O()],U2=[O()],H2=[O()],V2=[O({reflect:!0})],B2=[O({type:Number})],z2=[O({attribute:`trend-label`})],q2){constructor(){super(...arguments),_(this,`localize`,new ol(this)),_(this,`hasSlotController`,new Yl(this,`description`,`footer`,`icon`,`label`,`value`)),v(this,J2,h(J,8,this,``)),h(J,11,this),v(this,Y2,h(J,12,this,``)),h(J,15,this),v(this,X2,h(J,16,this,``)),h(J,19,this),v(this,Z2,h(J,20,this,``)),h(J,23,this),v(this,Q2,h(J,24,this,`default`)),h(J,27,this),v(this,$2,h(J,28,this,`primary`)),h(J,31,this),v(this,e4,h(J,32,this)),h(J,35,this),v(this,t4,h(J,36,this,``)),h(J,39,this)}renderTendencia(){if(this.trend===void 0||this.trend===0)return x;let e=this.trend>0;return b`
      <span
        part="trend"
        class=${D({stat__trend:!0,"stat__trend--up":e,"stat__trend--down":!e})}
      >
        <kk-icon name=${e?`trending-up`:`trending-down`}></kk-icon>
        ${this.localizarPercentual(this.trend)}
        ${this.trendLabel?b`<span class="stat__trend-label">${this.trendLabel}</span>`:x}
      </span>
    `}localizarPercentual(e){let t=this.localize.escrita(),n=Math.round(Math.abs(e)*10)/10,r=n===0?``:e<0?`-`:`+`;return t.comPorcento(`${r}${t.numeroCom(n,{maximoDeCasas:1})}`)}render(){let e=this.icon!==``||this.hasSlotController.test(`icon`);return b`
      <kk-card part="base" class="stat" variant=${this.variant} exportparts="base:card, body:card-body">
        <div class="stat__layout">
          ${e?b`
                <div part="icon" class="stat__icon">
                  <slot name="icon">
                    ${this.icon?b`<kk-icon name=${this.icon} library=${this.library}></kk-icon>`:x}
                  </slot>
                </div>
              `:x}

          <div class="stat__info">
            <span part="label" class="stat__label"><slot name="label">${this.label}</slot></span>
            ${this.description||this.hasSlotController.test(`description`)?b`
                  <span part="description" class="stat__description">
                    <slot name="description">${this.description}</slot>
                  </span>
                `:x}
            <span part="value" class="stat__value"><slot name="value">${this.value}</slot></span>
            ${this.renderTendencia()}
          </div>
        </div>

        <slot name="footer"></slot>
      </kk-card>
    `}};J=p(q2),J2=new WeakMap,Y2=new WeakMap,X2=new WeakMap,Z2=new WeakMap,Q2=new WeakMap,$2=new WeakMap,e4=new WeakMap,t4=new WeakMap,g(J,4,`label`,K2,n4,J2),g(J,4,`value`,G2,n4,Y2),g(J,4,`description`,W2,n4,X2),g(J,4,`icon`,U2,n4,Z2),g(J,4,`library`,H2,n4,Q2),g(J,4,`variant`,V2,n4,$2),g(J,4,`trend`,B2,n4,e4),g(J,4,`trendLabel`,z2,n4,t4),m(J,n4),_(n4,`styles`,[hl,R2]),_(n4,`dependencies`,{"kk-card":Jp,"kk-icon":Au}),n4.define(`kk-stat`);var r4=y`
  :host {
    display: inline-block;
  }

  :host([size='small']) {
    align-content: center;
    padding-inline-end: var(--kk-spacing-medium);
    --kk-switch-height: var(--kk-toggle-size-small);
    --kk-switch-thumb-size: calc(var(--kk-toggle-size-small) + 4px);
    --kk-switch-width: calc(var(--kk-switch-height) * 2);

    font-size: var(--kk-input-font-size-small);
  }

  :host([size='medium']) {
    align-content: center;
    padding-inline-end: var(--kk-spacing-medium);
    --kk-switch-height: var(--kk-toggle-size-medium);
    --kk-switch-thumb-size: calc(var(--kk-toggle-size-medium) + 4px);
    --kk-switch-width: calc(var(--kk-switch-height) * 2);

    font-size: var(--kk-input-font-size-medium);
  }

  :host([size='large']) {
    align-content: center;
    padding-inline-end: var(--kk-spacing-medium);
    --kk-switch-height: var(--kk-toggle-size-large);
    --kk-switch-thumb-size: calc(var(--kk-toggle-size-large) + 4px);
    --kk-switch-width: calc(var(--kk-switch-height) * 2);

    font-size: var(--kk-input-font-size-large);
  }

  .switch {
    position: relative;
    display: inline-flex;
    align-items: center;
    font-family: var(--kk-input-font-family);
    font-size: inherit;
    font-weight: var(--kk-input-font-weight);
    color: var(--kk-input-label-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .switch__control {
    flex: 0 0 auto;
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--kk-switch-width);
    height: var(--kk-switch-height);
    background-color: var(--kk-color-neutral-400);
    border: solid var(--kk-input-border-width) var(--kk-color-neutral-400);
    border-radius: var(--kk-switch-height);
    transition:
      var(--kk-transition-fast) border-color,
      var(--kk-transition-fast) background-color;
  }

  .switch__control .switch__thumb {
    width: var(--kk-switch-thumb-size);
    height: var(--kk-switch-thumb-size);
    background-color: var(--kk-color-neutral-0);
    border-radius: 50%;
    border: solid var(--kk-input-border-width) var(--kk-color-neutral-400);
    translate: calc((var(--kk-switch-width) - var(--kk-switch-height)) / -2);
    transition:
      var(--kk-transition-fast) translate ease,
      var(--kk-transition-fast) background-color,
      var(--kk-transition-fast) border-color,
      var(--kk-transition-fast) box-shadow;
  }

  .switch__input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  /* Hover */
  .switch:not(.switch--checked):not(.switch--disabled) .switch__control:hover {
    background-color: var(--kk-color-neutral-400);
    border-color: var(--kk-color-neutral-400);
  }

  .switch:not(.switch--checked):not(.switch--disabled) .switch__control:hover .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-neutral-400);
  }

  /* Focus */
  .switch:not(.switch--checked):not(.switch--disabled) .switch__input:focus-visible ~ .switch__control {
    background-color: var(--kk-color-neutral-400);
    border-color: var(--kk-color-neutral-400);
  }

  .switch:not(.switch--checked):not(.switch--disabled) .switch__input:focus-visible ~ .switch__control .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Checked */
  .switch--checked .switch__control {
    background-color: var(--kk-color-primary-600);
    border-color: var(--kk-color-primary-600);
  }

  .switch--checked .switch__control .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
    translate: calc((var(--kk-switch-width) - var(--kk-switch-height)) / 2);
  }

  /* Marcado + hover */
  .switch.switch--checked:not(.switch--disabled) .switch__control:hover {
    background-color: var(--kk-color-primary-600);
    border-color: var(--kk-color-primary-600);
  }

  .switch.switch--checked:not(.switch--disabled) .switch__control:hover .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
  }

  /* Marcado + foco */
  .switch.switch--checked:not(.switch--disabled) .switch__input:focus-visible ~ .switch__control {
    background-color: var(--kk-color-primary-600);
    border-color: var(--kk-color-primary-600);
  }

  .switch.switch--checked:not(.switch--disabled) .switch__input:focus-visible ~ .switch__control .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Disabled */
  .switch--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .switch__label {
    display: inline-block;
    line-height: var(--kk-switch-height);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) .switch__label::after {
    content: var(--kk-input-required-content);
    color: var(--kk-input-required-content-color);
    margin-inline-start: var(--kk-input-required-content-offset);
  }

  @media (forced-colors: active) {
    .switch.switch--checked:not(.switch--disabled) .switch__control:hover .switch__thumb,
    .switch--checked .switch__control .switch__thumb {
      background-color: ButtonText;
    }
  }
`,i4,a4,o4,s4,c4,l4,u4,d4,f4,p4,m4,h4,g4,_4,v4,Y,y4,b4,x4,S4,C4,w4,T4,E4,D4,O4,k4,A4=class extends (v4=A,_4=[yl(`input[type="checkbox"]`)],g4=[k()],h4=[O()],m4=[O()],p4=[O()],f4=[O({reflect:!0})],d4=[O({type:Boolean,reflect:!0})],u4=[O({type:Boolean,reflect:!0})],l4=[xl(`checked`)],c4=[O({reflect:!0,converter:_d})],s4=[O({type:Boolean,reflect:!0})],o4=[O({attribute:`help-text`})],a4=[wl([`checked`,`value`],{waitUntilFirstUpdate:!0})],i4=[wl(`disabled`,{waitUntilFirstUpdate:!0})],v4){constructor(){super(...arguments),h(Y,5,this),_(this,`validade`,new Pf(this,{interacaoEm:[`kk-input`]})),_(this,`hasSlotController`,new Yl(this,`help-text`)),v(this,y4,h(Y,8,this)),h(Y,11,this),v(this,b4,h(Y,12,this,!1)),h(Y,15,this),v(this,x4,h(Y,16,this,``)),h(Y,19,this),v(this,S4,h(Y,20,this,``)),h(Y,23,this),v(this,C4,h(Y,24,this)),h(Y,27,this),v(this,w4,h(Y,28,this,`medium`)),h(Y,31,this),v(this,T4,h(Y,32,this,!1)),h(Y,35,this),v(this,E4,h(Y,36,this,!1)),h(Y,39,this),_(this,`defaultChecked`,h(Y,52,this,!1)),h(Y,55,this),v(this,D4,h(Y,40,this,``)),h(Y,43,this),v(this,O4,h(Y,44,this,!1)),h(Y,47,this),v(this,k4,h(Y,48,this,``)),h(Y,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.aplicar(this.input.validity.valid,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(this.input.validity,Mf(this.input),this.input)}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return b`
      <div
        class=${D({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${D({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${T(this.value)}
            .checked=${Xp(this.checked)}
            .disabled=${this.disabled}
            .required=${this.required}
            role="switch"
            aria-checked=${this.checked?`true`:`false`}
            aria-describedby="help-text"
            @click=${this.handleClick}
            @input=${this.handleInput}
            @blur=${this.handleBlur}
            @focus=${this.handleFocus}
            @keydown=${this.handleKeyDown}
          />

          <span part="control" class="switch__control">
            <span part="thumb" class="switch__thumb"></span>
          </span>

          <div part="label" class="switch__label">
            <slot></slot>
          </div>
        </label>

        <div
          aria-hidden=${t?`false`:`true`}
          class="form-control__help-text"
          id="help-text"
          part="form-control-help-text"
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};Y=p(v4),y4=new WeakMap,b4=new WeakMap,x4=new WeakMap,S4=new WeakMap,C4=new WeakMap,w4=new WeakMap,T4=new WeakMap,E4=new WeakMap,D4=new WeakMap,O4=new WeakMap,k4=new WeakMap,g(Y,4,`input`,_4,A4,y4),g(Y,4,`hasFocus`,g4,A4,b4),g(Y,4,`title`,h4,A4,x4),g(Y,4,`name`,m4,A4,S4),g(Y,4,`value`,p4,A4,C4),g(Y,4,`size`,f4,A4,w4),g(Y,4,`disabled`,d4,A4,T4),g(Y,4,`checked`,u4,A4,E4),g(Y,4,`form`,c4,A4,D4),g(Y,4,`required`,s4,A4,O4),g(Y,4,`helpText`,o4,A4,k4),g(Y,1,`handleStateChange`,a4,A4),g(Y,1,`handleDisabledChange`,i4,A4),g(Y,5,`defaultChecked`,l4,A4),m(Y,A4),_(A4,`styles`,[hl,Zp,r4]),_(A4,`formAssociated`,!0),A4.define(`kk-switch`);var j4=y`
  :host {
    display: block;
  }

  .textarea {
    display: grid;
    align-items: center;
    position: relative;
    width: 100%;
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-input-font-weight);
    line-height: var(--kk-line-height-normal);
    letter-spacing: var(--kk-input-letter-spacing);
    vertical-align: middle;
    transition:
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) border,
      var(--kk-transition-fast) box-shadow,
      var(--kk-transition-fast) background-color;
    cursor: text;
  }

  /* Textarea padrão */
  .textarea--standard {
    background-color: var(--kk-input-background-color);
    border: solid var(--kk-input-border-width) var(--kk-input-border-color);
  }

  .textarea--standard:hover:not(.textarea--disabled) {
    background-color: var(--kk-input-background-color-hover);
    border-color: var(--kk-input-border-color-hover);
  }
  .textarea--standard:hover:not(.textarea--disabled) .textarea__control {
    color: var(--kk-input-color-hover);
  }

  .textarea--standard.textarea--focused:not(.textarea--disabled) {
    background-color: var(--kk-input-background-color-focus);
    border-color: var(--kk-input-border-color-focus);
    color: var(--kk-input-color-focus);
    box-shadow: 0 0 0 var(--kk-focus-ring-width) var(--kk-input-focus-ring-color);
  }

  .textarea--standard.textarea--focused:not(.textarea--disabled) .textarea__control {
    color: var(--kk-input-color-focus);
  }

  .textarea--standard.textarea--disabled {
    background-color: var(--kk-input-background-color-disabled);
    border-color: var(--kk-input-border-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .textarea--standard.textarea--disabled .textarea__control {
    color: var(--kk-input-color-disabled);
  }

  .textarea--standard.textarea--disabled .textarea__control::placeholder {
    color: var(--kk-input-placeholder-color-disabled);
  }

  /* Textarea preenchida */
  .textarea--filled {
    border: none;
    background-color: var(--kk-input-filled-background-color);
    color: var(--kk-input-color);
  }

  .textarea--filled:hover:not(.textarea--disabled) {
    background-color: var(--kk-input-filled-background-color-hover);
  }

  .textarea--filled.textarea--focused:not(.textarea--disabled) {
    background-color: var(--kk-input-filled-background-color-focus);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .textarea--filled.textarea--disabled {
    background-color: var(--kk-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .textarea__control {
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    line-height: 1.4;
    color: var(--kk-input-color);
    border: none;
    background: none;
    box-shadow: none;
    cursor: inherit;
    -webkit-appearance: none;
  }

  .textarea__control::-webkit-search-decoration,
  .textarea__control::-webkit-search-cancel-button,
  .textarea__control::-webkit-search-results-button,
  .textarea__control::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  .textarea__control::placeholder {
    color: var(--kk-input-placeholder-color);
    user-select: none;
    -webkit-user-select: none;
  }

  .textarea__control:focus {
    outline: none;
  }

  /*
   * Modificadores de tamanho
   */

  .textarea--small {
    border-radius: var(--kk-input-border-radius-small);
    font-size: var(--kk-input-font-size-small);
  }

  .textarea--small .textarea__control {
    padding: 0.5em var(--kk-input-spacing-small);
  }

  .textarea--medium {
    border-radius: var(--kk-input-border-radius-medium);
    font-size: var(--kk-input-font-size-medium);
  }

  .textarea--medium .textarea__control {
    padding: 0.5em var(--kk-input-spacing-medium);
  }

  .textarea--large {
    border-radius: var(--kk-input-border-radius-large);
    font-size: var(--kk-input-font-size-large);
  }

  .textarea--large .textarea__control {
    padding: 0.5em var(--kk-input-spacing-large);
  }

  /*
   * Tipos de redimensionamento
   */

  .textarea--resize-none .textarea__control {
    resize: none;
  }

  .textarea--resize-vertical .textarea__control {
    resize: vertical;
  }

  /*
   * Quem cresce com o texto é o CSS (field-sizing: content), e não um ResizeObserver
   * medindo o scrollHeight a cada tecla. Com ele o navegador ignora o atributo rows,
   * então o mínimo volta pelo lh: --rows linhas mais o padding vertical, que é 0.5em de
   * cada lado em todos os tamanhos.
   */
  .textarea--resize-auto .textarea__control {
    field-sizing: content;
    min-height: calc(var(--rows) * 1lh + 1em);
    resize: none;
  }

  /*
   * O alto contraste do sistema (forced-colors) apaga toda box-shadow, e o anel
   * de foco deste campo é uma: quem navega por teclado perdia de vista em que
   * campo está. Ali o foco vira contorno na cor de destaque do sistema.
   */
  @media (forced-colors: active) {
    .textarea--focused {
      outline: var(--kk-focus-ring-width) solid Highlight;
      outline-offset: var(--kk-focus-ring-offset);
    }
  }
`,M4,N4,P4,F4,I4,L4,R4,z4,B4,V4,H4,U4,W4,G4,K4,q4,J4,Y4,X4,Z4,Q4,$4,e3,t3,n3,r3,i3,a3,o3,X,s3,c3,l3,u3,d3,f3,p3,m3,h3,g3,_3,v3,y3,b3,x3,S3,C3,w3,T3,E3,D3,O3,k3,A3,j3,Z=class extends (o3=A,a3=[yl(`.textarea__control`)],i3=[k()],r3=[O()],n3=[O()],t3=[O()],e3=[O({reflect:!0})],$4=[O({type:Boolean,reflect:!0})],Q4=[O()],Z4=[O({attribute:`help-text`})],X4=[O()],Y4=[O({type:Number})],J4=[O()],q4=[O({type:Boolean,reflect:!0})],K4=[O({type:Boolean,reflect:!0})],G4=[O({reflect:!0,converter:_d})],W4=[O({type:Boolean,reflect:!0})],U4=[O({type:Number})],H4=[O({type:Number})],V4=[O()],B4=[O({converter:{fromAttribute:e=>e!==`off`,toAttribute:e=>e?`on`:`off`}})],z4=[O()],R4=[O({type:Boolean})],L4=[O()],I4=[O({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],F4=[O()],P4=[xl()],N4=[wl(`disabled`,{waitUntilFirstUpdate:!0})],M4=[wl(`value`,{waitUntilFirstUpdate:!0})],o3){constructor(){super(...arguments),h(X,5,this),_(this,`validade`,new Pf(this,{interacaoEm:[`kk-blur`,`kk-input`]})),_(this,`hasSlotController`,new Yl(this,`help-text`,`label`)),v(this,s3,h(X,8,this)),h(X,11,this),v(this,c3,h(X,12,this,!1)),h(X,15,this),v(this,l3,h(X,16,this,``)),h(X,19,this),v(this,u3,h(X,20,this,``)),h(X,23,this),v(this,d3,h(X,24,this,``)),h(X,27,this),v(this,f3,h(X,28,this,`medium`)),h(X,31,this),v(this,p3,h(X,32,this,!1)),h(X,35,this),v(this,m3,h(X,36,this,``)),h(X,39,this),v(this,h3,h(X,40,this,``)),h(X,43,this),v(this,g3,h(X,44,this,``)),h(X,47,this),v(this,_3,h(X,48,this,4)),h(X,51,this),v(this,v3,h(X,52,this,`vertical`)),h(X,55,this),v(this,y3,h(X,56,this,!1)),h(X,59,this),v(this,b3,h(X,60,this,!1)),h(X,63,this),v(this,x3,h(X,64,this,``)),h(X,67,this),v(this,S3,h(X,68,this,!1)),h(X,71,this),v(this,C3,h(X,72,this)),h(X,75,this),v(this,w3,h(X,76,this)),h(X,79,this),v(this,T3,h(X,80,this)),h(X,83,this),v(this,E3,h(X,84,this,!0)),h(X,87,this),v(this,D3,h(X,88,this)),h(X,91,this),v(this,O3,h(X,92,this)),h(X,95,this),v(this,k3,h(X,96,this)),h(X,99,this),v(this,A3,h(X,100,this,!0)),h(X,103,this),v(this,j3,h(X,104,this)),h(X,107,this),_(this,`defaultValue`,h(X,108,this,``)),h(X,111,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this._internals.setFormValue(this.value),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.value),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleChange(){this.value=this.input.value,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleInput(){this.value=this.input.value,this.emit(`kk-input`)}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}handleValueChange(){this._internals.setFormValue(this.value)}updated(e){super.updated(e),e.has(`value`)&&this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}scrollPosition(e){if(e)typeof e.top==`number`&&(this.input.scrollTop=e.top),typeof e.left==`number`&&(this.input.scrollLeft=e.left);else return{top:this.input.scrollTop,left:this.input.scrollTop}}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.toggleState(`--empty`,!this.value),this.validade.aplicar(this.input.validity.valid,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(this.input.validity,Mf(this.input),this.input)}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t;return b`
      <div
        part="form-control"
        class=${D({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${n?`false`:`true`}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${D({textarea:!0,"textarea--small":this.size===`small`,"textarea--medium":this.size===`medium`,"textarea--large":this.size===`large`,"textarea--standard":!this.filled,"textarea--filled":this.filled,"textarea--disabled":this.disabled,"textarea--focused":this.hasFocus,"textarea--empty":!this.value,"textarea--resize-none":this.resize===`none`,"textarea--resize-vertical":this.resize===`vertical`,"textarea--resize-auto":this.resize===`auto`})}
          >
            <textarea
              part="textarea"
              id="input"
              class="textarea__control"
              title=${this.title}
              name=${T(this.name)}
              .value=${Xp(this.value)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${T(this.placeholder)}
              rows=${T(this.rows)}
              style=${iy({"--rows":String(this.rows)})}
              minlength=${T(this.minlength)}
              maxlength=${T(this.maxlength)}
              autocapitalize=${T(this.autocapitalize)}
              autocorrect=${this.autocorrect?`on`:`off`}
              ?autofocus=${this.autofocus}
              spellcheck=${T(this.spellcheck)}
              enterkeyhint=${T(this.enterkeyhint)}
              inputmode=${T(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            ></textarea>
          </div>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};X=p(o3),s3=new WeakMap,c3=new WeakMap,l3=new WeakMap,u3=new WeakMap,d3=new WeakMap,f3=new WeakMap,p3=new WeakMap,m3=new WeakMap,h3=new WeakMap,g3=new WeakMap,_3=new WeakMap,v3=new WeakMap,y3=new WeakMap,b3=new WeakMap,x3=new WeakMap,S3=new WeakMap,C3=new WeakMap,w3=new WeakMap,T3=new WeakMap,E3=new WeakMap,D3=new WeakMap,O3=new WeakMap,k3=new WeakMap,A3=new WeakMap,j3=new WeakMap,g(X,4,`input`,a3,Z,s3),g(X,4,`hasFocus`,i3,Z,c3),g(X,4,`title`,r3,Z,l3),g(X,4,`name`,n3,Z,u3),g(X,4,`value`,t3,Z,d3),g(X,4,`size`,e3,Z,f3),g(X,4,`filled`,$4,Z,p3),g(X,4,`label`,Q4,Z,m3),g(X,4,`helpText`,Z4,Z,h3),g(X,4,`placeholder`,X4,Z,g3),g(X,4,`rows`,Y4,Z,_3),g(X,4,`resize`,J4,Z,v3),g(X,4,`disabled`,q4,Z,y3),g(X,4,`readonly`,K4,Z,b3),g(X,4,`form`,G4,Z,x3),g(X,4,`required`,W4,Z,S3),g(X,4,`minlength`,U4,Z,C3),g(X,4,`maxlength`,H4,Z,w3),g(X,4,`autocapitalize`,V4,Z,T3),g(X,4,`autocorrect`,B4,Z,E3),g(X,4,`autocomplete`,z4,Z,D3),g(X,4,`autofocus`,R4,Z,O3),g(X,4,`enterkeyhint`,L4,Z,k3),g(X,4,`spellcheck`,I4,Z,A3),g(X,4,`inputmode`,F4,Z,j3),g(X,1,`handleDisabledChange`,N4,Z),g(X,1,`handleValueChange`,M4,Z),g(X,5,`defaultValue`,P4,Z),m(X,Z),_(Z,`styles`,[hl,Zp,j4]),_(Z,`formAssociated`,!0),Z.define(`kk-textarea`);var M3=new URL(`NotoSans-Bold-8sYD9-az.ttf`,import.meta.url).href,N3=new URL(`NotoSans-Regular-BBzrYbzD.ttf`,import.meta.url).href,P3=[[1569,1],[1570,2],[1571,2],[1572,2],[1573,2],[1574,4],[1575,2],[1576,4],[1577,2],[1578,4],[1579,4],[1580,4],[1581,4],[1582,4],[1583,2],[1584,2],[1585,2],[1586,2],[1587,4],[1588,4],[1589,4],[1590,4],[1591,4],[1592,4],[1593,4],[1594,4],[1601,4],[1602,4],[1603,4],[1604,4],[1605,4],[1606,4],[1607,4],[1608,2],[1609,2],[1610,4]],F3=(()=>{let e=new Map,t=65152;for(let[n,r]of P3)e.set(n,Array.from({length:r},(e,n)=>t+n)),t+=r;return e})(),I3=new Map([[1570,65269],[1571,65271],[1573,65273],[1575,65275]]),L3=1604,R3=1600,z3=8205;function B3(e){return e>=1552&&e<=1562||e>=1611&&e<=1631||e===1648||e>=1750&&e<=1756||e>=1759&&e<=1764||e===1767||e===1768||e>=1770&&e<=1773}function V3(e){return e===R3||e===z3||(F3.get(e)?.length??0)>=2}function H3(e){return e===R3||e===z3||(F3.get(e)?.length??0)===4}function U3(e){return/[؀-ۿݐ-ݿࢠ-ࣿ]/u.test(e)}function W3(e){let t=[...e].map(e=>e.codePointAt(0)??0),n=(e,n)=>{let r=e+n;for(;r>=0&&r<t.length&&B3(t[r]??0);)r+=n;return r},r=e=>e>=0&&e<t.length?t[e]:void 0,i=[];for(let e=0;e<t.length;e+=1){let a=t[e]??0,o=F3.get(a);if(o===void 0){i.push({codigo:a,texto:String.fromCodePoint(a)});continue}let s=r(n(e,-1)),c=n(e,1),l=r(c),u=s!==void 0&&H3(s)&&V3(a);if(a===L3&&l!==void 0&&I3.has(l)){let n=I3.get(l)??0;i.push({codigo:u?n+1:n,texto:String.fromCodePoint(a,l)});for(let n=e+1;n<c;n+=1)i.push({codigo:t[n]??0,texto:String.fromCodePoint(t[n]??0)});e=c;continue}let d=l!==void 0&&H3(a)&&V3(l),f=u&&d?3:u?1:d?2:0;i.push({codigo:o[f]??o[0]??a,texto:String.fromCodePoint(a)})}return i}function G3(e){return e>=48&&e<=57?`EN`:e>=1632&&e<=1641||e===1643||e===1644?`AN`:e>=1776&&e<=1785?`EN`:e===43||e===45||e===8722?`ES`:e===35||e===36||e===37||e===176||e>=162&&e<=165||e===8240||e>=8352&&e<=8399||e===1642?`ET`:e===44||e===46||e===47||e===58||e===160||e===1548?`CS`:e===32||e===9||e===10||e===8232?`WS`:e===8206?`L`:e===8207?`R`:e===1564?`AL`:e>=768&&e<=879||e>=1552&&e<=1562||e>=1611&&e<=1631||e===1648||e>=1750&&e<=1773&&e!==1757&&e!==1758?`NSM`:e>=1424&&e<=1535?`R`:e>=1536&&e<=1791||e>=1872&&e<=1919||e>=2208&&e<=2303||e>=64336&&e<=65023||e>=65136&&e<=65278?`AL`:e<128?e>=65&&e<=90||e>=97&&e<=122?`L`:`ON`:e>=161&&e<=191||e===215||e===247||e>=8192&&e<=11263||e>=12288&&e<=12351||e>=65040&&e<=65135||e>=65281&&e<=65295||e>=65306&&e<=65312?`ON`:`L`}var K3=new Map([[40,41],[60,62],[91,93],[123,125],[171,187],[8249,8250],[8261,8262],[8317,8318],[8804,8805]].flatMap(([e=0,t=0])=>[[e,t],[t,e]])),q3=e=>e===`L`||e===`R`||e===`AL`;function J3(e,t){if(e.length===0)return[];let n=e.map(e=>G3(e.codigo));if(t===`ltr`&&!n.some(e=>e===`R`||e===`AL`||e===`AN`))return[...e];let r=t===`rtl`?`R`:`L`,i=n.length;for(let e=0;e<i;e+=1)n[e]===`NSM`&&(n[e]=e===0?r:n[e-1]??r);let a=r;for(let e=0;e<i;e+=1){let t=n[e];t===`EN`&&a===`AL`&&(n[e]=`AN`),t!==void 0&&q3(t)&&(a=t)}for(let e=0;e<i;e+=1)n[e]===`AL`&&(n[e]=`R`);for(let e=1;e<i-1;e+=1){let t=n[e-1],r=n[e+1];n[e]===`ES`&&t===`EN`&&r===`EN`?n[e]=`EN`:n[e]===`CS`&&t===r&&(t===`EN`||t===`AN`)&&(n[e]=t)}for(let e=0;e<i;e+=1){if(n[e]!==`ET`)continue;let t=e;for(;t<i&&n[t]===`ET`;)t+=1;let r=n[e-1]===`EN`||n[t]===`EN`;for(let i=e;i<t;i+=1)n[i]=r?`EN`:`ON`;e=t-1}for(let e=0;e<i;e+=1){let t=n[e];(t===`ES`||t===`CS`||t===`ET`)&&(n[e]=`ON`)}a=r;for(let e=0;e<i;e+=1){let t=n[e];t===`EN`&&a===`L`&&(n[e]=`L`),(t===`L`||t===`R`)&&(a=t)}let o=e=>e===`L`?`L`:e===`R`||e===`EN`||e===`AN`?`R`:void 0;for(let e=0;e<i;e+=1){if(n[e]!==`ON`&&n[e]!==`WS`)continue;let t=e;for(;t<i&&(n[t]===`ON`||n[t]===`WS`);)t+=1;let a=e===0?r:o(n[e-1]),s=t===i?r:o(n[t]),c=a!==void 0&&a===s?a:r;for(let r=e;r<t;r+=1)n[r]=c;e=t-1}let s=+(t===`rtl`),c=n.map(e=>s===0?e===`R`?1:e===`EN`||e===`AN`?2:0:e===`L`||e===`EN`||e===`AN`?2:1),l=e.map((e,t)=>t),u=Math.max(...c);for(let e=u;e>=1;--e)for(let t=0;t<i;t+=1){if((c[l[t]??0]??0)<e)continue;let n=t;for(;n<i&&(c[l[n]??0]??0)>=e;)n+=1;let r=l.slice(t,n).reverse();l.splice(t,n-t,...r),t=n-1}return l.map(t=>{let n=e[t]??{codigo:32,texto:` `},r=(c[t]??0)%2==1?K3.get(n.codigo):void 0;return r===void 0?n:{codigo:r,texto:n.texto}})}function Y3(e){return e<32||e>=127&&e<160||e===173||e===1564||e>=8203&&e<=8207||e>=8234&&e<=8238||e>=8288&&e<=8303||e===65279||e>=65024&&e<=65039||e>=917760&&e<=917999}function X3(e){return e>=11904&&e<=12255||e>=12288&&e<=12543||e>=12784&&e<=12799||e>=13312&&e<=19903||e>=19968&&e<=40959||e>=63744&&e<=64255||e>=65280&&e<=65519||e>=131072&&e<=201551}var Z3=new Set([...`、。，．・：；？！ー）」』】〕〉》〙〗〟’”ゝゞヽヾぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶ々〻゠〜`,...`)]},.:;!?%`].map(e=>e.codePointAt(0)??0)),Q3=new Set([...`（「『【〔〈《〘〖〝‘“([{`].map(e=>e.codePointAt(0)??0));function $3(e){let t=[],n=``,r=!1,i=!1,a=()=>{n!==``&&t.push({texto:n,espacoAntes:r}),n=``};for(let o of e){let e=o.codePointAt(0)??0;/\s/u.test(o)?(a(),i=t.length>0):X3(e)?(a(),t.push({texto:o,espacoAntes:i}),i=!1):(n===``&&(r=i,i=!1),n+=o)}a();let o=[];for(let e of t){let t=o.at(-1),n=e.texto.codePointAt(0)??0,r=t===void 0?0:[...t.texto].at(-1)?.codePointAt(0)??0;t!==void 0&&!e.espacoAntes&&(Z3.has(n)||Q3.has(r))?t.texto+=e.texto:o.push({...e})}return o}var e6=class{constructor(e){if(this.fontes=e,e.normal.length===0||e.negrito.length===0)throw Error(`pdf: a cadeia de fontes está vazia (ver carregadorDeFontes)`)}fontes;achados=new Map([[`normal`,new Map],[`negrito`,new Map]]);get direcao(){return this.fontes.direcao??`ltr`}unidades(e){return(U3(e)?W3(e):[...e].map(e=>({codigo:e.codePointAt(0)??0,texto:e}))).map(e=>e.codigo!==32&&/^\s$/u.test(e.texto)?{codigo:32,texto:` `}:e)}achar(e,t){let n=this.achados.get(t)??new Map,r=n.get(e);if(r!==void 0)return r;let i=t===`negrito`?this.fontes.negrito:this.fontes.normal,a;for(let t of i){let n=t.fonte.glifo(e);if(n!==0){a={face:t,glifo:n};break}}let o=a??{face:i[0],glifo:0};return n.set(e,o),o}milesimos(e,t){let n=0;for(let r of this.unidades(e)){if(Y3(r.codigo))continue;let{face:e,glifo:i}=this.achar(r.codigo,t);n+=e.fonte.largura(i)}return n}largura(e,t,n=`normal`){return this.milesimos(e,n)*t/1e3}cortar(e,t,n,r=`normal`){if(this.largura(e,n,r)<=t)return e;let i=[...e],a=1,o=i.length;for(;o-a>1;){let e=a+o>>1,s=`${i.slice(0,e).join(``).trimEnd()}...`;this.largura(s,n,r)<=t?a=e:o=e}return`${i.slice(0,a).join(``).trimEnd()}...`}quebrar(e,t,n,r=`normal`){let i=[],a=``;for(let o of $3(e)){let e=a===``?o.texto:`${a}${o.espacoAntes?` `:``}${o.texto}`;this.largura(e,n,r)<=t?a=e:(a!==``&&i.push(a),a=this.largura(o.texto,n,r)<=t?o.texto:this.cortar(o.texto,t,n,r))}return a!==``&&i.push(a),i.length===0?[``]:i}trechos(e,t=`normal`){let n=[];for(let r of J3(this.unidades(e),this.direcao)){if(Y3(r.codigo))continue;let{face:e,glifo:i}=this.achar(r.codigo,t),a=e.fonte.largura(i),o=n.at(-1);o!==void 0&&o.face===e?(o.glifos.push(i),o.textos.push(r.texto),o.largura+=a):n.push({face:e,glifos:[i],textos:[r.texto],largura:a})}return n}},t6=[0,0,0],n6=[.42,.45,.5],r6=[.11,.64,.35],i6=[.79,.15,.15],a6=[.85,.87,.89],o6=.03;function Q(e){return(Math.round(e*1e3)/1e3).toString()}function s6(e,t){return`${Q(e[0])} ${Q(e[1])} ${Q(e[2])} ${t}
`}function c6(e){return e.toString(16).toUpperCase().padStart(4,`0`)}function l6(e){let t=``;for(let n=0;n<e.length;n+=1)t+=c6(e.charCodeAt(n));return t}var u6=class{usos=new Map;uso(e){let t=this.usos.get(e);return t===void 0&&(t={recurso:`F${this.usos.size+1}`,glifos:[0],novos:new Map([[0,0]]),textos:[``]},this.usos.set(e,t)),t}cid(e,t,n){let r=e.novos.get(t);return r===void 0?(r=e.glifos.length,e.glifos.push(t),e.novos.set(t,r),e.textos.push(n)):e.textos[r]===``&&n!==``&&(e.textos[r]=n),r}},d6=class{constructor(e,t,n,r){this.largura=e,this.altura=t,this.tipos=n,this.registro=r}largura;altura;tipos;registro;operadores=[];get espelhada(){return this.tipos.direcao===`rtl`}paraPdf(e){return this.altura-e}paraX(e){return this.espelhada?this.largura-e:e}texto(e,t,n,r={}){if(e===``)return;let i=r.tamanho??10,a=r.fonte??`normal`,o=r.cor??t6,s=this.tipos.trechos(e,a);if(s.length===0)return;let c=s.reduce((e,t)=>e+t.largura,0)*i/1e3,l=r.alinhamento??`inicio`;this.espelhada&&l!==`centro`&&(l=l===`inicio`?`fim`:`inicio`);let u=this.paraX(t),d=l===`fim`?u-c:l===`centro`?u-c/2:u;this.operadores.push(`BT
`,s6(o,`rg`),`${Q(d)} ${Q(this.paraPdf(n))} Td
`);let f=!1;for(let e of s){let t=this.registro.uso(e.face.fonte),n=e.glifos.map((n,r)=>this.registro.cid(t,n,e.textos[r]??``));this.operadores.push(`/${t.recurso} ${Q(i)} Tf
`);let r=a===`negrito`&&e.face.negritoSintetico===!0;r&&!f?this.operadores.push(`2 Tr ${Q(i*o6)} w
`,s6(o,`RG`)):!r&&f&&this.operadores.push(`0 Tr
`),f=r,this.operadores.push(`<${n.map(c6).join(``)}> Tj
`)}f&&this.operadores.push(`0 Tr
`),this.operadores.push(`ET
`)}linha(e,t,n,r,i=.5,a=a6){this.operadores.push(s6(a,`RG`),`${Q(i)} w
`,`${Q(this.paraX(e))} ${Q(this.paraPdf(t))} m ${Q(this.paraX(n))} ${Q(this.paraPdf(r))} l S
`)}caminho(e,t={}){let[n,...r]=e;if(n===void 0)return;let i=([e,t])=>`${Q(this.paraX(e))} ${Q(this.paraPdf(t))}`,a=`${i(n)} m ${r.map(e=>`${i(e)} l`).join(` `)}`,o=[`q
`];if(t.preenchimento!==void 0&&o.push(s6(t.preenchimento,`rg`),`${a} h f
`),t.semTraco!==!0&&r.length>0){let[e,n]=t.tracejado??[0,0];o.push(s6(t.cor??t6,`RG`),`${Q(t.espessura??1)} w 1 J 1 j
`,e>0?`[${Q(e)} ${Q(n)}] 0 d
`:``,`${a} S
`)}o.push(`Q
`),this.operadores.push(...o)}circulo(e,t,n,r){let i=n*.5523,a=this.paraX(e),o=this.paraPdf(t),s=(e,t)=>`${Q(e)} ${Q(t)}`;this.operadores.push(s6(r,`rg`),`${s(a+n,o)} m ${s(a+n,o+i)} ${s(a+i,o+n)} ${s(a,o+n)} c ${s(a-i,o+n)} ${s(a-n,o+i)} ${s(a-n,o)} c ${s(a-n,o-i)} ${s(a-i,o-n)} ${s(a,o-n)} c ${s(a+i,o-n)} ${s(a+n,o-i)} ${s(a+n,o)} c f
`)}retangulo(e,t,n,r,i){let a=this.espelhada?this.largura-e-n:e;this.operadores.push(s6(i,`rg`),`${Q(a)} ${Q(this.paraPdf(t+r))} ${Q(n)} ${Q(r)} re f
`)}imagem(e,t,n,r,i){let a=this.espelhada?this.largura-t-r:t;this.operadores.push(`q ${Q(r)} 0 0 ${Q(i)} ${Q(a)} ${Q(this.paraPdf(n+i))} cm /${e.recurso} Do Q
`)}conteudo(){return this.operadores.join(``)}};function f6(e){if(e[0]!==255||e[1]!==216)throw Error(`a imagem do PDF não é um JPEG`);let t=2;for(;t+9<e.length;){if(e[t]!==255){t+=1;continue}let n=e[t+1]??0,r=(e[t+2]??0)<<8|(e[t+3]??0);if(n>=192&&n<=207&&n!==196&&n!==200&&n!==204)return{altura:(e[t+5]??0)<<8|(e[t+6]??0),largura:(e[t+7]??0)<<8|(e[t+8]??0),componentes:e[t+9]??3};t+=2+r}throw Error(`o JPEG do PDF não diz o tamanho`)}var p6=class{constructor(e,t=595,n=842){this.largura=t,this.altura=n,this.tipos=e instanceof e6?e:new e6(e)}largura;altura;tipos;folhas=[];registro=new u6;imagens=[];imagemJpeg(e){let t={...f6(e),bytes:e,recurso:`Im${this.imagens.length}`};return this.imagens.push(t),t}novaPagina(){let e=new d6(this.largura,this.altura,this.tipos,this.registro);return this.folhas.push(e),e}get paginas(){return this.folhas}bytes(){this.folhas.length===0&&this.novaPagina();let e=[],t=0,n=n=>{e.push(n),t+=n.length},r=e=>{let t=new Uint8Array(e.length);for(let n=0;n<e.length;n+=1)t[n]=e.charCodeAt(n)&255;n(t)},i=new Map,a=(e,a,o)=>{i.set(e,t),r(`${e} 0 obj
${a}
`),o!==void 0&&(r(`stream
`),n(o),r(`
endstream
`)),r(`endobj
`)},o=e=>{let t=new Uint8Array(e.length);for(let n=0;n<e.length;n+=1)t[n]=e.charCodeAt(n);return t};r(`%PDF-1.7
%âãÏÓ
`);let s=[...this.registro.usos.entries()],c=3+s.length*5,l=this.folhas.map((e,t)=>c+t*2);a(1,`<< /Type /Catalog /Pages 2 0 R >>`),a(2,`<< /Type /Pages /Kids [${l.map(e=>`${e} 0 R`).join(` `)}] /Count ${this.folhas.length} >>`);let u=[];s.forEach(([e,t],n)=>{let r=3+n*5,i=`KOBI${String.fromCharCode(65+Math.floor(n/26),65+n%26)}+${e.nome}`,s=1e3/e.unidadesPorEm,c=e.recortar(t.glifos),l=t.glifos.map(t=>e.largura(t)).join(` `);a(r,`<< /Type /Font /Subtype /Type0 /BaseFont /${i} /Encoding /Identity-H /DescendantFonts [${r+1} 0 R] /ToUnicode ${r+4} 0 R >>`),a(r+1,`<< /Type /Font /Subtype /CIDFontType2 /BaseFont /${i} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor ${r+2} 0 R /W [0 [${l}]] /CIDToGIDMap /Identity >>`),a(r+2,`<< /Type /FontDescriptor /FontName /${i} /Flags 4 /FontBBox [${e.caixa.map(e=>Math.round(e*s)).join(` `)}] /ItalicAngle ${Q(e.anguloItalico)} /Ascent ${Math.round(e.ascendente*s)} /Descent ${Math.round(e.descendente*s)} /CapHeight ${Math.round(e.alturaDaMaiuscula*s)} /StemV 80 /FontFile2 ${r+3} 0 R >>`),a(r+3,`<< /Length ${c.length} /Length1 ${c.length} >>`,c);let d=o(m6(t.textos));a(r+4,`<< /Length ${d.length} >>`,d),u.push(`/${t.recurso} ${r} 0 R`)});let d=c+this.folhas.length*2,f=this.imagens.length===0?``:` /XObject << ${this.imagens.map((e,t)=>`/${e.recurso} ${d+t} 0 R`).join(` `)} >>`;this.folhas.forEach((e,t)=>{let n=c+t*2,r=n+1,i=o(e.conteudo());a(n,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${Q(this.largura)} ${Q(this.altura)}] /Resources << /Font << ${u.join(` `)} >>${f} >> /Contents ${r} 0 R >>`),a(r,`<< /Length ${i.length} >>`,i)}),this.imagens.forEach((e,t)=>{let n=e.componentes===1?`/DeviceGray`:e.componentes===4?`/DeviceCMYK`:`/DeviceRGB`;a(d+t,`<< /Type /XObject /Subtype /Image /Width ${e.largura} /Height ${e.altura} /ColorSpace ${n} /BitsPerComponent 8 /Filter /DCTDecode /Length ${e.bytes.length} >>`,e.bytes)});let p=d+this.imagens.length,ee=t;r(`xref
0 ${p}
`),r(`0000000000 65535 f 
`);for(let e=1;e<p;e+=1)r(`${String(i.get(e)??0).padStart(10,`0`)} 00000 n 
`);r(`trailer
<< /Size ${p} /Root 1 0 R >>
startxref
${ee}
%%EOF
`);let te=new Uint8Array(t),ne=0;for(let t of e)te.set(t,ne),ne+=t.length;return te}};function m6(e){let t=e.map((e,t)=>({cid:t,texto:e})).filter(e=>e.cid>0&&e.texto!==``),n=[];for(let e=0;e<t.length;e+=100){let r=t.slice(e,e+100);n.push(`${r.length} beginbfchar
`+r.map(e=>`<${c6(e.cid)}> <${l6(e.texto)}>`).join(`
`)+`
endbfchar
`)}return`/CIDInit /ProcSet findresource begin
12 dict begin
begincmap
/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def
/CMapName /Adobe-Identity-UCS def
/CMapType 2 def
1 begincodespacerange
<0000> <FFFF>
endcodespacerange
`+n.join(``)+`endcmap
CMapName currentdict /CMap defineresource pop
end
end
`}var h6=24,g6=595-h6;h6+18,842-h6-18,(g6-h6-16)/2;function _6(e){return e.replace(/\D/g,``)}function v6(e){return e.toUpperCase().replace(/[^0-9A-Z]/g,``)}function y6(e){let t=_6(e);return/^\d{11}$/.test(t)?`${t.slice(0,3)}.${t.slice(3,6)}.${t.slice(6,9)}-${t.slice(9)}`:e}function b6(e){let t=v6(e);return/^[0-9A-Z]{12}\d{2}$/.test(t)?`${t.slice(0,2)}.${t.slice(2,5)}.${t.slice(5,8)}/${t.slice(8,12)}-${t.slice(12)}`:e}function x6(e){let t=v6(e);return t.length===11?y6(e):t.length===14?b6(e):e}var $=42,S6=595-$,C6=772,w6=S6-250,T6=S6-110,E6=S6,D6=w6-$-44,O6=15;function k6(e,t,n){e.retangulo($,t,S6-$,18,[.95,.96,.97]);let r=t+12.5;return e.texto(n.descricao,$+6,r,{tamanho:8.5,fonte:`negrito`,cor:n6}),e.texto(n.qtd,w6,r,{tamanho:8.5,fonte:`negrito`,cor:n6,alinhamento:`fim`}),e.texto(n.preco,T6,r,{tamanho:8.5,fonte:`negrito`,cor:n6,alinhamento:`fim`}),e.texto(n.subtotal,E6-6,r,{tamanho:8.5,fonte:`negrito`,cor:n6,alinhamento:`fim`}),t+18+4}function A6(e,t){let n=t.emitente;e.texto(n.nome,$,$+14,{tamanho:16,fonte:`negrito`});let r=$+30,i=[x6(n.documento??``),n.telefone,n.email,n.endereco].map(e=>(e??``).trim()).filter(e=>e!==``);for(let t of i)e.texto(e.tipos.cortar(t,300,9),$,r,{tamanho:9,cor:n6}),r+=12;e.texto(t.titulo,S6,$+12,{tamanho:15,fonte:`negrito`,alinhamento:`fim`});let a=typeof t.numero==`number`?String(t.numero).padStart(4,`0`):t.numero;e.texto(`N\xBA ${a}`,S6,$+28,{tamanho:11,cor:n6,alinhamento:`fim`});let o=Math.max(r,$+44)+8;return e.linha($,o,S6,o,1),o+20}function j6(e,t,n){let r=$+(S6-$)/2,i=t;return n.forEach(([t,n],a)=>{let o=a%2==0?$:r;e.texto(t.toUpperCase(),o,i,{tamanho:7.5,cor:n6}),e.texto(e.tipos.cortar(n,r-$-12,10.5),o,i+13,{tamanho:10.5}),a%2==1&&(i+=30)}),(n.length%2==1?i+30:i)+6}function M6(e,t,n){let r=t+14;for(let t of n.totais){let i=t.forte===!0,a=i?12:10;i&&e.linha(w6,r-12,S6,r-12,.5),e.texto(t.rotulo,T6,r,{tamanho:a,fonte:i?`negrito`:`normal`,cor:i?t6:n6,alinhamento:`fim`}),e.texto(n.reaisDeCentavos(t.valor),S6,r,{tamanho:a,fonte:i?`negrito`:`normal`,...t.cor===void 0?{}:{cor:t.cor},alinhamento:`fim`}),r+=i?20:16}return r}function N6(e,t,n,r){let i=842-$;e.linha($,i-16,S6,i-16,.5,a6),e.texto(e.tipos.cortar(t,S6-$-60,8),$,i,{tamanho:8,cor:n6}),r>1&&e.texto(`${n+1}/${r}`,S6,i,{tamanho:8,cor:n6,alinhamento:`fim`})}function P6(e,t){let n=new p6(t),r=n.novaPagina(),i=A6(r,e);i=j6(r,i,e.cabecalho);for(let t of e.corpo??[]){for(let e of n.tipos.quebrar(t,S6-$,10))i+13>C6&&(r=n.novaPagina(),i=$),r.texto(e,$,i+10,{tamanho:10}),i+=13;i+=7}let a=(e.corpo??[]).length>0;(e.itens.length>0||!a)&&(a&&(i+=8),i=F6(n,r,i,e),r=n.paginas.at(-1)??r);let o=(e.observacao??``).trim();if(o!==``){i+=12;for(let e of n.tipos.quebrar(o,S6-$,9))i>C6&&(r=n.novaPagina(),i=$),r.texto(e,$,i,{tamanho:9,cor:n6}),i+=12}return n.paginas.forEach((t,r)=>{N6(t,e.rodape,r,n.paginas.length)}),n.bytes()}function F6(e,t,n,r){let i=t,a=n;a+60>C6&&(i=e.novaPagina(),a=$),a=k6(i,a,r.colunas);for(let t of r.itens){let n=e.tipos.quebrar(t.descricao,D6,9.5),o=Math.max(O6,n.length*12+4);a+o>C6&&(i=e.novaPagina(),a=k6(i,$,r.colunas));let s=a+10;n.forEach((e,t)=>{i.texto(e,$+6,s+t*12,{tamanho:9.5})}),i.texto(String(t.qtd),w6,s,{tamanho:9.5,alinhamento:`fim`}),i.texto(r.reaisDeCentavos(t.preco),T6,s,{tamanho:9.5,alinhamento:`fim`}),i.texto(r.reaisDeCentavos(Math.round(t.qtd*t.preco)),E6-6,s,{tamanho:9.5,alinhamento:`fim`}),a+=o,i.linha($,a,S6,a,.4)}let o=r.totais.length*18+40;return a+o>C6&&(i=e.novaPagina(),a=$),M6(i,a,r)}var I6=[`cvt `,`fpgm`,`glyf`,`head`,`hhea`,`hmtx`,`loca`,`maxp`,`prep`],L6=class e{constructor(e){this.bytes=e,this.dados=new DataView(e.buffer,e.byteOffset,e.byteLength);let t=this.dados.getUint32(0);if(t!==65536&&t!==0x74727565)throw Error(`fonte: só TrueType com contorno glyf (a assinatura não é de TrueType)`);let n=new Map,r=this.dados.getUint16(4);for(let t=0;t<r;t+=1){let r=12+t*16,i=String.fromCharCode(...e.subarray(r,r+4));n.set(i,{deslocamento:this.dados.getUint32(r+8),tamanho:this.dados.getUint32(r+12)})}this.tabelas=n;for(let e of[`head`,`hhea`,`maxp`,`hmtx`,`loca`,`glyf`])if(!n.has(e))throw Error(`fonte: falta a tabela ${e}`);let i=this.tabela(`head`).deslocamento;this.unidadesPorEm=this.dados.getUint16(i+18),this.caixa=[this.dados.getInt16(i+36),this.dados.getInt16(i+38),this.dados.getInt16(i+40),this.dados.getInt16(i+42)],this.locaLonga=this.dados.getInt16(i+50)===1;let a=this.tabela(`hhea`).deslocamento,o=this.dados.getInt16(a+4),s=this.dados.getInt16(a+6),c=Math.round(o*.7),l=n.get(`OS/2`);l!==void 0&&(o=this.dados.getInt16(l.deslocamento+68),s=this.dados.getInt16(l.deslocamento+70),this.dados.getUint16(l.deslocamento)>=2&&l.tamanho>=90&&(c=this.dados.getInt16(l.deslocamento+88))),this.ascendente=o,this.descendente=s,this.alturaDaMaiuscula=c;let u=n.get(`post`);this.anguloItalico=u===void 0?0:this.dados.getInt32(u.deslocamento+4)/65536,this.quantosGlifos=this.dados.getUint16(this.tabela(`maxp`).deslocamento+4);let d=this.dados.getUint16(a+34),f=this.tabela(`hmtx`).deslocamento;this.avancos=new Uint16Array(this.quantosGlifos),this.laterais=new Int16Array(this.quantosGlifos);let p=0;for(let e=0;e<this.quantosGlifos;e+=1)e<d?(p=this.dados.getUint16(f+e*4),this.avancos[e]=p,this.laterais[e]=this.dados.getInt16(f+e*4+2)):(this.avancos[e]=p,this.laterais[e]=this.dados.getInt16(f+d*4+(e-d)*2));this.nome=this.lerNome()??`KobiFonte`}bytes;nome;unidadesPorEm;ascendente;descendente;alturaDaMaiuscula;caixa;anguloItalico;quantosGlifos;dados;tabelas;avancos;laterais;locaLonga;grupos;static ler(t){return new e(t)}tabela(e){let t=this.tabelas.get(e);if(t===void 0)throw Error(`fonte: falta a tabela ${e}`);return t}lerNome(){let e=this.tabelas.get(`name`);if(e===void 0)return;let t=e.deslocamento,n=this.dados.getUint16(t+2),r=t+this.dados.getUint16(t+4),i;for(let e=0;e<n;e+=1){let n=t+6+e*12,a=this.dados.getUint16(n);if(this.dados.getUint16(n+6)!==6)continue;let o=this.dados.getUint16(n+8),s=r+this.dados.getUint16(n+10);if(a===3||a===0){let e=``;for(let t=0;t+1<o;t+=2)e+=String.fromCharCode(this.dados.getUint16(s+t));return e}a===1&&(i=String.fromCharCode(...this.bytes.subarray(s,s+o)))}return i}lerCmap(){let e=this.tabela(`cmap`).deslocamento,t=this.dados.getUint16(e+2),n,r;for(let i=0;i<t;i+=1){let t=e+4+i*8,a=this.dados.getUint16(t),o=this.dados.getUint16(t+2),s=e+this.dados.getUint32(t+4),c=this.dados.getUint16(s);(a===0||a===3&&(o===1||o===10))&&(c===12&&n===void 0&&(n=s),c===4&&r===void 0&&(r=s))}if(n!==void 0){let e=this.dados.getUint32(n+12),t=[];for(let r=0;r<e;r+=1){let e=n+16+r*12;t.push({inicio:this.dados.getUint32(e),fim:this.dados.getUint32(e+4),glifo:this.dados.getUint32(e+8)})}return t}if(r===void 0)throw Error(`fonte: sem cmap Unicode (formato 4 ou 12)`);let i=this.dados.getUint16(r+6)/2,a=r+14,o=a+i*2+2,s=o+i*2,c=s+i*2,l=[];for(let e=0;e<i;e+=1){let t=this.dados.getUint16(a+e*2),n=this.dados.getUint16(o+e*2),r=this.dados.getInt16(s+e*2),i=c+e*2,u=this.dados.getUint16(i);if(n!==65535){if(u===0){l.push({inicio:n,fim:t,glifo:n+r&65535});continue}for(let e=n;e<=t;e+=1){let t=i+u+(e-n)*2,a=this.dados.getUint16(t);a!==0&&l.push({inicio:e,fim:e,glifo:a+r&65535})}}}return l.sort((e,t)=>e.inicio-t.inicio)}glifo(e){this.grupos??=this.lerCmap();let t=this.grupos,n=0,r=t.length-1;for(;n<=r;){let i=n+r>>1,a=t[i];if(a===void 0)break;if(e<a.inicio)r=i-1;else if(e>a.fim)n=i+1;else return a.glifo+(e-a.inicio)}return 0}largura(e){return Math.round((this.avancos[e]??0)*1e3/this.unidadesPorEm)}glifoCru(e){let t=this.tabela(`loca`).deslocamento,n=this.tabela(`glyf`).deslocamento,r=this.locaLonga?this.dados.getUint32(t+e*4):this.dados.getUint16(t+e*2)*2,i=this.locaLonga?this.dados.getUint32(t+(e+1)*4):this.dados.getUint16(t+(e+1)*2)*2;return this.bytes.subarray(n+r,n+i)}componentes(e){if(e.length<10)return[];let t=new DataView(e.buffer,e.byteOffset,e.byteLength);if(t.getInt16(0)>=0)return[];let n=[],r=10,i=32;for(;i&32&&r+4<=e.length;)i=t.getUint16(r),n.push({posicao:r+2,glifo:t.getUint16(r+2)}),r+=4+(i&1?4:2),i&8?r+=2:i&64?r+=4:i&128&&(r+=8);return n}recortar(e){if(e[0]!==0)throw Error(`fonte: o recorte começa pelo glifo 0 (.notdef)`);let t=[...e],n=new Map(t.map((e,t)=>[e,t]));for(let e=0;e<t.length;e+=1)for(let r of this.componentes(this.glifoCru(t[e]??0)))n.has(r.glifo)||(n.set(r.glifo,t.length),t.push(r.glifo));let r=[],i=new DataView(new ArrayBuffer((t.length+1)*4)),a=0;for(let[e,o]of t.entries()){i.setUint32(e*4,a);let t=this.glifoCru(o),s=new Uint8Array(t.length+(4-t.length%4)%4);s.set(t);let c=new DataView(s.buffer);for(let e of this.componentes(t))c.setUint16(e.posicao,n.get(e.glifo)??0);r.push(s),a+=s.length}i.setUint32(t.length*4,a);let o=new Uint8Array(a),s=0;for(let e of r)o.set(e,s),s+=e.length;let c=new DataView(new ArrayBuffer(t.length*4));for(let[e,n]of t.entries())c.setUint16(e*4,this.avancos[n]??0),c.setInt16(e*4+2,this.laterais[n]??0);let l=e=>{let t=this.tabela(e);return this.bytes.slice(t.deslocamento,t.deslocamento+t.tamanho)},u=l(`head`);new DataView(u.buffer).setUint32(8,0),new DataView(u.buffer).setInt16(50,1);let d=l(`hhea`);new DataView(d.buffer).setUint16(34,t.length);let f=l(`maxp`);new DataView(f.buffer).setUint16(4,t.length);let p=new Map([[`glyf`,o],[`head`,u],[`hhea`,d],[`hmtx`,new Uint8Array(c.buffer)],[`loca`,new Uint8Array(i.buffer)],[`maxp`,f]]);for(let e of[`cvt `,`fpgm`,`prep`])this.tabelas.has(e)&&p.set(e,l(e));return z6(p)}};function R6(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=0;for(let r=0;r+3<e.length;r+=4)n=n+t.getUint32(r)>>>0;let r=e.length%4;if(r!==0){let t=0;for(let n=0;n<4;n+=1)t=t<<8|(n<r?e[e.length-r+n]??0:0);n=n+(t>>>0)>>>0}return n}function z6(e){let t=[...e.keys()].filter(e=>I6.includes(e)).sort(),n=t.length,r=1,i=0;for(;r*2<=n;)r*=2,i+=1;let a=12+n*16,o=a;for(let n of t)o+=Math.ceil((e.get(n)?.length??0)/4)*4;let s=new Uint8Array(o),c=new DataView(s.buffer);c.setUint32(0,65536),c.setUint16(4,n),c.setUint16(6,r*16),c.setUint16(8,i),c.setUint16(10,n*16-r*16);let l=a,u=0;for(let[n,r]of t.entries()){let t=e.get(r)??new Uint8Array,i=12+n*16;for(let e=0;e<4;e+=1)c.setUint8(i+e,r.charCodeAt(e));c.setUint32(i+4,R6(t)),c.setUint32(i+8,l),c.setUint32(i+12,t.length),s.set(t,l),r===`head`&&(u=l),l+=Math.ceil(t.length/4)*4}return c.setUint32(u+8,0xb1b0afba-R6(s)>>>0),s}var B6=/[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/u,V6=/[぀-ヿㇰ-ㇿｦ-ﾟ]/u,H6=/[ᄀ-ᇿ㄰-㆏가-힯]/u,U6=/[⺀-⿟　-〿㐀-䶿一-鿿豈-﫿＀-･\u{20000}-\u{3134f}]/u;function W6(e){let t=e.toLowerCase().split(`-`)[0];if(t===`ar`)return`arabe`;if(t===`ja`)return`japonesa`;if(t===`zh`)return`chinesa`;if(t===`ko`)return`coreana`}function G6(e,t=`pt-BR`){let n=new Set([`latina`]),r=W6(t);return r!==void 0&&n.add(r),B6.test(e)&&n.add(`arabe`),V6.test(e)&&n.add(`japonesa`),H6.test(e)&&n.add(`coreana`),U6.test(e)&&r!==`japonesa`&&r!==`chinesa`&&r!==`coreana`&&!n.has(`japonesa`)&&n.add(`chinesa`),[...n]}function K6(e,t=`pt-BR`,n=`ltr`){let r=W6(t),i=e=>e===`latina`?0:e===r?1:e===`arabe`?2:3,a=[...e].sort((e,t)=>i(e.escrita)-i(t.escrita));return{normal:a.map(e=>({fonte:e.normal})),negrito:a.map(e=>e.negrito===void 0?{fonte:e.normal,negritoSintetico:!0}:{fonte:e.negrito}),direcao:n}}function q6(e,t=J6){let n=new Map,r=new Map,i=e=>{let i=r.get(e);if(i!==void 0)return Promise.resolve(i);let a=n.get(e);return a===void 0&&(a=t(e).then(t=>{let n=L6.ler(t);return r.set(e,n),n}),a.then(()=>n.delete(e),()=>n.delete(e)),n.set(e,a)),a},a=(t,n)=>G6(t,n).filter(t=>e[t]!==void 0),o=(t,n=`pt-BR`,i=`ltr`)=>{let o=[];for(let i of a(t,n)){let t=e[i],n=r.get(t.normal),a=t.negrito===void 0?void 0:r.get(t.negrito);if(n===void 0||t.negrito!==void 0&&a===void 0)return;o.push(a===void 0?{escrita:i,normal:n}:{escrita:i,normal:n,negrito:a})}return K6(o,n,i)},s=async(t,n=`pt-BR`,r=`ltr`)=>K6(await Promise.all(a(t,n).map(async t=>{let n=e[t],[r,a]=await Promise.all([i(n.normal),n.negrito===void 0?void 0:i(n.negrito)]);return a===void 0?{escrita:t,normal:r}:{escrita:t,normal:r,negrito:a}})),n,r);return{prontas:o,carregar:s,aquecer:(e=`pt-BR`)=>{s(``,e).catch(()=>{})}}}async function J6(e){let t=await fetch(e);if(!t.ok)throw Error(`pdf: a fonte ${e} n\xE3o veio (${t.status})`);return new Uint8Array(await t.arrayBuffer())}var Y6=q6({latina:{normal:N3,negrito:M3}});function X6(e){let t=sa();return Y6.prontas(e,t,pr(t))}async function Z6(e){let t=sa();try{return await Y6.carregar(e,t,pr(t))}catch(e){console.error(`PDF: a fonte não desceu.`,e),hs(w.erro.fonteDoPdf,`danger`);return}}function Q6(){Y6.aquecer(sa())}i(`./ui`);var $6=document.querySelector(`#app`),eb=Pt({telas:{mapa:async()=>(await Ji(async()=>{let{telaMapa:e}=await import(`./tela-Cg5sUvuZ.js`);return{telaMapa:e}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url)).telaMapa,temporada:async()=>(await Ji(async()=>{let{telaTemporada:e}=await import(`./tela-MseDxnjP.js`);return{telaTemporada:e}},__vite__mapDeps([8,2,3,4,5,9,10,7,6,1]),import.meta.url)).telaTemporada,locacao:async()=>(await Ji(async()=>{let{telaLocacao:e}=await import(`./tela-CDrt5hH8.js`);return{telaLocacao:e}},__vite__mapDeps([11,1,2,3,9,7,10]),import.meta.url)).telaLocacao,vendas:async()=>(await Ji(async()=>{let{telaVendas:e}=await import(`./tela-CPZXAbFg.js`);return{telaVendas:e}},__vite__mapDeps([12,1,2,3,9,10,7]),import.meta.url)).telaVendas,financeiro:async()=>(await Ji(async()=>{let{telaFinanceiro:e}=await import(`./tela-BcJf2gjM.js`);return{telaFinanceiro:e}},__vite__mapDeps([13,1,2,3,4,5,7,9,10]),import.meta.url)).telaFinanceiro,imoveis:async()=>(await Ji(async()=>{let{telaImoveis:e}=await import(`./tela-MQylMCxr.js`);return{telaImoveis:e}},__vite__mapDeps([14,1,2,3,7,9]),import.meta.url)).telaImoveis,clientes:async()=>(await Ji(async()=>{let{telaClientes:e}=await import(`./tela-BLxNsms7.js`);return{telaClientes:e}},__vite__mapDeps([15,1,2,3,9,10,7,16]),import.meta.url)).telaClientes,visitas:async()=>(await Ji(async()=>{let{telaVisitas:e}=await import(`./tela-rU1qEd27.js`);return{telaVisitas:e}},__vite__mapDeps([17,2,3,4,5,9,10,7,16]),import.meta.url)).telaVisitas,painel:async()=>(await Ji(async()=>{let{telaPainel:e}=await import(`./tela-90R6TyqZ.js`);return{telaPainel:e}},__vite__mapDeps([18,2,3]),import.meta.url)).telaPainel,pessoas:async()=>(await Ji(async()=>{let{telaPessoas:e}=await import(`./tela-C9Gihd0m.js`);return{telaPessoas:e}},__vite__mapDeps([19,2,3,7,9]),import.meta.url)).telaPessoas,ajustes:async()=>(await Ji(async()=>{let{telaAjustes:e}=await import(`./tela-Dib8NVRM.js`);return{telaAjustes:e}},__vite__mapDeps([20,1,2,3,7]),import.meta.url)).telaAjustes,tutorial:async()=>(await Ji(async()=>{let{telaTutorial:e}=await import(`./tela-je7JgShc.js`);return{telaTutorial:e}},__vite__mapDeps([21,2]),import.meta.url)).telaTutorial,sobre:async()=>(await Ji(async()=>{let{telaSobre:e}=await import(`./tela-CMk_BlXs.js`);return{telaSobre:e}},__vite__mapDeps([22,9,23,5,2]),import.meta.url)).telaSobre},modulo:fa,pronto:ma});function tb(e){return e.modulo===`home`?{cabecalho:{titulo:w.home.saudacao},conteudo:es()}:eb.doModulo(e)}var nb={modulo:`home`,args:[],query:new URLSearchParams};function rb(){if($6===null)return;let e=nb,{cabecalho:n,conteudo:r}=tb(e);document.title=e.modulo===`home`?t.displayName:`${n.titulo} — ${t.displayName}`,document.documentElement.dataset.modulo=e.modulo,ar(qo(n,r,rb),$6)}function ib(){$6!==null&&ar(Un`
      <div class="carregando">
        <kk-spinner></kk-spinner>
        <p>${w.app.carregando}</p>
      </div>
    `,$6)}function ab(e){$6!==null&&ar(Un`
      <div class="aviso">
        <kk-icon class="aviso__icone" name="alert-triangle"></kk-icon>
        <h2>${w.erro.banco}</h2>
        <pre class="detalhe">${e}</pre>
        <kk-button variant="danger" outline @click=${()=>void ns()}>
          <kk-icon slot="prefix" name="trash"></kk-icon>
          ${w.armazenamento.apagarTudo}
        </kk-button>
      </div>
    `,$6)}function ob(e){switch(e){case`instancia-dupla`:return w.armazenamento.memoriaInstanciaDupla;case`navegador-antigo`:return w.armazenamento.memoriaNavegadorAntigo;case`indisponivel`:return w.armazenamento.memoriaIndisponivel;default:return w.armazenamento.memoriaOrigemInsegura}}var sb;async function cb(){if(ca(),$6===null)return;let e;try{let t=!await La.temSenha();t&&Zo(),e=t?await gs($6):await _s($6)}catch(e){ab(String(e));return}Ut(),ib(),Tt(rb);try{sb=await po(e),await Io(),sb.persistente||hs(ob(sb.motivo),`warning`),navigator.storage?.persist?.().catch(()=>!1)}catch(e){ab(String(e));return}$6?.removeAttribute(`aria-busy`),addEventListener(`unhandledrejection`,e=>{e.preventDefault(),console.error(`Kobi Corretor: uma ação falhou.`,e.reason),hs(w.app.acaoFalhou,`danger`)}),lo(()=>hs(w.licenca.recusada,`warning`)),Zt(rb),Ft(e=>{nb=e,rb()},e=>{e.modulo===`home`&&Xo()}),wa(),nb.modulo===`home`&&Xo(),Q6()}window.__corretor={estado:()=>sb,repositorio:ho,apagarDados:vo,navegacao:{MODULOS:la,HOME:ua},backup:()=>Ji(()=>import(`./backup-CI92mChF.js`).then(e=>e.t),__vite__mapDeps([23,5]),import.meta.url)},location.hash===``&&le(`home`),cb().catch(e=>{console.error(`Kobi Corretor: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)});export{Ar as $,w as A,mi as B,zo as C,go as D,_o as E,Bi as F,Mr as G,hi as H,li as I,kr as J,Fr as K,di as L,na as M,Ji as N,pa as O,Ii as P,Er as Q,ui as R,Ro as S,ho as T,si as U,ci as V,fi as W,Tr as X,jr as Y,wr as Z,rs as _,r6 as a,Rt as at,Wo as b,Ss as c,jt as ct,bs as d,Et as dt,Gn as et,vs as f,b as ft,us as g,ps as h,le as ht,i6 as i,Yt as it,ra as j,fa as k,bc as l,Mt as lt,hs as m,fe as mt,X6 as n,Xt as nt,iy as o,Lt as ot,ys as p,x as pt,Sr as q,P6 as r,Jt as rt,xc as s,It as st,Z6 as t,Un as tt,xs as u,Nt as ut,ds as v,Lo as w,Uo as x,ns as y,pi as z};