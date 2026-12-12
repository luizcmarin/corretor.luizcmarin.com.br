const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./tela-C6ulaPK4.js","./dados-r9WBATI0.js","./chunk.UPMWBJLC-CN-IzUJW.js","./formulario-C8JkE4Mf.js","./cadastro-D-BDvkgp.js","./campos-j7V2WXhg.js","./negocio-DTqYkRhx.js","./dialogo-QygtR8ZD.js","./tela-CWGZFuyB.js","./dialogo-BQkhnses.js","./tela-C38Eg8NX.js","./tela-JIx0ClE0.js","./tela-CvL6BhJ6.js","./tela-DrfR3e5O.js","./tela-BGhXjyQA.js","./formulario-CfKflruZ.js","./tela-CXt7-cT6.js","./tela-CIKDnLZF.js","./tela-BBuNyUFv.js","./tela-DhuKyJHI.js","./tela-C4S_kMaf.js","./tela-CRTCepfc.js","./backup-BxMWiBni.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){return e}var t=e({name:`corretor`,displayName:`Kobi Corretor`,apiEndpoint:``,themeColor:`#1971c2`,targets:[`pwa`],features:{mapa:!0,temporada:!0,locacao:!0,vendas:!0,imoveis:!0,clientes:!0,visitas:!0,pessoas:!0,financeiro:!0,painel:!0,ajustes:!0,tutorial:!0,sobre:!0}}),n=globalThis,r=n.ShadowRoot&&(n.ShadyCSS===void 0||n.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap,o=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(r&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=a.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&a.set(t,e))}return e}toString(){return this.cssText}},s=e=>new o(typeof e==`string`?e:e+``,void 0,i),c=(e,...t)=>new o(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,i),l=(e,t)=>{if(r)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let r of t){let t=document.createElement(`style`),i=n.litNonce;i!==void 0&&t.setAttribute(`nonce`,i),t.textContent=r.cssText,e.appendChild(t)}},u=r?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return s(t)})(e):e,{is:d,defineProperty:f,getOwnPropertyDescriptor:p,getOwnPropertyNames:ee,getOwnPropertySymbols:te,getPrototypeOf:ne}=Object,re=globalThis,ie=re.trustedTypes,ae=ie?ie.emptyScript:``,oe=re.reactiveElementPolyfillSupport,se=(e,t)=>e,ce={toAttribute(e,t){switch(t){case Boolean:e=e?ae:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},le=(e,t)=>!d(e,t),ue={attribute:!0,type:String,converter:ce,reflect:!1,useDefault:!1,hasChanged:le};Symbol.metadata??=Symbol(`metadata`),re.litPropertyMetadata??=new WeakMap;var de=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ue){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&f(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=p(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ue}static _$Ei(){if(this.hasOwnProperty(se(`elementProperties`)))return;let e=ne(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(se(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(se(`properties`))){let e=this.properties,t=[...ee(e),...te(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(u(e))}else e!==void 0&&t.push(u(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return l(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?ce:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?ce:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??le)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};de.elementStyles=[],de.shadowRootOptions={mode:`open`},de[se(`elementProperties`)]=new Map,de[se(`finalized`)]=new Map,oe?.({ReactiveElement:de}),(re.reactiveElementVersions??=[]).push(`2.1.2`);var fe=globalThis,pe=e=>e,me=fe.trustedTypes,he=me?me.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ge=`$lit$`,_e=`lit$${Math.random().toFixed(9).slice(2)}$`,ve=`?`+_e,ye=`<${ve}>`,be=document,xe=()=>be.createComment(``),Se=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Ce=Array.isArray,we=e=>Ce(e)||typeof e?.[Symbol.iterator]==`function`,Te=`[ 	
\f\r]`,Ee=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,De=/-->/g,Oe=/>/g,ke=RegExp(`>|${Te}(?:([^\\s"'>=/]+)(${Te}*=${Te}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),Ae=/'/g,je=/"/g,Me=/^(?:script|style|textarea|title)$/i,m=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),Ne=Symbol.for(`lit-noChange`),h=Symbol.for(`lit-nothing`),Pe=new WeakMap,Fe=be.createTreeWalker(be,129);function Ie(e,t){if(!Ce(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return he===void 0?t:he.createHTML(t)}var Le=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Ee;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===Ee?c[1]===`!--`?o=De:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=ke):(Me.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=ke):o=Oe:o===ke?c[0]===`>`?(o=i??Ee,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?ke:c[3]===`"`?je:Ae):o===je||o===Ae?o=ke:o===De||o===Oe?o=Ee:(o=ke,i=void 0);let d=o===ke&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Ee?n+ye:l>=0?(r.push(s),n.slice(0,l)+ge+n.slice(l)+_e+d):n+_e+(l===-2?t:d)}return[Ie(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Re=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Le(t,n);if(this.el=e.createElement(l,r),Fe.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=Fe.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ge)){let t=u[o++],n=i.getAttribute(e).split(_e),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Ue:r[1]===`?`?We:r[1]===`@`?Ge:He}),i.removeAttribute(e)}else e.startsWith(_e)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Me.test(i.tagName)){let e=i.textContent.split(_e),t=e.length-1;if(t>0){i.textContent=me?me.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],xe()),Fe.nextNode(),c.push({type:2,index:++a});i.append(e[t],xe())}}}else if(i.nodeType===8){if(i.data===ve)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(_e,e+1))!==-1;)c.push({type:7,index:a}),e+=_e.length-1}}a++}}static createElement(e,t){let n=be.createElement(`template`);return n.innerHTML=e,n}};function ze(e,t,n=e,r){if(t===Ne)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=Se(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=ze(e,i._$AS(e,t.values),i,r)),t}var Be=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??be).importNode(t,!0);Fe.currentNode=r;let i=Fe.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new Ve(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Ke(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=Fe.nextNode(),a++)}return Fe.currentNode=be,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},Ve=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ze(this,e,t),Se(e)?e===h||e==null||e===``?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==Ne&&this._(e):e._$litType$===void 0?e.nodeType===void 0?we(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&Se(this._$AH)?this._$AA.nextSibling.data=e:this.T(be.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Re.createElement(Ie(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Be(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Pe.get(e.strings);return t===void 0&&Pe.set(e.strings,t=new Re(e)),t}k(t){Ce(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(xe()),this.O(xe()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=pe(e).nextSibling;pe(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},He=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=h}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=ze(this,e,t,0),a=!Se(e)||e!==this._$AH&&e!==Ne,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=ze(this,r[n+o],t,o),s===Ne&&(s=this._$AH[o]),a||=!Se(s)||s!==this._$AH[o],s===h?e=h:e!==h&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Ue=class extends He{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},We=class extends He{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},Ge=class extends He{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=ze(this,e,t,0)??h)===Ne)return;let n=this._$AH,r=e===h&&n!==h||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==h&&(n===h||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ke=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){ze(this,e)}},qe={M:ge,P:_e,A:ve,C:1,L:Le,R:Be,D:we,V:ze,I:Ve,H:He,N:We,U:Ge,B:Ue,F:Ke};(0,fe.litHtmlPolyfillSupport)?.(Re,Ve),(fe.litHtmlVersions??=[]).push(`3.3.3`);var Je=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new Ve(t.insertBefore(xe(),e),e,void 0,n??{})}return i._$AI(e),i},Ye=globalThis,Xe=class extends de{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Je(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ne}};Xe._$litElement$=!0,Xe.finalized=!0,Ye.litElementHydrateSupport?.({LitElement:Xe}),(0,Ye.litElementPolyfillSupport)?.({LitElement:Xe}),(Ye.litElementVersions??=[]).push(`4.2.2`);var Ze=Object.create,Qe=Object.defineProperty,$e=Object.getOwnPropertyDescriptor,et=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),tt=e=>{throw TypeError(e)},nt=(e,t,n)=>t in e?Qe(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,rt=(e,t)=>Qe(e,`name`,{value:t,configurable:!0}),it=e=>[,,,Ze(e?.[et(`metadata`)]??null)],at=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],ot=e=>e!==void 0&&typeof e!=`function`?tt(`Function expected`):e,st=(e,t,n,r,i)=>({kind:at[e],name:t,metadata:r,addInitializer:e=>n._?tt(`Already initialized`):i.push(ot(e||null))}),g=(e,t)=>nt(t,et(`metadata`),e[3]),_=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},v=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),ee=d>3?e.length+1:d?f?1:2:0,te=at[d+5],ne=d>3&&(e[ee-1]=[]),re=e[ee]||(e[ee]=[]),ie=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&$e(d<4?i:{get[n](){return ut(this,a)},set[n](e){return dt(this,a,e)}},n));d?p&&d<4&&rt(a,(d>2?`set `:d>1?`get `:``)+n):rt(i,n);for(var ae=r.length-1;ae>=0;ae--)l=st(d,n,c={},e[3],re),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>lt(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?ut:ft)(e,i,d^4?a:ie.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>dt(e,i,t,d^4?a:ie.set):(e,t)=>e[n]=t)),s=(0,r[ae])(d?d<4?p?a:ie[te]:d>4?void 0:{get:ie.get,set:ie.set}:i,l),c._=1,d^4||s===void 0?ot(s)&&(d>4?ne.unshift(s):d?p?a=s:ie[te]=s:i=s):typeof s!=`object`||!s?tt(`Object expected`):(ot(o=s.get)&&(ie.get=o),ot(o=s.set)&&(ie.set=o),ot(o=s.init)&&ne.unshift(o));return d||g(e,i),ie&&Qe(i,n,ie),p?d^4?a:ie:i},y=(e,t,n)=>nt(e,typeof t==`symbol`?t:t+``,n),ct=(e,t,n)=>t.has(e)||tt(`Cannot `+n),lt=(e,t)=>Object(t)===t?e.has(t):tt(`Cannot use the "in" operator on this value`),ut=(e,t,n)=>(ct(e,t,`read from private field`),n?n.call(e):t.get(e)),b=(e,t,n)=>t.has(e)?tt(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),dt=(e,t,n,r)=>(ct(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ft=(e,t,n)=>(ct(e,t,`access private method`),n);function pt({erro:e,armazenamento:t},n,r){return m`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="alert-triangle"></kk-icon>
      <h2>${e.banco}</h2>
      <pre class="detalhe">${n}</pre>
      <kk-button variant="danger" outline @click=${()=>{r()}}>
        <kk-icon slot="prefix" name="trash"></kk-icon>
        ${t.apagarTudo}
      </kk-button>
    </div>
  `}function mt(e,t){switch(t){case`instancia-dupla`:return e.memoriaInstanciaDupla;case`navegador-antigo`:return e.memoriaNavegadorAntigo;case`indisponivel`:return e.memoriaIndisponivel;default:return e.memoriaOrigemInsegura}}function ht(){navigator.storage?.persist?.().catch(()=>!1)}function gt(e,t){addEventListener(`unhandledrejection`,n=>{n.preventDefault(),console.error(`${e}: uma a\xE7\xE3o falhou.`,n.reason),t()})}var _t=Symbol.for(`kobi.basePath`),vt=globalThis;function yt(e){vt[_t]=e}function bt(e=``){if(!vt[_t]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));yt(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(vt[_t]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}function xt(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function St(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}function Ct(e){addEventListener(`hashchange`,()=>e(xt())),e(xt())}var wt=new Set;function Tt(e,t){wt.has(e)||(wt.add(e),addEventListener(`hashchange`,()=>{xt().modulo!==e&&t()}))}var Et;function Dt(e){Et=e}function Ot(){if(Et===void 0)throw Error("a casca não tem frases: falta o `ligarFrases`");return Et()}var kt=()=>{};function At(e){kt=e}function jt(){kt()}function Mt(e){return m`
    <div class="aviso">
      <kk-icon
        class="aviso__icone"
        style="color: color-mix(in oklab, ${e.cor} 70%, var(--kk-color-neutral-1000))"
        name=${e.icone}
      ></kk-icon>
      <h2>${Ot().emBreve.titulo}</h2>
      <p>${Ot().emBreve.texto(e.rotulo)}</p>
      ${Ot().emBreve.ajuda===void 0?h:m`<p class="discreto">${Ot().emBreve.ajuda}</p>`}
      <kk-button variant="primary" @click=${()=>St(`home`)}>
        ${Ot().emBreve.voltar}
      </kk-button>
    </div>
  `}function Nt(){return m`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="map-question"></kk-icon>
      <h2>${Ot().erro.naoEncontrado}</h2>
      <p>${Ot().erro.naoEncontradoTexto}</p>
      <kk-button variant="primary" @click=${()=>St(`home`)}>
        ${Ot().emBreve.voltar}
      </kk-button>
    </div>
  `}function Pt(){return m`
    <div class="carregando">
      <kk-spinner></kk-spinner>
      <p>${Ot().app.carregando}</p>
    </div>
  `}function Ft(e){return m`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="cloud-off"></kk-icon>
      <h2>${Ot().erro.telaNaoVeio}</h2>
      <p>${Ot().erro.telaNaoVeioTexto}</p>
      <pre class="detalhe">${e}</pre>
      <kk-button variant="primary" @click=${()=>location.reload()}>
        ${Ot().erro.telaNaoVeioRecarregar}
      </kk-button>
    </div>
  `}function It(){return m`<div class="carregando"><kk-spinner></kk-spinner></div>`}function Lt(e,t){return m`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="alert-triangle"></kk-icon>
      <h2>${Ot().erro.cargaFalhou}</h2>
      <p>${Ot().erro.cargaFalhouTexto}</p>
      <pre class="detalhe">${e}</pre>
      <kk-button variant="primary" @click=${t}>
        <kk-icon slot="prefix" name="refresh"></kk-icon>${Ot().erro.cargaTentarDeNovo}
      </kk-button>
    </div>
  `}function Rt(e){return e instanceof Error?e.message:String(e)}function zt({telas:e,modulo:t,pronto:n}){let r=new Map,i=new Set,a=new Map;function o(t){let n=e[t];n===void 0||r.has(t)||i.has(t)||(i.add(t),n().then(e=>{r.set(t,e),jt()}).catch(e=>{i.delete(t),a.set(t,String(e)),jt()}))}function s(e,t,n){let i=a.get(e);if(i!==void 0)return{cabecalho:{titulo:t,voltarPara:`home`},conteudo:Ft(i)};let s=r.get(e);return s===void 0?(o(e),{cabecalho:{titulo:t,voltarPara:`home`},conteudo:Pt()}):{cabecalho:{titulo:s.titulo?.(n)??t,capaPropria:s.capaPropria?.(n)??!1,voltarPara:s.voltarPara?.(n)??`home`,aoVoltar:()=>s.aoVoltar?.(n)??!1,acoes:s.acoes?.(n)},conteudo:s.conteudo(n)}}function c(r){let i=t(r.modulo);return i===void 0?{cabecalho:{titulo:Ot().erro.naoEncontrado,voltarPara:`home`},conteudo:Nt()}:e[i.id]===void 0||!n(i.id)?{cabecalho:{titulo:i.rotulo,voltarPara:`home`},conteudo:Mt(i)}:s(i.id,i.rotulo,r)}return{doModulo:c,avulsa:s}}function Bt(e,t){let n=!0;Ct(r=>{e(r),scrollTo({top:0}),n||document.querySelector(`#conteudo`)?.focus({preventScroll:!0}),n=!1,t?.(r)})}var Vt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ht=e=>(...t)=>({_$litDirective$:e,values:t}),Ut=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:Wt}=qe,Gt=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,Kt=e=>e.strings===void 0,qt={},Jt=(e,t=qt)=>e._$AH=t,Yt=Ht(class extends Ut{constructor(){super(...arguments),this.key=h}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(Jt(e),this.key=t),n}});async function Xt(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{Je(n(a,i,o),i)};return o(),i.ask(t)}function Zt(e,t){return Xt(t.titulo,!1,n=>m`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}async function Qt(e,t){if(!await Zt(e,t))return!1;try{await t.operacao()}catch(e){return console.error(`${t.titulo}: a opera\xE7\xE3o falhou.`,e),t.avisar(t.falha,`danger`),!1}return t.feito!==void 0&&t.avisar(t.feito,`success`),!0}function $t(e,t){let{classe:n,titulo:r,corpo:i,recusa:a=``,fechar:o,salvar:s,excluir:c}=t;return m`${Yt(n,m`
      <kk-dialog
        open
        class=${n}
        label=${r}
        has-form
        @kk-after-hide=${e=>{e.target===e.currentTarget&&o()}}
      >
        <div class="formulario">
          ${i} ${a===``?h:m`<p class="erro" role="alert">${a}</p>`}
        </div>

        <div slot="footer" class="dialogo__acoes">
          ${c===void 0?h:m`
                <kk-button
                  name="excluir"
                  class="dialogo__excluir"
                  variant="danger"
                  outline
                  @click=${c}
                >
                  <kk-icon slot="prefix" name="trash"></kk-icon>${e.excluir}
                </kk-button>
              `}
          <kk-button name="cancelar" @click=${o}>${e.cancelar}</kk-button>
          <kk-button name="salvar" variant="primary" @click=${s}>
            <kk-icon slot="prefix" name="check"></kk-icon>${t.rotuloSalvar??e.salvar}
          </kk-button>
        </div>
      </kk-dialog>
    `)}`}var en=6;function tn(e){return e instanceof Error&&e.name===`SenhaErrada`}function nn(e){let t=e.querySelector(`kk-input[name="senha"]`);Promise.resolve(t?.updateComplete).then(()=>t?.focus())}function rn({frases:e,cofre:t,passos:n,logo:r,cor:i,chave:a,rotaDaAcessibilidade:o,notificar:s,apagarTudo:c}){function l(){try{localStorage.setItem(a,`1`)}catch{}}function u(t,n){return m`
      <div
        class="bv__passos"
        role="progressbar"
        aria-valuemin="1"
        aria-valuemax=${n}
        aria-valuenow=${t+1}
        aria-valuetext=${e().boasVindas.passo(t+1,n)}
      >
        ${Array.from({length:n},(e,n)=>m`<span class="bv__ponto" ?data-atual=${n===t}></span>`)}
      </div>
    `}function d(t,n){let r=e().boasVindas.passos[t.id]??{titulo:``,texto:``};return m`
      <div class="bv" style="--cor: ${t.cor}">
        <span class="bv__icone"><kk-icon name=${t.icone}></kk-icon></span>
        <h2 class="bv__titulo">${r.titulo}</h2>
        <p class="bv__texto">${r.texto}</p>
        ${t.id===`acessibilidade`&&n!==void 0?m`
              <kk-button
                class="bv__acao"
                variant="primary"
                outline
                @click=${()=>{n(),St(o)}}
              >
                <kk-icon slot="prefix" name="accessible"></kk-icon>${e().boasVindas.abrirAcessibilidade}
              </kk-button>
            `:h}
      </div>
    `}function f(){let t=0;return Xt(e().boasVindas.passos[n[0]?.id??``]?.titulo??``,void 0,(i,a,o)=>{let s=n[t]??n[0],c=t===n.length-1;return m`
          <img class="bv__logo" src=${r} alt=${e().app.nome} width="72" height="72" />
          ${s===void 0?h:d(s,()=>i(void 0))}
          ${u(t,n.length)}
          ${t===0?h:m`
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
        `},{semCabecalho:!0,classe:`bv__dialogo`})}function p(a){return new Promise(o=>{let s=0,c=``,f=``,p=!1,ee=``,te=!1,ne=n.length+1,re=async()=>{if(!te){if(ee=c.length<en?e().senha.curta(en):c===f?p?``:e().senha.precisaCiente:e().senha.naoConfere,ee!==``){ae();return}te=!0,ae();try{let e=await t.criarSenha(c);l(),o(e)}catch(t){console.error(`Boas-vindas: a senha não foi criada.`,t),ee=e().senha.naoCriada,te=!1,ae()}}},ie=()=>m`
        <form
          class="bv bv--senha"
          style="--cor: ${i}"
          @submit=${e=>{e.preventDefault(),re()}}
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
            help-text=${e().senha.regra(en)}
            .value=${c}
            @kk-input=${e=>{c=e.target.value}}
          ></kk-input>
          <kk-password-strength for="senha-nova" min-length=${en}></kk-password-strength>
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

          ${ee===``?h:m`<p class="erro" role="alert">${ee}</p>`}

          <kk-button name="criar" variant="primary" ?loading=${te} @click=${()=>{re()}}>
            <kk-icon slot="prefix" name="lock"></kk-icon>${e().senha.criar}
          </kk-button>
        </form>
      `,ae=()=>{let t=s>=n.length,i=n[s];Je(m`
            <main class="primeira" id="conteudo" tabindex="-1">
              <img class="bv__logo" src=${r} alt=${e().app.nome} width="72" height="72" />
              ${t||i===void 0?ie():d(i)}
              ${u(s,ne)}
              ${t?h:m`
                    <div class="primeira__acoes">
                      ${s===0?h:m`
                            <kk-button
                              name="voltar"
                              @click=${()=>{--s,ae()}}
                            >
                              <kk-icon slot="prefix" name="arrow-left"></kk-icon>${e().boasVindas.voltar}
                            </kk-button>
                          `}
                      <kk-button
                        name="proximo"
                        variant="primary"
                        @click=${()=>{s+=1,ae(),s>=n.length&&nn(a)}}
                      >
                        ${e().boasVindas.proximo}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
                      </kk-button>
                    </div>
                  `}
            </main>
          `,a)};a.removeAttribute(`aria-busy`),ae()})}function ee(n){return new Promise(i=>{let a=``,o=``,s=!1,l=async()=>{if(!s){if(a===``){o=e().senha.vazia,d();return}s=!0,o=``,d();try{i(await t.abrirComSenha(a))}catch(t){tn(t)||console.error(`Bloqueio: a chave não abriu.`,t),o=tn(t)?e().senha.errada:e().senha.naoAbriu,s=!1,a=``,d(),nn(n)}}},u=async()=>{await Zt(e().acoes,{titulo:e().senha.esqueciTitulo,texto:e().senha.esqueciTexto,rotuloConfirmar:e().senha.esqueciApagar,variante:`danger`})&&await c()},d=()=>{Je(m`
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
                ${o===``?h:m`<p class="erro" role="alert">${o}</p>`}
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
          `,n)};n.removeAttribute(`aria-busy`),d(),nn(n)})}function te(){let n=``,r=!1;return Xt(e().senha.trocar,void 0,(i,a,o)=>{let c=e(),l=e=>a.querySelector(`kk-input[name="${e}"]`)?.value??``,u=async()=>{if(r)return;let e=l(`nova`);if(n=e.length<en?c.senha.curta(en):e===l(`confirmar`)?``:c.senha.naoConfere,n!==``)o();else{r=!0,o();try{await t.trocarSenha(l(`atual`),e),s(c.senha.trocada),i(void 0)}catch(e){tn(e)||console.error(`Sobre: a senha não foi trocada.`,e),n=tn(e)?c.senha.errada:c.senha.naoTrocada,r=!1,o()}}};return m`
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
              help-text=${c.senha.regra(en)}
            ></kk-input>
            <kk-password-strength for="senha-trocada" min-length=${en}></kk-password-strength>
            <kk-input
              name="confirmar"
              type="password"
              password-toggle
              autocomplete="new-password"
              label=${c.senha.confirmar}
            ></kk-input>
            ${n===``?h:m`<p class="erro" role="alert">${n}</p>`}
          </div>
          <kk-button slot="footer" @click=${()=>i(void 0)}>${c.acoes.cancelar}</kk-button>
          <kk-button slot="footer" variant="primary" ?loading=${r} @click=${()=>{u()}}>
            <kk-icon slot="prefix" name="lock"></kk-icon>${c.senha.trocar}
          </kk-button>
        `},{formulario:!0})}return{primeiraAbertura:p,desbloquear:ee,reverBoasVindas:f,trocarASenha:te}}function an(){let e=null;document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?e=Date.now():(e!==null&&Date.now()-e>=3e5&&location.reload(),e=null)})}var on=null,sn=new Set;function cn(){for(let e of[...sn])e()}function ln(e){e.preventDefault(),on=e,cn()}typeof window<`u`&&(window.addEventListener(`beforeinstallprompt`,ln),window.addEventListener(`appinstalled`,()=>{on=null,cn()}));function un(){return typeof navigator>`u`||!(/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)?!1:!(navigator.standalone===!0||matchMedia(`(display-mode: standalone)`).matches)}function dn(){return on!==null}async function fn(){let e=on;if(e===null)return!1;on=null,cn();let{outcome:t}=await e.prompt();return t===`accepted`}function pn(e){return sn.add(e),()=>sn.delete(e)}var mn=globalThis,hn=mn.ShadowRoot&&(mn.ShadyCSS===void 0||mn.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,gn=Symbol(),_n=new WeakMap,vn=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==gn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(hn&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=_n.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&_n.set(t,e))}return e}toString(){return this.cssText}},yn=e=>new vn(typeof e==`string`?e:e+``,void 0,gn),bn=(e,t)=>{if(hn)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=mn.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},xn=hn?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return yn(t)})(e):e,{is:Sn,defineProperty:Cn,getOwnPropertyDescriptor:wn,getOwnPropertyNames:Tn,getOwnPropertySymbols:En,getPrototypeOf:Dn}=Object,On=globalThis,kn=On.trustedTypes,An=kn?kn.emptyScript:``,jn=On.reactiveElementPolyfillSupport,Mn=(e,t)=>e,Nn={toAttribute(e,t){switch(t){case Boolean:e=e?An:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},Pn=(e,t)=>!Sn(e,t),Fn={attribute:!0,type:String,converter:Nn,reflect:!1,useDefault:!1,hasChanged:Pn};Symbol.metadata??=Symbol(`metadata`),On.litPropertyMetadata??=new WeakMap;var In=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Fn){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&Cn(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=wn(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Fn}static _$Ei(){if(this.hasOwnProperty(Mn(`elementProperties`)))return;let e=Dn(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Mn(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Mn(`properties`))){let e=this.properties,t=[...Tn(e),...En(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(xn(e))}else e!==void 0&&t.push(xn(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return bn(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?Nn:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?Nn:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??Pn)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};In.elementStyles=[],In.shadowRootOptions={mode:`open`},In[Mn(`elementProperties`)]=new Map,In[Mn(`finalized`)]=new Map,jn?.({ReactiveElement:In}),(On.reactiveElementVersions??=[]).push(`2.1.2`);var Ln=globalThis,Rn=e=>e,zn=Ln.trustedTypes,Bn=zn?zn.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,Vn=`$lit$`,Hn=`lit$${Math.random().toFixed(9).slice(2)}$`,Un=`?`+Hn,Wn=`<${Un}>`,Gn=document,Kn=()=>Gn.createComment(``),qn=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Jn=Array.isArray,Yn=e=>Jn(e)||typeof e?.[Symbol.iterator]==`function`,Xn=`[ 	
\f\r]`,Zn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Qn=/-->/g,$n=/>/g,er=RegExp(`>|${Xn}(?:([^\\s"'>=/]+)(${Xn}*=${Xn}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),tr=/'/g,nr=/"/g,rr=/^(?:script|style|textarea|title)$/i,ir=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),ar=Symbol.for(`lit-noChange`),or=Symbol.for(`lit-nothing`),sr=new WeakMap,cr=Gn.createTreeWalker(Gn,129);function lr(e,t){if(!Jn(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return Bn===void 0?t:Bn.createHTML(t)}var ur=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Zn;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===Zn?c[1]===`!--`?o=Qn:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=er):(rr.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=er):o=$n:o===er?c[0]===`>`?(o=i??Zn,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?er:c[3]===`"`?nr:tr):o===nr||o===tr?o=er:o===Qn||o===$n?o=Zn:(o=er,i=void 0);let d=o===er&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Zn?n+Wn:l>=0?(r.push(s),n.slice(0,l)+Vn+n.slice(l)+Hn+d):n+Hn+(l===-2?t:d)}return[lr(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},dr=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ur(t,n);if(this.el=e.createElement(l,r),cr.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=cr.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(Vn)){let t=u[o++],n=i.getAttribute(e).split(Hn),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?gr:r[1]===`?`?_r:r[1]===`@`?vr:hr}),i.removeAttribute(e)}else e.startsWith(Hn)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(rr.test(i.tagName)){let e=i.textContent.split(Hn),t=e.length-1;if(t>0){i.textContent=zn?zn.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Kn()),cr.nextNode(),c.push({type:2,index:++a});i.append(e[t],Kn())}}}else if(i.nodeType===8){if(i.data===Un)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(Hn,e+1))!==-1;)c.push({type:7,index:a}),e+=Hn.length-1}}a++}}static createElement(e,t){let n=Gn.createElement(`template`);return n.innerHTML=e,n}};function fr(e,t,n=e,r){if(t===ar)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=qn(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=fr(e,i._$AS(e,t.values),i,r)),t}var pr=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??Gn).importNode(t,!0);cr.currentNode=r;let i=cr.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new mr(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new yr(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=cr.nextNode(),a++)}return cr.currentNode=Gn,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},mr=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=or,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=fr(this,e,t),qn(e)?e===or||e==null||e===``?(this._$AH!==or&&this._$AR(),this._$AH=or):e!==this._$AH&&e!==ar&&this._(e):e._$litType$===void 0?e.nodeType===void 0?Yn(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==or&&qn(this._$AH)?this._$AA.nextSibling.data=e:this.T(Gn.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=dr.createElement(lr(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new pr(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=sr.get(e.strings);return t===void 0&&sr.set(e.strings,t=new dr(e)),t}k(t){Jn(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Kn()),this.O(Kn()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=Rn(e).nextSibling;Rn(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},hr=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=or,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=or}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=fr(this,e,t,0),a=!qn(e)||e!==this._$AH&&e!==ar,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=fr(this,r[n+o],t,o),s===ar&&(s=this._$AH[o]),a||=!qn(s)||s!==this._$AH[o],s===or?e=or:e!==or&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===or?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},gr=class extends hr{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===or?void 0:e}},_r=class extends hr{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==or)}},vr=class extends hr{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=fr(this,e,t,0)??or)===ar)return;let n=this._$AH,r=e===or&&n!==or||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==or&&(n===or||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},yr=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){fr(this,e)}};(0,Ln.litHtmlPolyfillSupport)?.(dr,mr),(Ln.litHtmlVersions??=[]).push(`3.3.3`);var br=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new mr(t.insertBefore(Kn(),e),e,void 0,n??{})}return i._$AI(e),i},xr=globalThis,Sr=class extends In{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=br(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ar}};Sr._$litElement$=!0,Sr.finalized=!0,xr.litElementHydrateSupport?.({LitElement:Sr}),(0,xr.litElementPolyfillSupport)?.({LitElement:Sr}),(xr.litElementVersions??=[]).push(`4.2.2`);var Cr=[`pt-BR`,`en`,`es-ES`];function wr(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function Tr(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=Cr.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=wr(e);return Cr.find(e=>e.split(`-`)[0]===r)??`en`}var Er=new Set([`ar`,`arc`,`ckb`,`dv`,`fa`,`he`,`iw`,`ji`,`ks`,`ku`,`mzn`,`nqo`,`ps`,`sd`,`syr`,`ug`,`ur`,`yi`]),Dr=new Set([`Adlm`,`Arab`,`Hebr`,`Mand`,`Nkoo`,`Rohg`,`Samr`,`Syrc`,`Thaa`]);function Or(e){let{lingua:t,escrita:n}=wr(e);return n===``?Er.has(t)?`rtl`:`ltr`:Dr.has(n)?`rtl`:`ltr`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};function kr(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}var Ar=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,jr={pt:e=>e.i===0||e.i===1?`one`:Ar(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:Ar(e)?`many`:`other`};function Mr(e,t,n){let r=jr[wr(e).lingua]??jr[wr(Tr(e)).lingua];return r===void 0?`other`:r(kr(t,n))}var Nr=`pt-BR`;function Pr(e){Nr=e}function x(e,t){return e===0?t.zero??t.other:t[Mr(Nr,e)]??t.other}var Fr={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>x(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${x(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${x(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`,nesteTopico:`Neste tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}},Ir=864e5;function Lr(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Rr(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${Lr(t)}T${n}:${r}`}function zr(e=new Date){return Lr(e).slice(0,7)}function Br(e){return e.slice(0,7)}function Vr(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return Lr(new Date(n,r-1,i+t))}function Hr(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return Wr(zr(new Date(n,r-1+t,1)),i)}function Ur(e,t){return new Date(e,t,0).getDate()}function Wr(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),Ur(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function Gr(e,t){return Br(Hr(`${e}-01`,t))}function Kr(e,t){if(e===``||t===``)return 0;let[n=0,r=1,i=1]=e.split(`-`).map(Number),[a=0,o=1,s=1]=t.split(`-`).map(Number),c=new Date(a,o-1,s).getTime()-new Date(n,r-1,i).getTime();return Math.round(c/Ir)}function qr(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function Jr(e,t){return Vr(e,-((qr(e)-t+7)%7))}function Yr(e,t){let n=Jr(e,t);return Array.from({length:7},(e,t)=>Vr(n,t))}function Xr(e){let[t=0,n=1]=e.split(`-`).map(Number);return Array.from({length:Ur(t,n)},(t,n)=>Vr(`${e}-01`,n))}var Zr=1;function Qr(e,t){let n=Lr(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=Yr(n,Zr);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=zr(t);return{de:`${e}-01`,ate:Wr(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var $r={decimal:`,`,milhar:`.`};function ei(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var ti=[`B`,`KB`,`MB`,`GB`,`TB`];function ni(e,t=$r){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),ti.length-1),r=n===0?0:1;return`${ei(e/1024**n,r,r,t)} ${ti[n]}`}var ri=`\xA0`;function ii(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function ai(e,t){return`${e}${ri}${t}`}var oi=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,si=(e,t)=>`${e}:${t}`,ci=e=>e%12||12,li=(e,t)=>(n,r)=>`${ci(n)}:${r}${ri}${n<12?e:t}`,ui=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,di={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:oi,entreDataEHora:`, `,hora12:li(`AM`,`PM`),hora24:oi,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ui(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:ii},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:li(`AM`,`PM`),entreDataEHora:`, `,hora12:li(`AM`,`PM`),hora24:oi,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${ui(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${ri}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:ai},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:si,entreDataEHora:`, `,hora12:li(`a.${ri}m.`,`p.${ri}m.`),hora24:si,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ui(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function fi(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function pi(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var mi=e=>e===void 0||e===0||Number.isNaN(e),hi=e=>(qr(e)+6)%7,gi=class{c;constructor(e){this.c=e}decimal(e,t,n){return ei(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return ei(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return ni(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=ei(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(hi(e)+1)}inicialDe(e){return this.inicial(hi(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=pi(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return mi(e)?``:this.dataDeISO(Lr(e))}diaMes(e){if(e===void 0||e===``)return``;let t=pi(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(mi(e))return``;let t=Rr(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=fi(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=fi(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=fi(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return mi(e)?``:this.comMes(Lr(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=fi(e),[a,o,s]=fi(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(Lr(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=Qr(`semana`,t);return this.faixa(e,n)}let[n,r]=fi(Lr(t));return e===`mes`?this.mesEAno(n,r):String(n)}},_i=new Map;function vi(e){let t=Tr(e),n=_i.get(t);return n===void 0&&(n=new gi(di[t]),_i.set(t,n)),n}var yi=vi(`pt-BR`);function bi(e){yi=vi(e)}function xi(e,t,n){return yi.decimal(e,t,n)}function Si(e,t=1){return yi.porcento(e,t)}var Ci=null;function wi(e){return Ci===null?yi.dinheiroDeCentavos(e):yi.dinheiroNaMoeda(e,Ci)}function Ti(e){return yi.campoDeCentavos(e)}function Ei(e){return yi.dataDeISO(e)}function Di(e){return yi.dataHora(e)}function Oi(e){return yi.prazo(e)}function ki(e){return e.map(e=>yi.dataDeISO(e)).join(`, `)}function Ai(e){return yi.diaDaSemana(e)}function ji(e,t){return yi.mesEAno(e,t)}var Mi=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,Ni=(()=>{let e=new Map;return Mi.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,Mi.split(`|`).indexOf(`|`)),e})(),S={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},Pi=2097152,Fi={es:{ñ:[`n`,1]}},Ii={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},Li={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},Ri=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,zi=`ءأؤإئا`,Bi=`αβγδεζηθικλμνξοπρστυφχψω`,Vi=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),Hi=`ぁぃぅぇぉっゃゅょゎゕゖ`,Ui=`あいうえおつやゆよわかけ`,Wi=e=>e!==e.toLowerCase();function Gi(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var Ki=e=>/\p{M}/u.test(e);function qi(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=Fi[t]??{},s=(e,t)=>e*Pi+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!Wi(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(S.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(S.Digito,65536+Gi(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(Gi(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(S.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(S.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(S.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(S.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(S.Ideograma,65536+r));continue}let f=Ri.indexOf(i);if(f>=0){c(s(S.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=zi.indexOf(t);t===`آ`?(c(s(S.Arabe,1575),0),c(s(S.Arabe,1575),zi.indexOf(`ا`))):e>=0?c(s(S.Arabe,1575),e):c(s(S.Arabe,r));continue}let p=Ni.get(t);if(p!==void 0){c(s(S.Pontuacao,p));continue}let ee=[...i.normalize(`NFKD`)],te=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,ne=ee.filter(Ki).map(e=>e.codePointAt(0)??0),re=ee.filter(e=>!Ki(e)),ie=ne.reduce((e,t)=>e*1024+(t&1023),0);if(re.length===0)for(let e of ne)l(e);else re.forEach((t,n)=>{let r=n===0?ie:0,i=a+te,l=Ji(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function Ji(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(S.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(S.Digito,65536+Gi(i))];let a=n[e];if(a!==void 0)return[t(S.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=Ii[e];if(o!==void 0)return[t(S.Latina,(o.charCodeAt(0)-97)*4)+3];let s=Li[e];if(s!==void 0)return[...s].map(e=>t(S.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(S.Latina,4096+i)];let c=Bi.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(S.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(S.Grega,4096+i)];let l=Ri.indexOf(e);if(l>=0)return[t(S.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(S.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(S.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(S.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=Vi.get(i);if(a===void 0)return[t(S.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=Hi.indexOf(n);return i>=0&&(n=Ui[i]??n),[t(S.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(S.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(S.Simbolo,i)]:[t(S.Outra,i)]}var Yi=new Map;function Xi(e,t){let n=`${t.lingua}\u0000${+!!t.numerico}\u0000${e}`,r=Yi.get(n);return r===void 0&&(Yi.size>2e4&&Yi.clear(),r=qi(e,t),Yi.set(n,r)),r}function Zi(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function Qi(e,t){return e<t?-1:+(e>t)}function $i(e,t,n,r={}){let{lingua:i}=wr(Tr(e)),a={lingua:i,numerico:r.numerico===!0},o=Xi(t,a),s=Xi(n,a);return Zi(o.primario,s.primario)||Zi(o.secundario,s.secundario)||Zi(o.terciario,s.terciario)||Qi(t,n)}var ea=`pt-BR`;function ta(e){ea=e}function na(e,t,n={}){return $i(ea,e,t,n)}function ra(e){Pr(e),bi(e),ta(e)}var ia=`modulepreload`,aa=function(e,t){return new URL(e,t).href},oa={},sa={},ca=function(e){return e.pathname.endsWith(`.css`)},la=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ua=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=aa(t,n);let r=s(t),i=ca(r);return la(oa,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?sa[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:ia,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete sa[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(sa[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},da=`pt-BR`;function fa(e,...t){let n={...e};for(let e of t)for(let[t,r]of Object.entries(e)){let e=n[t];n[t]=typeof e==`object`&&e&&!Array.isArray(e)?{...e,...r}:r}return n}function pa(e,t){return fa(e,t)}function ma(e,t){ra(e),document.documentElement.dir=Or(e),document.documentElement.lang=e;try{localStorage.setItem(t,e)}catch{}}var ha=/[̀-ͯ]/g;function ga(e){return e.normalize(`NFD`).replace(ha,``)}function _a(e){return ga(e).toLowerCase().trim()}function va(e,...t){let n=_a(e);return n===``||t.some(e=>_a(e??``).includes(n))}function ya(e){return e.charAt(0).toUpperCase()+e.slice(1)}var ba=`A temporada, a locação anual e as vendas do corretor autônomo, com o mapa de ocupação, a carteira e o repasse ao proprietário, num aplicativo que mora no seu aparelho — sem nuvem, e funciona sem internet depois da primeira abertura.`,xa={app:{nome:`Kobi Corretor`},home:{saudacao:`Kobi Corretor`,sub:ba},modulos:{mapa:`Mapa de ocupação`,temporada:`Temporada`,locacao:`Locação anual`,vendas:`Vendas`,imoveis:`Imóveis`,clientes:`Clientes e match`,visitas:`Visitas`,pessoas:`Pessoas`,financeiro:`Financeiro`,painel:`Painel`,ajustes:`Ajustes`},secoes:{negocios:`Negócios`,carteira:`Carteira`,escritorio:`Escritório`,aplicativo:`Aplicativo`},acoes:{tema:`Alternar tema claro/escuro`},boasVindas:{abrirAcessibilidade:`Abrir a Acessibilidade`,passos:{bemVindo:{titulo:`Bem-vindo ao Kobi Corretor`,texto:ba},mapa:{titulo:`O telefone tocou`,texto:`“Tem casa livre do 10 ao 17? Até quanto?” O mapa de ocupação responde em uma linha, com o preço da estação e o mínimo de noites, e escreve a proposta para o WhatsApp.`},negocios:{titulo:`Temporada, locação e venda`,texto:`A reserva congela as diárias, o check-out lança o repasse ao proprietário, o contrato anual gera as mensalidades sem repetir o mês, e a venda divide a comissão com o parceiro.`},privado:{titulo:`Os dados ficam aqui`,texto:`Clientes e proprietários são dados de outras pessoas, e por isso ficam só neste aparelho: cifrados, sem nuvem e sem rastreador. Guarde um backup de vez em quando, em lugar seguro.`},acessibilidade:{titulo:`Feito para todos`,texto:`Texto maior, contraste reforçado, menos movimento e botões maiores: tudo em Ajustes › Acessibilidade, e vale na hora.`}},rever:`Rever as boas-vindas`},instalacao:{textoIos:`No iPhone e no iPad, abra o Kobi Corretor no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar o que você guardou depois de sete dias sem uso.`},tutorial:{intro:`Como usar cada tela do Kobi Corretor, passo a passo. Na primeira vez, leia os três tópicos de "Para começar"; depois, volte aqui sempre que tiver dúvida num módulo.`,paraComecar:`Para começar`,modulos:`Os módulos`},licenca:{titulo:`Ativação da licença`,explicacao:`A licença é um texto que você recebe ao comprar o Kobi Corretor. Ela é conferida aqui mesmo, sem internet, e viaja no backup. Sem ela, o app abre em modo leitura: tudo se lê e o backup sai, mas nada novo se grava.`,campo:`Cole aqui a sua licença`,ativar:`Ativar`,trocar:`Trocar a licença`,ativada:`Licença ativada. Bom trabalho!`,vazia:`Cole o texto da licença.`,naoVale:`Esta licença não vale: confira se o texto veio inteiro, sem cortar nem sobrar nada.`,vencida:e=>`Esta licença venceu em ${e}. Peça a renovação.`,naoGravada:`Não foi possível gravar a licença.`,situacao:`Situação`,ativa:`Em vigor`,ausente:`Sem licença`,expirada:`Vencida`,invalida:`Não confere`,titular:`Titular`,tipo:`Tipo`,validade:`Vale até`,semPrazo:`Sem prazo`,tipos:{regular:`Regular`,vitalicia:`Vitalícia`,teste:`Avaliação`,cortesia:`Cortesia`},venceEm:e=>e<=0?`A licença vence hoje. Peça a renovação.`:x(e,{one:`A licença vence amanhã. Peça a renovação.`,other:`A licença vence em ${e} dias. Peça a renovação.`}),pedir:`Pedir a licença`,pedirAssunto:`Licença do Kobi Corretor`,leituraTitulo:`Modo leitura`,leituraAusente:`Sem licença, o app só lê. Ative a sua para gravar.`,leituraExpirada:`A licença venceu: o app só lê até a renovação.`,leituraInvalida:`A licença deste aparelho não confere: o app só lê.`,leituraAtivar:`Ativar`,recusada:`Modo leitura: nada foi gravado. Ative a licença em Sobre › Licença.`},senha:{criarTitulo:`Crie a sua senha`,criarTexto:`A senha tranca o banco deste aparelho: sem ela, os dados não abrem — nem para nós. Ela é pedida a cada abertura e quando o app fica mais de cinco minutos fora.`,senha:`Senha`,confirmar:`Repita a senha`,regra:e=>`Pelo menos ${e} caracteres. Uma frase curta é mais fácil de lembrar.`,ciente:`Entendi que, se eu esquecer a senha, os dados deste aparelho não podem ser recuperados — só um backup os traz de volta.`,criar:`Criar a senha e começar`,curta:e=>`A senha precisa de pelo menos ${e} caracteres.`,naoConfere:`As duas senhas não são iguais.`,precisaCiente:`Marque que você entendeu o que acontece se a senha for esquecida.`,naoCriada:`Não foi possível criar a senha. Tente de novo.`,entrar:`Entrar`,vazia:`Digite a senha.`,errada:`Senha errada.`,naoAbriu:`Não foi possível abrir o banco com esta senha.`,esqueci:`Esqueci a senha`,esqueciTitulo:`Esqueceu a senha?`,esqueciTexto:`Não há como recuperá-la: ela é a única chave dos dados deste aparelho. O caminho é apagar tudo e começar de novo — e, se você tiver um backup, restaurá-lo depois em Sobre.`,esqueciApagar:`Apagar tudo e recomeçar`,trocar:`Trocar a senha`,atual:`Senha atual`,nova:`Nova senha`,trocada:`Senha trocada.`,naoTrocada:`Não foi possível trocar a senha.`},ajustes:{abas:`Partes dos ajustes`,abaVoce:`Você`,abaPadroes:`Padrões`,abaAcessibilidade:`Acessibilidade`,salvando:`Salvando…`,salvoAs:e=>`Salvo em ${e}.`,salvoComAviso:(e,t)=>x(t,{one:`Salvo em ${e}, menos o campo marcado: corrija-o e ele é salvo também.`,other:`Salvo em ${e}, menos os ${t} campos marcados: corrija-os e eles são salvos também.`}),voceIntro:`O seu nome, o CRECI, o telefone e o PIX saem no voucher, no recibo e na mensagem pronta que o app escreve para o cliente.`,nome:`Seu nome`,creci:`CRECI`,creciAjuda:`Com a UF, como no cartão: 12345-F/SC.`,telefone:`Telefone`,pix:`Chave PIX`,pixAjuda:`Vai no recibo e na cobrança do sinal. CPF, e-mail, telefone ou a chave aleatória.`,prefixo:`Prefixo do código do imóvel`,prefixoAjuda:e=>`Vai na frente do número do imóvel (${e}12). Vazio volta para ${e}.`,padroesIntro:`São sugestões, não regras: o formulário de cada negócio já vem com elas, e você muda na hora de fechar quando o combinado for outro.`,secaoComissoes:`Comissões`,comissaoVenda:`Comissão de venda (%)`,comissaoVendaAjuda:`Sobre o valor da venda.`,divisaoParceiro:`Divisão com o parceiro (%)`,divisaoParceiroAjuda:`Quanto da SUA comissão fica com o parceiro; nunca sobre o valor do imóvel.`,comissaoTemporada:`Comissão da temporada (%)`,comissaoTemporadaAjuda:`Sobre a hospedagem; o resto é repasse ao proprietário.`,taxaAdmin:`Taxa de administração (%)`,taxaAdminAjuda:`Sobre o aluguel da locação anual.`,secaoTemporada:`Temporada`,sinal:`Sinal da reserva (%)`,sinalAjuda:`O que o hóspede paga para garantir as datas.`,taxaLimpeza:`Taxa de limpeza`,taxaLimpezaAjuda:`Fica com você, e não entra no repasse.`,minimoNoites:`Mínimo de noites`,minimoNoitesAjuda:`Quando a temporada do imóvel não diz outro.`,diasRepasse:`Prazo do repasse (dias)`,diasRepasseAjuda:`Quantos dias depois do check-out o proprietário recebe.`,secaoCaptacao:`Captação`,prazoAutorizacao:`Prazo da autorização (dias)`,prazoAutorizacaoAjuda:`O vencimento que a ficha do imóvel sugere, a contar da captação, e o que o Renovar soma a partir de hoje.`},avisos:{dinheiro:`Este valor não parece dinheiro. Escreva assim: 1.250,00`,decimal:`Este número não parece certo. Use só algarismos, e a vírgula para a casa decimal.`,percentual:`O percentual vai de 0 a 100.`,uf:`A UF tem duas letras: SC, RJ, BA.`,cep:`O CEP tem oito algarismos: 88010-000.`,telefone:`Este telefone parece incompleto. Confira o DDD e os algarismos.`,email:`Este e-mail parece incompleto. Confira o @ e o domínio.`,link:`Algum endereço não parece um link. Cada linha começa com https://`,generico:`Confira este campo.`},papeis:{cliente:`Cliente`,proprietario:`Proprietário`,hospede:`Hóspede`,inquilino:`Inquilino`,parceiro:`Parceiro`},tiposDeParceiro:{corretor:`Corretor`,imobiliaria:`Imobiliária`},pessoas:{nova:`Nova pessoa`,editar:`Editar pessoa`,nome:`Nome`,semNome:`Escreva o nome.`,telefone:`Telefone`,email:`E-mail`,documento:`CPF ou CNPJ`,documentoAjuda:`Só para o recibo e o contrato.`,pix:`Chave PIX`,pixAjuda:`Para o repasse ao proprietário e a parte do parceiro.`,papeis:`Papéis`,papeisAjuda:`Uma pessoa, vários papéis: o dono da casa que também procura um apartamento é uma ficha só.`,parceiroTipo:`Tipo de parceiro`,creci:`CRECI`,divisao:`Fica com ele (%)`,divisaoAjuda:`Percentual sobre a COMISSÃO, nunca sobre o valor do imóvel.`,observacoes:`Observações`,semPapel:`Sem papel`,fica:e=>`fica com ${xi(e,0,2)}% da comissão`,salva:`Pessoa salva.`,naoSalva:`Não foi possível salvar a pessoa.`,excluirTitulo:`Excluir pessoa`,excluirTexto:e=>`Excluir ${e}? Não há como desfazer.`,excluida:`Pessoa excluída.`,naoExcluida:`Não foi possível excluir a pessoa.`,emUso:(e,t)=>x(t,{one:`${e} aparece num imóvel, negócio ou lançamento, e por isso não sai: o histórico aponta para a ficha. Tire só o papel que não vale mais.`,other:`${e} aparece em ${t} imóveis, negócios ou lançamentos, e por isso não sai: o histórico aponta para a ficha. Tire só o papel que não vale mais.`}),buscar:`Buscar por nome, telefone ou documento`,filtroPapel:`Papel`,filtroTodos:`Todos`,contagem:e=>x(e,{zero:`Ninguém`,one:`1 pessoa`,other:`${e} pessoas`}),nenhumaAchada:`Ninguém com esse filtro.`,vazio:`Ninguém cadastrado ainda`,vazioTexto:`Clientes, proprietários, hóspedes, inquilinos e parceiros moram aqui, cada um com os papéis que tem.`},tiposDeImovel:{apartamento:`Apartamento`,casa:`Casa`,sobrado:`Sobrado`,kitnet:`Kitnet`,cobertura:`Cobertura`,terreno:`Terreno`,sala:`Sala comercial`,galpao:`Galpão`,pousada:`Pousada`,chacara:`Chácara`},finalidades:{venda:`Venda`,locacao:`Locação anual`,temporada:`Temporada`},comodidades:{wifi:`Wi-Fi`,ar:`Ar-condicionado`,piscina:`Piscina`,churrasqueira:`Churrasqueira`,garagem:`Garagem`,elevador:`Elevador`,mobiliado:`Mobiliado`,aceita_pet:`Aceita pet`,vista_mar:`Vista para o mar`,frente_mar:`Frente ao mar`,portaria:`Portaria 24h`,maquina_lavar:`Máquina de lavar`,tv_cabo:`TV a cabo`,aquecimento:`Aquecimento`},situacoes:{disponivel:`Disponível`,reservado:`Reservado`,ocupado:`Ocupado`,alugado:`Alugado`,vendido:`Vendido`,inativo:`Fora do mercado`},autorizacoes:{exclusiva:`Exclusiva`,aberta:`Aberta`,sem:`Sem autorização`},chaves:{comigo:`Comigo`,proprietario:`Com o proprietário`,portaria:`Na portaria`,imobiliaria:`Com a imobiliária`,inquilino:`Com o inquilino`},imoveis:{novo:`Novo imóvel`,editar:`Editar imóvel`,titulo:`Título`,tituloPlaceholder:`Casa frente ao mar, 3 quartos`,semTitulo:`Dê um título ao imóvel.`,semFinalidade:`Marque ao menos uma finalidade: sem ela, o imóvel não entra em lugar nenhum.`,tipo:`Tipo`,proprietario:`Proprietário`,proprietarioNenhum:`Nenhum por enquanto`,semProprietarios:`Cadastre o dono em Pessoas, com o papel Proprietário.`,finalidades:`Finalidades`,endereco:`Endereço`,bairro:`Bairro`,cidade:`Cidade`,uf:`UF`,cep:`CEP`,secaoImovel:`O imóvel`,secaoMedidas:`Tamanho`,quartos:`Quartos`,suites:`Suítes`,banheiros:`Banheiros`,vagas:`Vagas`,hospedes:`Hóspedes`,area:`Área (m²)`,distanciaMar:`Distância do mar (m)`,comodidades:`Comodidades`,secaoPrecos:`Preços`,precoVenda:`Preço de venda`,aluguelMensal:`Aluguel mensal`,diariaPadrao:`Diária padrão`,diariaPadraoAjuda:`A noite fora das temporadas da tabela de diárias.`,condominio:`Condomínio (mensal)`,iptu:`IPTU (anual)`,iptuAjuda:`O valor do ano: a mensalidade do aluguel cobra 1/12.`,encargos:`Encargos`,secaoCaptacao:`Captação`,captacaoDica:`O que você tem não é o imóvel: é o direito de vendê-lo. Autorização vencida é casa que você acha que tem e não tem mais — a carteira avisa 30 dias antes.`,autorizacao:`Autorização`,captadoEm:`Captado em`,autorizacaoAte:`Autorização até`,autorizacaoAteAjuda:e=>x(e,{one:`Pelo padrão, 1 dia depois da captação.`,other:`Pelo padrão, ${e} dias depois da captação.`}),autorizacaoAteData:(e,t)=>`${e}, até ${t}`,chaves:`Chave`,captador:`Quem captou`,captadoPorMim:`Eu mesmo`,semParceiros:`O parceiro que capta é uma pessoa com o papel Parceiro.`,secaoAnuncio:`Anúncio`,descricao:`Descrição`,fotos:`Fotos`,fotosAjuda:`Um link por linha (do Google Fotos, do Drive, do seu site). O app guarda o endereço, nunca a foto: o backup fica leve.`,fotoN:(e,t)=>`Foto ${e} de ${t}`,inativo:`Fora do mercado`,inativoAjuda:`O dono tirou de circulação: some do mapa e do match, e o histórico fica.`,salvo:`Imóvel salvo.`,naoSalvo:`Não foi possível salvar o imóvel.`,excluirTitulo:`Excluir imóvel`,excluirTexto:e=>`Excluir ${e}, com a tabela de diárias e as visitas dele? Não há como desfazer.`,excluido:`Imóvel excluído.`,naoExcluido:`Não foi possível excluir o imóvel.`,comNegocio:`Este imóvel tem reserva, contrato ou venda, e por isso não sai: o histórico do dinheiro aponta para ele. Marque Fora do mercado.`,renovar:`Renovar autorização`,renovarTexto:(e,t)=>x(t,{one:`Renovar a autorização de ${e} por mais 1 dia, a contar de hoje?`,other:`Renovar a autorização de ${e} por mais ${t} dias, a contar de hoje?`}),renovada:`Autorização renovada.`,vencida:`Autorização vencida`,vencendo:`Vence em breve`,aRenovar:e=>x(e,{one:`1 autorização vencida ou vencendo nos próximos 30 dias.`,other:`${e} autorizações vencidas ou vencendo nos próximos 30 dias.`}),vazio:`Nenhum imóvel na carteira`,vazioTexto:`O imóvel é o centro de tudo: dele saem a venda, a locação e a temporada.`,buscar:`Buscar imóvel`,buscarPlaceholder:`Código, título, bairro ou cidade`,situacao:`Situação`,todasSituacoes:`Todas`,contagem:(e,t)=>e===t?x(t,{one:`1 imóvel`,other:`${t} imóveis`}):x(t,{one:`${e} de 1 imóvel`,other:`${e} de ${t} imóveis`}),semResultado:`Nenhum imóvel com esse filtro.`,naoAchado:`Este imóvel não está na carteira.`,voltarACarteira:`Voltar à carteira`,quartosN:e=>x(e,{one:`1 quarto`,other:`${e} quartos`}),suitesN:e=>x(e,{one:`1 suíte`,other:`${e} suítes`}),banheirosN:e=>x(e,{one:`1 banheiro`,other:`${e} banheiros`}),vagasN:e=>x(e,{one:`1 vaga`,other:`${e} vagas`}),hospedesN:e=>x(e,{one:`1 hóspede`,other:`até ${e} hóspedes`}),areaDe:e=>`${xi(e,0,2)} m²`,marA:e=>`${xi(e,0,0)} m do mar`,precoVendaDe:e=>`venda ${e}`,aluguelDe:e=>`aluguel ${e}/mês`,diariaDe:e=>`diária ${e}`,condominioDe:e=>`condomínio ${e}/mês`,iptuDe:e=>`IPTU ${e}/ano`},acessibilidade:{intro:`O Kobi Corretor é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade): o Kobi Corretor foi escrito para ser lido em voz alta, e os avisos são anunciados.`,fonteTexto:`O Kobi Corretor usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela, e é a mesma letra dos PDFs que o app monta. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele faz`,recMapa:`Mapa de ocupação`,recMapaTexto:`Uma linha por imóvel, uma coluna por noite, e a consulta respondida em uma linha`,recTemporada:`Temporada`,recTemporadaTexto:`A diária pelo calendário, o sinal, o check-in e o check-out, o voucher e o repasse`,recLocacao:`Locação anual`,recLocacaoTexto:`A taxa de administração, a garantia, as mensalidades e o reajuste`,recVendas:`Vendas`,recVendasTexto:`Da proposta à escritura, com a comissão dividida com o parceiro`,recCarteira:`Carteira`,recCarteiraTexto:`Os imóveis com a autorização e o prazo, os clientes, o match e as visitas`,privacidadeTitulo:`Os dados não saem do aparelho`,privacidadeTexto:`Clientes e proprietários são dados de outras pessoas, e por isso ficam só aqui: cifrados, sem nuvem, e enviados só quando você manda.`,acessibilidadeTexto:`O Kobi Corretor segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`},backup:{explicacao:`O backup é um arquivo com tudo o que está neste aparelho: os imóveis, as pessoas, as reservas, os contratos, as vendas, as visitas, o financeiro e os ajustes. Guarde o arquivo fora do aparelho e longe de quem não deve ver os dados — ele não é cifrado. Desinstalar o app ou limpar o navegador apaga tudo, e este arquivo é o único caminho de volta.`,restaurarExplicacao:`Escolha um arquivo de backup do Kobi Corretor.`,restaurar:`Restaurar tudo`,restaurarTudoExplicacao:`SUBSTITUI tudo o que está neste aparelho pelo que vier do arquivo, e não há como desfazer — faça um backup do estado atual antes.`,invalido:`Este arquivo não é um backup do Kobi Corretor.`,stores:{}},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{banco:`Não foi possível abrir o banco local.`,naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhum módulo do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`O banco deste aparelho não respondeu. Tentar de novo costuma resolver.`,fonteDoPdf:`O PDF precisa baixar a letra uma vez, com internet. Conecte-se e tente de novo.`},armazenamento:{memoriaInstanciaDupla:`O Kobi Corretor já está aberto em outra janela, e só uma por vez pode usar o armazenamento definitivo. Feche a outra janela e recarregue esta — o que você escrever aqui até lá não será guardado.`,memoriaNavegadorAntigo:`A versão do Safari deste aparelho ainda não tem o armazenamento definitivo. O que você escrever fica num armazenamento de reserva, que funciona, mas é mais frágil.`,apagarTudoTexto:`Isto remove o banco e as preferências guardados neste aparelho, e não há como desfazer. Desinstalar o app não faz esta limpeza — o navegador guarda os dados mesmo sem o atalho.`},atualizacao:{titulo:`Kobi Corretor atualizado`,texto:`Uma versão nova do Kobi Corretor foi baixada.`},mapa:{explicacao:`Uma linha por imóvel de temporada, uma coluna por noite. Toque numa noite livre para abrir a reserva já com a data.`,semTemporada:`Nenhum imóvel de temporada na carteira`,semTemporadaTexto:`Marque a finalidade Temporada na ficha de um imóvel, e ele aparece aqui com as noites do mês.`,irAosImoveis:`Ir aos Imóveis`,mesAnterior:`Mês anterior`,mesSeguinte:`Mês seguinte`,hoje:`Hoje`,imovel:`Imóvel`,livreEm:(e,t)=>`${e}, ${t}: livre. Abrir uma reserva`,ocupadaPor:(e,t,n,r)=>`${e}, ${t}: ${n} (${r}). Abrir a reserva`,contratoEm:(e,t)=>`${e}, ${t}: alugado por contrato anual`,legendaLivre:`Livre`,legendaPre:`Pré-reserva`,legendaConfirmada:`Confirmada`,legendaHospedada:`Hospedada`,legendaContrato:`Contrato anual`,ocupacaoDoMes:(e,t,n)=>`${Si(e,0)} de ocupação no mês: `+x(n,{one:`${t} de 1 noite vendida`,other:`${t} de ${n} noites vendidas`})},consulta:{titulo:`Tem casa livre?`,de:`Entrada`,ate:`Saída`,hospedes:`Hóspedes`,quartos:`Quartos`,diariaMax:`Diária até`,limpar:`Limpar`,dica:`Escolha a entrada e a saída: a resposta sai em uma linha por casa, as livres primeiro.`,semResultado:`Nenhuma casa de temporada atende a esse pedido.`,livres:e=>x(e,{zero:`Nenhuma casa livre`,one:`1 casa livre`,other:`${e} casas livres`}),linhaLivre:(e,t,n,r)=>`${e} livre de ${t} a ${n} (`+x(r,{one:`1 noite`,other:`${r} noites`})+`)`,diariaUnica:e=>`${e} a diária`,diariaFaixa:(e,t)=>`diárias de ${e} a ${t}`,minimoNoites:e=>x(e,{one:`mínimo 1 noite`,other:`mínimo ${e} noites`}),total:e=>`${e} a hospedagem`,ocupada:`Ocupada`,ocupadaPorReserva:(e,t)=>`Reservada de ${e} a ${t}`,ocupadaPorContrato:e=>`Alugada por contrato até ${e}`,semPreco:`Sem diária para alguma das noites: cadastre a temporada ou a diária padrão`,abaixoDoMinimo:e=>x(e,{one:`A temporada pede no mínimo 1 noite`,other:`A temporada pede no mínimo ${e} noites`}),enviarProposta:`Enviar a proposta`,reservar:`Reservar`,propostaAbertura:(e,t)=>`Olá! Sobre o ${e} (${t}):`,propostaPeriodo:(e,t,n)=>`• Livre de ${e} a ${t}, `+x(n,{one:`1 noite`,other:`${n} noites`}),propostaDiaria:e=>`• ${ya(e)}`,propostaTotal:e=>`• Hospedagem: ${e}`,propostaLimpeza:e=>`• Taxa de limpeza: ${e}`,propostaFecho:`Posso reservar para você?`,copiada:`Proposta copiada. Cole na conversa com o cliente.`,semCaminho:`Este aparelho não deixou copiar nem compartilhar a proposta.`},tarifas:{titulo:`Tabela de diárias`,explicacao:`Cada temporada tem o período, a diária e o mínimo de noites. Quando duas se sobrepõem, vale a mais curta: o Réveillon dentro da alta. Mudar a tabela não muda reserva já feita.`,vazio:e=>e===``?`Sem temporada nem diária padrão: a consulta não tem preço para este imóvel.`:`Sem temporada: toda noite vale a diária padrão, ${e}.`,nova:`Nova temporada`,editar:`Editar temporada`,nome:`Nome`,nomePlaceholder:`Alta, Réveillon, Carnaval`,inicio:`Primeira noite`,fim:`Última noite`,diaria:`Diária`,minimoNoites:`Mínimo de noites`,linha:(e,t,n,r)=>`${e} a ${t} · ${n} · `+x(r,{one:`mínimo 1 noite`,other:`mínimo ${r} noites`}),semNome:`Dê um nome à temporada.`,semPeriodo:`A última noite não pode vir antes da primeira.`,semDiaria:`Escreva a diária da temporada.`,salva:`Temporada salva.`,naoSalva:`A temporada não foi gravada.`,excluirTitulo:`Excluir a temporada?`,excluirTexto:e=>`A temporada ${e} sai da tabela. As reservas já feitas guardam as diárias delas.`,excluida:`Temporada excluída.`,naoExcluida:`A temporada não foi excluída.`},statusReserva:{pre:`Pré-reserva`,confirmada:`Confirmada`,hospedada:`Hospedada`,concluida:`Concluída`,cancelada:`Cancelada`},reservas:{nova:`Nova reserva`,vazio:`Nenhuma reserva ainda`,vazioTexto:`A reserva nasce aqui ou de um toque numa noite livre do Mapa de ocupação, com a conta na tela antes de gravar.`,abrirMapa:`Abrir o mapa`,aChegar:`A chegar`,hospedadas:`Hospedadas agora`,encerradas:`Concluídas e canceladas`,semMovimento:`Nenhuma entrada nem saída nos próximos sete dias.`,movimentos:`Próximos sete dias`,entra:(e,t)=>`Entra ${e} · ${t}`,sai:(e,t)=>`Sai ${e} · ${t}`,naoAchada:`Esta reserva não existe mais.`,voltarATemporada:`Voltar à Temporada`,imovel:`Imóvel`,escolhaImovel:`Escolha o imóvel`,semImoveis:`Nenhum imóvel de temporada na carteira.`,hospede:`Hóspede`,escolhaHospede:`Escolha o hóspede`,hospedeNovo:`Hóspede novo`,hospedeNome:`Nome do hóspede`,hospedeTelefone:`Telefone do hóspede`,checkin:`Entrada`,checkout:`Saída`,hospedes:`Hóspedes`,taxaLimpeza:`Taxa de limpeza`,desconto:`Desconto`,caucao:`Caução`,caucaoAjuda:`Devolvida na saída; não entra na conta.`,sinalPct:`Sinal (%)`,comissaoPct:`Comissão (%)`,comissaoAjuda:`Sobre a hospedagem, não sobre a limpeza.`,origem:`Origem`,origemPlaceholder:`Indicação, anúncio, cliente antigo`,observacoes:`Observações`,secaoEstadia:`A estadia`,secaoDinheiro:`O dinheiro`,simuleDica:`Escolha o imóvel, a entrada e a saída: a conta aparece aqui antes de gravar.`,datasInvalidas:`A saída precisa vir depois da entrada.`,noites:e=>x(e,{one:`1 noite`,other:`${e} noites`}),hospedagem:`Hospedagem`,total:`Total do hóspede`,sinal:`Sinal`,saldo:`Saldo`,comissao:`Sua comissão`,repasse:`Repasse ao proprietário`,margem:`Fica com você`,noitePor:(e,t)=>t===``?e:`${e} (${t})`,minimoExigido:e=>x(e,{one:`A temporada dessas datas pede no mínimo 1 noite.`,other:`A temporada dessas datas pede no mínimo ${e} noites.`}),semPreco:`Alguma noite está sem diária: cadastre a temporada ou a diária padrão do imóvel.`,ocupada:`O imóvel não está livre nessas datas.`,ocupadaPorReserva:(e,t,n)=>`O imóvel já está reservado para ${e}, de ${t} a ${n}.`,ocupadaPorContrato:e=>`O imóvel está alugado por contrato anual até ${e}.`,semHospede:`Escolha o hóspede ou escreva o nome do novo.`,salva:`Reserva aberta como pré-reserva.`,naoSalva:`A reserva não foi gravada.`,alterada:`Reserva salva.`,estadia:`Estadia`,estadiaDe:(e,t,n)=>`${e} a ${t} · `+x(n,{one:`1 noite`,other:`${n} noites`}),contato:`Contato`,origemDe:`Origem`,diarias:`As noites`,diario:`O diário`,lancamentos:`O dinheiro`,lancado:e=>`a receber, vence ${e}`,pago:e=>`recebido em ${e}`,aPagar:e=>`a pagar, vence ${e}`,pagoAo:e=>`pago em ${e}`,naoLancado:`não lançado`,semProprietario:`O imóvel está sem proprietário na ficha: o check-out acontece, mas o repasse não é lançado.`,confirmar:`Confirmar`,confirmarTexto:`O sinal foi acertado? A pré-reserva vira reserva confirmada.`,confirmada:`Reserva confirmada.`,checkinBotao:`Check-in`,checkinTitulo:`Registrar o check-in?`,checkinTexto:e=>`${e} entrou na casa hoje.`,checkinFeito:`Check-in registrado.`,checkoutBotao:`Check-out`,checkoutTitulo:`Registrar o check-out?`,checkoutTexto:(e,t)=>t===``?`${e} saiu da casa hoje.`:`${e} saiu da casa hoje, e o repasse de ${t} ao proprietário entra a pagar.`,checkoutFeito:`Check-out registrado.`,cobrarSinal:`Lançar o sinal`,cobrarSaldo:`Lançar o saldo`,cobrarTexto:(e,t)=>`O ${e} de ${t} entra a receber, no nome do hóspede.`,lancamentoFeito:e=>`${e} lançado a receber.`,jaLancado:`Essa parte já foi lançada.`,nadaACobrar:`Não há valor a lançar.`,receber:`Recebido`,receberTexto:e=>`Dar baixa hoje em: ${e}?`,recebido:`Baixa dada.`,remarcar:`Remarcar`,remarcarDica:`As noites novas valem as diárias delas, e o imóvel precisa estar livre. Só antes do check-in e do saldo lançado.`,remarcada:`Reserva remarcada, com as diárias das novas datas.`,naoRemarcada:`A reserva não foi remarcada.`,saldoJaLancado:`O saldo já foi lançado: não dá mais para remarcar.`,cancelar:`Cancelar a reserva`,cancelarTexto:`O imóvel volta ao mapa. O que já foi lançado continua no Financeiro.`,cancelarMotivo:`Motivo (opcional)`,cancelada:`Reserva cancelada.`,excluirTitulo:`Excluir a reserva?`,excluirTexto:`A reserva some com os lançamentos em aberto dela. Para guardar o histórico, prefira cancelar.`,excluida:`Reserva excluída.`,comBaixa:`Algum lançamento desta reserva já foi baixado: cancele em vez de excluir.`,editar:`Editar a reserva`,editarDica:`As datas mudam pelo Remarcar; o preço das noites ficou congelado ao reservar.`,whatsapp:`WhatsApp`},voucher:{botao:`Voucher`,titulo:`VOUCHER DE HOSPEDAGEM`,imovel:`Imóvel`,endereco:`Endereço`,situacao:`Situação`,noite:`Noite`,qtd:`Qtd.`,preco:`Diária`,subtotal:`Valor`,caucao:e=>`Caução de ${e}, devolvida na saída.`,corretor:(e,t)=>t===``?e:`${e} · CRECI ${t}`,rodape:e=>`Documento emitido pelo Kobi Corretor para ${e}.`,arquivo:e=>`voucher-${e}.pdf`,semNome:`O voucher sai com o seu nome: preencha-o em Ajustes › Você.`,irAosAjustes:`Ir aos Ajustes`,pronto:`Voucher pronto.`,falhou:`O voucher não foi gerado.`},statusLocacao:{ativa:`Ativo`,encerrada:`Encerrado`},garantias:{caucao:`Caução`,fiador:`Fiador`,seguro:`Seguro-fiança`,nenhuma:`Sem garantia`},indices:{IGPM:`IGP-M`,IPCA:`IPCA`,INCC:`INCC`,OUTRO:`Outro índice`},locacoes:{novo:`Novo contrato`,vazio:`Nenhum contrato ainda`,vazioTexto:`O contrato anual gera o aluguel de cada mês sem repetir o mês, com o condomínio e o IPTU quando o contrato os cobra, e o repasse ao proprietário.`,naoAchado:`Este contrato não existe mais.`,voltarALocacao:`Voltar à Locação anual`,resumo:`Em vigor`,resumoDe:(e,t,n)=>x(e,{one:`1 contrato em vigor · aluguéis de ${t} por mês, ${n} de taxa para você`,other:`${e} contratos em vigor · aluguéis de ${t} por mês, ${n} de taxa para você`}),ativos:`Contratos ativos`,encerrados:`Encerrados`,vigencia:(e,t)=>`${e} a ${t}`,pendentes:e=>x(e,{one:`1 aluguel por lançar`,other:`${e} aluguéis por lançar`}),reajusteDevido:`reajuste devido`,vencendo:`vence em breve`,imovel:`Imóvel`,semImoveis:`Nenhum imóvel de locação ativo na carteira.`,inquilino:`Inquilino`,inquilinoNovo:`Inquilino novo`,inquilinoNome:`Nome do inquilino`,inquilinoTelefone:`Telefone do inquilino`,semInquilino:`Escolha o inquilino ou escreva o nome do novo.`,inicio:`Início`,fim:`Fim`,aluguel:`Aluguel`,aluguelAjuda:`Vazio, vale o aluguel da ficha do imóvel.`,diaVencimento:`Dia do vencimento`,taxaAdmin:`Taxa de administração (%)`,taxaAdminAjuda:`Sobre o aluguel, não sobre os encargos.`,condominio:`Cobrar o condomínio junto`,iptu:`Cobrar o IPTU junto (1/12 por mês)`,garantia:`Garantia`,caucao:`Caução`,indice:`Índice do reajuste`,reajusteMeses:`Reajuste a cada (meses)`,observacoes:`Observações`,secaoContrato:`O contrato`,secaoDinheiro:`O dinheiro`,secaoGarantia:`Garantia e reajuste`,editar:`Editar o contrato`,editarDica:`O imóvel, o inquilino, a vigência e o aluguel ficam como no contrato: o aluguel muda pelo reajuste, e a vigência, por um contrato novo.`,datasInvalidas:`O fim precisa vir depois do início.`,salvo:`Contrato aberto.`,alterado:`Contrato salvo.`,naoSalvo:`O contrato não foi gravado.`,ocupadoPorContrato:`O imóvel já tem contrato nesse período.`,ocupadoPorReserva:`O imóvel tem reserva de temporada nesse período.`,contaDoMes:`A conta do mês`,mensalidade:`Mensalidade`,taxa:`Sua taxa`,repasse:`Repasse ao proprietário`,comEncargos:e=>`com ${e}`,secaoPartes:`As partes`,vigenciaRotulo:`Vigência`,contato:`Contato`,proximoReajuste:`Próximo reajuste`,indiceRotulo:`Índice`,garantiaRotulo:`Garantia`,encerradoEm:`Encerrado em`,mensalidades:`Os aluguéis`,semMensalidades:`Nenhum aluguel lançado ainda.`,mensalidadeDe:(e,t)=>`${e} · aluguel de ${t}`,lancadoVence:e=>`a receber, vence ${e}`,recebidoEm:e=>`recebido em ${e}`,semLancamento:`sem lançamento`,gerar:`Lançar os aluguéis`,gerarTitulo:`Lançar os aluguéis pendentes?`,gerarTexto:e=>x(e,{one:`Um mês ficou sem lançamento. Ele entra a receber do inquilino, com o repasse ao proprietário a pagar.`,other:`${e} meses ficaram sem lançamento. Cada um entra a receber do inquilino, com o repasse ao proprietário a pagar.`}),gerados:e=>x(e,{one:`Um aluguel lançado.`,other:`${e} aluguéis lançados.`}),nadaAGerar:`Todos os meses até hoje já estão lançados.`,receber:`Recebido`,receberTexto:e=>`Dar baixa hoje em: ${e}?`,recebido:`Baixa dada.`,semDono:`O imóvel está sem proprietário na ficha: o aluguel é lançado, mas o repasse não.`,reajustes:`Os reajustes`,reajustar:`Reajustar`,reajusteTitulo:`Aplicar o reajuste`,reajusteTexto:e=>`Digite o ${e} que você leu. O aluguel novo vale das próximas mensalidades; as já lançadas ficam como estão.`,reajustePct:`Índice do período (%)`,reajusteConta:(e,t)=>`${e} passa a ${t}.`,reajustado:`Reajuste aplicado.`,reajusteInvalido:`Digite um percentual válido.`,reajusteLinha:(e,t,n,r,i)=>`${e} · ${t} ${n} · de ${r} para ${i}`,semReajustes:`Nenhum reajuste aplicado ainda.`,encerrar:`Encerrar o contrato`,encerrarTexto:`O imóvel volta ao mercado. O que já foi lançado continua no Financeiro.`,encerrarMotivo:`Motivo (opcional)`,encerrado:`Contrato encerrado.`,excluirTitulo:`Excluir o contrato?`,excluirTexto:`O contrato some com os lançamentos em aberto dele. Para guardar o histórico, prefira encerrar.`,excluido:`Contrato excluído.`,comBaixa:`Algum lançamento deste contrato já foi baixado: encerre em vez de excluir.`,diario:`O diário`},statusVenda:{proposta:`Proposta`,aceita:`Aceita`,escriturada:`Escriturada`,perdida:`Perdida`},pagadores:{proprietario:`O proprietário (o vendedor)`,comprador:`O comprador`},vendas:{nova:`Nova proposta`,caminho:`O caminho da proposta`,vazio:`Nenhuma proposta ainda`,vazioTexto:`A proposta guarda o valor e a comissão combinados. Ao escriturar, a comissão entra a receber e a parte do parceiro, a pagar.`,naoAchada:`Esta proposta não existe mais.`,voltarAVendas:`Voltar às Vendas`,naMesa:`Na mesa`,escrituradas:`Escrituradas`,perdidas:`Perdidas`,resumo:(e,t,n)=>x(e,{zero:`Nada na mesa agora.`,one:`1 proposta na mesa · ${t} · ${n} para você se fechar`,other:`${e} propostas na mesa · ${t} · ${n} para você se fechar`}),noAno:e=>`Escrituradas neste ano: ${e} para você.`,imovel:`Imóvel`,semImoveis:`Nenhum imóvel à venda ativo na carteira.`,comprador:`Comprador`,compradorNovo:`Comprador novo`,compradorNome:`Nome do comprador`,compradorTelefone:`Telefone do comprador`,semComprador:`Escolha o comprador ou escreva o nome do novo.`,parceiro:`Parceiro`,semParceiro:`Sem parceiro`,divisao:`Fica com o parceiro (%)`,divisaoAjuda:`Percentual sobre a comissão, nunca sobre o valor do imóvel.`,valor:`Valor da proposta`,valorAjuda:`Vazio, vale o preço da ficha do imóvel.`,comissaoPct:`Comissão (%)`,comissaoDe:`Quem paga a comissão`,sinal:`Sinal`,sinalAjuda:`O que o comprador deixou na proposta; fica registrado, e não vira lançamento.`,observacoes:`Observações`,secaoProposta:`A proposta`,secaoComissao:`A comissão`,simuleDica:`Escolha o imóvel: o valor e a comissão aparecem aqui antes de gravar.`,comissao:`Comissão total`,parteDoParceiro:`Parte do parceiro`,minha:`Fica com você`,salva:`Proposta registrada.`,naoSalva:`A proposta não foi gravada.`,valorInvalido:`Digite o valor da proposta, ou deixe o do imóvel.`,contato:`Contato`,quemPaga:`Quem paga`,motivo:`Motivo da perda`,escrituradaEm:`Escriturada em`,secaoDinheiro:`O dinheiro`,lancado:e=>`a receber, vence ${e}`,aPagar:e=>`a pagar, vence ${e}`,pago:e=>`recebido em ${e}`,pagoAo:e=>`pago em ${e}`,naoLancado:`só entra ao escriturar`,receber:`Recebido`,receberTexto:e=>`Dar baixa hoje em: ${e}?`,recebido:`Baixa dada.`,semDono:`O imóvel está sem proprietário na ficha: escriturar exige quem pague a comissão. Cadastre-o no imóvel ou combine que o comprador paga.`,aceitar:`Marcar como aceita`,aceitarTexto:`O vendedor aceitou a proposta?`,aceitada:`Proposta aceita.`,escriturar:`Escriturar`,escriturarTitulo:`Escriturar a venda?`,escriturarTexto:(e,t)=>t===``?`A comissão de ${e} entra a receber.`:`A comissão de ${e} entra a receber, e a parte do parceiro, ${t}, entra a pagar.`,escriturada:`Venda escriturada.`,semComissao:`A comissão está zerada: confira o valor e o percentual.`,semQuemPague:`Falta quem pague a comissão: o imóvel não tem proprietário na ficha.`,perder:`Perder a proposta`,perderTexto:`A proposta sai da mesa. O motivo ajuda a entender o que não fechou.`,perderMotivo:`Motivo (opcional)`,perdida:`Proposta marcada como perdida.`,reabrir:`Reabrir como proposta`,reaberta:`Proposta reaberta.`,excluirTitulo:`Excluir a proposta?`,excluirTexto:`A proposta some com os lançamentos em aberto dela. Para guardar o histórico, prefira perder.`,excluida:`Proposta excluída.`,comBaixa:`Algum lançamento desta venda já foi baixado: a escritura não se desfaz.`,naoAvancou:`A proposta não mudou.`,diario:`O diário`},statusVisita:{agendada:`Agendada`,realizada:`Feita`,cancelada:`Cancelada`,faltou:`Faltou`},feedbacks:{gostou:`Gostou`,preco:`O preço`,local:`O lugar`,imovel:`O imóvel`,condicoes:`As condições`,outro:`Outro motivo`},clientes:{buscar:`Buscar por nome ou telefone`,contagem:e=>x(e,{zero:`Nenhum cliente`,one:`1 cliente`,other:`${e} clientes`}),nenhumAchado:`Nenhum cliente com esse nome.`,vazio:`Nenhum cliente cadastrado ainda`,vazioTexto:`O cliente é uma pessoa com o papel de cliente. Cadastre-o nas Pessoas e volte: aqui você registra o que ele procura e vê o que a carteira tem para ele.`,irParaPessoas:`Ir às Pessoas`,naoAchado:`Este cliente não existe mais.`,voltarAosClientes:`Voltar aos clientes`,semBusca:`Sem busca registrada`,pausada:`busca pausada`,servem:e=>x(e,{zero:`nada na carteira`,one:`1 imóvel serve`,other:`${e} imóveis servem`}),ateValor:e=>`até ${e}`,contato:`Contato`,secaoBusca:`O que procura`,registrarBusca:`Registrar o que procura`,editarBusca:`Editar a busca`,pausar:`Pausar a busca`,retomar:`Retomar a busca`,pausadaAviso:`A busca está pausada: nada é oferecido a este cliente até você retomá-la.`,buscaPausada:`Busca pausada.`,buscaRetomada:`Busca retomada.`,excluirBusca:`Excluir a busca`,excluirBuscaTitulo:`Excluir a busca?`,excluirBuscaTexto:`A busca some. As visitas do cliente continuam.`,buscaExcluida:`Busca excluída.`,buscaNaoExcluida:`Não foi possível excluir a busca.`,buscaSalva:`Busca salva.`,buscaNaoSalva:`A busca não foi gravada.`,finalidade:`Para quê`,finalidadeAjuda:`Venda, locação anual ou temporada: o preço do teto é o da finalidade.`,tipos:`Tipos de imóvel`,tiposAjuda:`Nenhum marcado serve qualquer tipo.`,quartos:`Quartos, no mínimo`,vagas:`Vagas, no mínimo`,hospedes:`Hóspedes, no mínimo`,precoMax:`Preço até`,precoMaxAjuda:`Venda: o valor. Locação: o aluguel. Temporada: a diária. Vazio, sem teto.`,local:`Bairro ou cidade`,localAjuda:`Como o cliente fala. Vazio serve qualquer lugar.`,comodidades:`Comodidades que quer`,comodidadesAjuda:`Só ordenam: quem tem mais delas vem primeiro.`,observacoes:`Observações`,procuraTipos:`Tipos`,procuraComodidades:`Comodidades`,secaoMatch:`O que a carteira tem para ele`,matchVazio:`Nenhum imóvel da carteira serve a esta busca. Afrouxe o teto ou o lugar, ou espere uma captação.`,semBuscaAtiva:`Registre o que ele procura para ver os imóveis que servem.`,agendar:`Agendar visita`,secaoVisitas:`As visitas dele`,semVisitas:`Nenhuma visita ainda.`,preco:e=>e===``?`sem preço na ficha`:e},visitas:{nova:`Nova visita`,editar:`Editar a visita`,vazio:`Nenhuma visita ainda`,vazioTexto:`Agende a visita do cliente ao imóvel e, depois dela, registre o que ele achou: é o motivo que enche o relatório do proprietário e tira da lista o que ele já recusou.`,semClientes:`Cadastre um cliente nas Pessoas para agendar a visita.`,semImoveis:`Nenhum imóvel ativo na carteira.`,naoAchada:`Esta visita não existe mais.`,resumo:(e,t,n)=>x(e,{zero:`Nada agendado · ${t} feitas neste mês · ${n}% viram proposta`,one:`1 agendada · ${t} feitas neste mês · ${n}% viram proposta`,other:`${e} agendadas · ${t} feitas neste mês · ${n}% viram proposta`}),campeao:e=>`O que mais derruba negócio: ${e}.`,paraFechar:`Para fechar`,paraFecharAjuda:`O dia passou: ela foi ou não foi?`,proximos:`Nos próximos dias`,maisAdiante:`Mais adiante`,feitas:`Já fechadas`,imovel:`Imóvel`,cliente:`Cliente`,quando:`Quando`,observacoes:`Observações`,semData:`Escolha o dia e a hora.`,semImovel:`Escolha o imóvel.`,semCliente:`Escolha o cliente.`,salva:`Visita salva.`,naoSalva:`A visita não foi gravada.`,fechar:`Fechar a visita`,fecharTitulo:`A visita`,aconteceu:`Aconteceu: o que ele achou?`,motivo:`O que ele achou`,semMotivo:`Escolha o que ele achou.`,registrar:`Registrar`,feita:`Visita registrada.`,cancelou:`Cancelou`,faltou:`Faltou`,cancelada:`Visita cancelada.`,faltouAviso:`Falta registrada.`,reagendar:`Reagendar`,naoMudou:`A visita não mudou.`,excluirTitulo:`Excluir a visita?`,excluirTexto:`A visita sai do histórico e do relatório do proprietário.`,excluida:`Visita excluída.`,naoExcluida:`Não foi possível excluir a visita.`,relatorio:`Relatório do proprietário`,relatorioDe:`Relatório de um imóvel`,relatorioSelecione:`Escolha o imóvel`,relatorioVazio:`Nenhum imóvel com visita ainda.`,voltarAsVisitas:`Voltar às Visitas`,totais:(e,t)=>`${x(e,{one:`1 visita`,other:`${e} visitas`})}, ${x(t,{zero:`nenhuma feita`,one:`1 feita`,other:`${t} feitas`})}`,semFeedback:`Nenhuma visita feita ainda: não há o que relatar.`,compartilhar:`Compartilhar com o proprietário`,copiado:`Relatório copiado. Cole na conversa com o proprietário.`,semCaminho:`Este aparelho não deixou copiar nem compartilhar o relatório.`,texto:(e,t,n,r)=>[`Relatório de visitas — ${t}`,n,...r.length===0?[]:[`O que os clientes disseram:`,...r],...e===``?[]:[``,e]].join(`
`),linhaDoMotivo:(e,t)=>`• ${e}: ${t}`},painel:{minhaComissaoAno:`Sua comissão no ano`,naMesa:`Na mesa, se tudo fechar`,taxaMensal:`Taxa de administração por mês`,comissaoTemporada:`Comissão da temporada no mês`,ocupacao:`Ocupação no mês`,diariaMedia:`Diária média no mês`,conversao:`Visitas que viram proposta`,visitasPendentes:`Visitas para fechar`,cobrancas:`O que vai virar problema`,nadaCobrando:`Nada cobrando: nenhuma autorização vencendo, aluguel por lançar, reajuste devido nem visita sem retorno.`,autorizacoesVencidas:(e,t)=>x(e,{one:`A autorização de ${t} venceu: você acha que tem o imóvel e não tem mais.`,other:`As autorizações de ${t} venceram: você acha que tem esses imóveis e não tem mais.`}),autorizacoesVencendo:(e,t)=>x(e,{one:`A autorização de ${t} vence nos próximos 30 dias.`,other:`As autorizações de ${t} vencem nos próximos 30 dias.`}),mensalidadesPendentes:e=>x(e,{one:`1 aluguel por lançar nos contratos ativos.`,other:`${e} aluguéis por lançar nos contratos ativos.`}),reajusteDevido:(e,t)=>`${e}: o reajuste do aluguel era para ${t}.`,contratosVencendo:e=>x(e,{one:`1 contrato acaba nos próximos 60 dias: renovar ou devolver a casa ao mercado.`,other:`${e} contratos acabam nos próximos 60 dias: renovar ou devolver as casas ao mercado.`}),visitasSemRetorno:e=>x(e,{one:`1 visita passou do dia sem fechar: ela foi ou não foi?`,other:`${e} visitas passaram do dia sem fechar: elas foram ou não foram?`}),abrirVisitas:`Ir às Visitas`,abrirLocacoes:`Ir à Locação`,abrirImoveis:`Ir aos Imóveis`,sazonalidade:`As noites vendidas, mês a mês`,sazonalidadeAjuda:`Os últimos doze meses: de onde vem o verão.`,semTemporada:`Nenhuma reserva ainda.`,noites:e=>x(e,{zero:`sem noites`,one:`1 noite`,other:`${e} noites`}),porQueNaoCompraram:`Por que não compraram`,porQueDica:`O motivo que mais aparece é o argumento para baixar o preço, ou para mudar o cliente.`,semVisitas:`Nenhuma visita feita ainda.`,parcerias:`Parcerias`,semParcerias:`Nenhuma venda escriturada com parceiro.`,parceriaLinha:(e,t,n)=>`${x(e,{one:`1 venda`,other:`${e} vendas`})} · ficou com você ${t} · com ele ${n}`,semana:`A semana`,semanaVazia:`Nada marcado para os próximos sete dias.`,entrada:e=>`Entrada em ${e}`,saida:e=>`Saída de ${e}`,visita:(e,t)=>`Visita de ${e} a ${t}`},financeiro:{novo:`Novo lançamento`,vazio:`Nada lançado ainda`,vazioTexto:`O sinal, o aluguel, o repasse e a comissão aparecem aqui quando o negócio os gera. O que não vem de negócio nenhum, como a placa ou o anúncio, você lança à mão.`,aReceber:`A receber`,aPagar:`A pagar`,baixados:`Já baixados`,totalAReceber:e=>`${e} a receber`,totalAPagar:e=>`${e} a pagar`,nada:`Nada em aberto.`,vence:e=>`vence ${e}`,atrasado:e=>x(e,{one:`atrasado 1 dia`,other:`atrasado ${e} dias`}),baixadoEm:e=>`baixado em ${e}`,deQuem:e=>`de ${e}`,paraQuem:e=>`para ${e}`,origem:{reserva:`Temporada`,locacao:`Locação`,venda:`Venda`,avulso:`Avulso`},oque:{sinal:`Sinal`,saldo:`Saldo`,comissao:`Comissão`,mensalidade:`Aluguel`,repasse:`Repasse`,parceiro:`Parceiro`,avulso:`Avulso`},baixar:`Dar baixa`,baixarReceber:`Recebido`,baixarPagar:`Pago`,baixarTitulo:`Dar baixa?`,baixarTexto:(e,t)=>`Dar baixa hoje em ${e}, de ${t}?`,baixada:`Baixa dada.`,reabrir:`Desfazer a baixa`,reaberta:`Baixa desfeita.`,excluirTitulo:`Excluir o lançamento?`,excluirTexto:`Só sai o que está em aberto. O lançamento de um negócio pode ser gerado de novo pela ficha dele.`,excluido:`Lançamento excluído.`,naoExcluido:`O lançamento não foi excluído.`,naoSalvo:`O lançamento não foi gravado.`,abrirNegocio:`Abrir o negócio`,avulsoTitulo:`Lançamento avulso`,sentido:`É`,sentidoReceber:`A receber`,sentidoPagar:`A pagar`,pessoa:`Pessoa`,semPessoa:`Ninguém do cadastro`,descricao:`Descrição`,valor:`Valor`,vencimento:`Vencimento`,avulsoIncompleto:`Escreva a descrição, o valor e o vencimento.`,avulsoLancado:`Lançamento criado.`},recibo:{botao:`Recibo`,titulo:`RECIBO`,tituloPagamento:`COMPROVANTE DE PAGAMENTO`,recebiDe:`Recebi de`,pagoA:`Pago a`,documento:`CPF ou CNPJ`,referente:`Referente a`,dataDaBaixa:`Data`,formaPix:`Chave PIX`,descricao:`Descrição`,qtd:`Qtd.`,preco:`Valor`,subtotal:`Total`,total:`Total`,ninguem:`—`,corretor:(e,t)=>t===``?e:`${e} · CRECI ${t}`,rodape:e=>`Documento emitido pelo Kobi Corretor para ${e}.`,arquivo:e=>`recibo-${e}.pdf`,semNome:`O recibo sai com o seu nome: preencha-o em Ajustes › Você.`,irAosAjustes:`Ir aos Ajustes`,pronto:`Recibo pronto.`,falhou:`O recibo não foi gerado.`},lancamentos:{sinal:(e,t,n)=>`Sinal de ${Si(n,2)} da reserva — ${e} ${t}`.trim(),saldo:(e,t,n)=>`Saldo da hospedagem — ${e}, de ${Ei(t)} a ${Ei(n)}`,repasseDaReserva:(e,t,n)=>`Repasse ao proprietário — ${e}, hospedagem de ${Ei(t)} a ${Ei(n)}`,mensalidade:(e,t,n)=>n.length===0?`Aluguel ${t} — ${e}`:`Aluguel ${t} — ${e}, com ${n.join(` e `)}`,repasseDoAluguel:(e,t)=>`Repasse ao proprietário — ${e}, aluguel de ${t}`,comissao:(e,t)=>`Comissão de corretagem (${Si(t,2)}) — ${e}`,parceiro:(e,t)=>`Divisão de comissão com ${e} — ${t}`},encargos:{condominio:`condomínio`,iptu:`IPTU (1/12)`},eventos:{reservaCriada:(e,t)=>`Reserva aberta de ${Ei(e)} a ${Ei(t)}.`,remarcada:(e,t,n,r)=>`Remarcada: de ${Ei(e)}–${Ei(t)} para ${Ei(n)}–${Ei(r)}, com as diárias das novas datas.`,confirmada:`Sinal acertado: reserva confirmada.`,checkin:e=>`Check-in em ${Ei(e)}.`,checkout:e=>`Check-out em ${Ei(e)}.`,checkoutComRepasse:(e,t)=>`Check-out em ${Ei(e)}. Repasse de ${wi(t)} ao proprietário lançado a pagar.`,cancelada:e=>e===``?`Reserva cancelada.`:`Reserva cancelada: ${e}.`,sinalLancado:e=>`Sinal de ${wi(e)} lançado a receber.`,saldoLancado:e=>`Saldo de ${wi(e)} lançado a receber.`,contratoAberto:(e,t)=>`Contrato aberto, de ${Ei(e)} a ${Ei(t)}.`,contratoEncerrado:e=>e===``?`Contrato encerrado.`:`Contrato encerrado: ${e}.`,mensalidadeGerada:(e,t)=>`Aluguel de ${e} lançado a receber: ${wi(t)}.`,reajustado:(e,t,n,r)=>`Reajuste pelo ${e} de ${Si(t,2)}: de ${wi(n)} para ${wi(r)}.`,propostaFeita:`Proposta registrada.`,propostaAceita:`Proposta aceita pelo vendedor.`,propostaReaberta:`Proposta reaberta.`,propostaPerdida:e=>e===``?`Proposta perdida.`:`Proposta perdida: ${e}.`,escriturada:e=>`Escriturada. Comissão de ${wi(e)} lançada a receber.`},recursos:{}},Sa=`corretor_idioma`,C=pa(Fr,xa);Dt(()=>C);function Ca(){return da}function wa(){ma(da,Sa)}var Ta=[{id:`mapa`,get rotulo(){return C.modulos.mapa},icone:`calendar-month`,cor:`#0d6efd`},{id:`temporada`,get rotulo(){return C.modulos.temporada},icone:`beach`,cor:`#0ca678`},{id:`locacao`,get rotulo(){return C.modulos.locacao},icone:`file-text`,cor:`#7048e8`},{id:`vendas`,get rotulo(){return C.modulos.vendas},icone:`key`,cor:`#e8590c`},{id:`imoveis`,get rotulo(){return C.modulos.imoveis},icone:`building-community`,cor:`#1971c2`},{id:`clientes`,get rotulo(){return C.modulos.clientes},icone:`user-search`,cor:`#2f9e44`},{id:`visitas`,get rotulo(){return C.modulos.visitas},icone:`door-enter`,cor:`#f08c00`},{id:`pessoas`,get rotulo(){return C.modulos.pessoas},icone:`users`,cor:`#c2255c`},{id:`financeiro`,get rotulo(){return C.modulos.financeiro},icone:`cash`,cor:`#2b8a3e`},{id:`painel`,get rotulo(){return C.modulos.painel},icone:`chart-bar`,cor:`#5f3dc4`},{id:`ajustes`,get rotulo(){return C.modulos.ajustes},icone:`adjustments`,cor:`#dc3545`},{id:`tutorial`,get rotulo(){return C.modulos.tutorial},icone:`help-circle`,cor:`#0ca678`},{id:`sobre`,get rotulo(){return C.modulos.sobre},icone:`info-circle`,cor:`#6c757d`}],Ea=[{id:`negocios`,get titulo(){return C.secoes.negocios},itens:[{tipo:`modulo`,id:`mapa`},{tipo:`modulo`,id:`temporada`},{tipo:`modulo`,id:`locacao`},{tipo:`modulo`,id:`vendas`}]},{id:`carteira`,get titulo(){return C.secoes.carteira},itens:[{tipo:`modulo`,id:`imoveis`},{tipo:`modulo`,id:`clientes`},{tipo:`modulo`,id:`visitas`},{tipo:`modulo`,id:`pessoas`}]},{id:`escritorio`,get titulo(){return C.secoes.escritorio},itens:[{tipo:`modulo`,id:`financeiro`},{tipo:`modulo`,id:`painel`}]},{id:`aplicativo`,get titulo(){return C.secoes.aplicativo},itens:[{tipo:`modulo`,id:`ajustes`},{tipo:`modulo`,id:`tutorial`},{tipo:`modulo`,id:`sobre`}]}],Da=new Map(Ta.map(e=>[e.id,e]));function Oa(e){return Da.get(e)}function ka(){return Ea.flatMap(e=>e.itens)}function Aa(e){return t.features[e]===!0}var ja={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function Ma(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,ja[e]),n.append(r,...t),document.body.append(n),n}function Na(e,t=`success`,n){let r=Ma(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function Pa(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),Ma(`primary`,n,` ${e.texto} `,r).toast()}var Fa=`false`,Ia=`false`,La=Fa===`true`,Ra=Ia===`true`;function za(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,La||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await ua(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!Ra){if(La)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}function Ba(){let e=za({onNeedRefresh(){Pa(C.atualizacao,()=>{e(!0)})}})}var Va=`chave-do-aparelho`,Ha=`chave-protegida`,Ua=6e5,Wa=32,Ga=class extends Error{constructor(){super(`a senha não confere`),this.name=`SenhaErrada`}};function Ka(e){return e instanceof Uint8Array||e instanceof ArrayBuffer?new Uint8Array(e):null}async function qa(e,t,n){let r=await crypto.subtle.importKey(`raw`,new TextEncoder().encode(e),`PBKDF2`,!1,[`deriveKey`]);return crypto.subtle.deriveKey({name:`PBKDF2`,hash:`SHA-256`,salt:t.slice(),iterations:n},r,{name:`AES-GCM`,length:256},!1,[`encrypt`,`decrypt`])}async function Ja(e,t){let n=crypto.getRandomValues(new Uint8Array(16)),r=crypto.getRandomValues(new Uint8Array(12)),i=await qa(t,n,Ua);return{versao:1,iteracoes:Ua,sal:n,iv:r,cifrada:new Uint8Array(await crypto.subtle.encrypt({name:`AES-GCM`,iv:r},i,e.slice()))}}function Ya(e){async function t(){let t=await e.ler(Ha);if(t==null)return null;let n=Ka(t.sal),r=Ka(t.iv),i=Ka(t.cifrada);if(n===null||r===null||i===null||typeof t.iteracoes!=`number`)throw Error(`a chave protegida deste aparelho está ilegível`);return{versao:1,iteracoes:t.iteracoes,sal:n,iv:r,cifrada:i}}async function n(){return await t()!==null}async function r(n){if(n.length<6)throw Error(`a senha tem menos de 6 caracteres`);if(await t()!==null)throw Error(`este aparelho já tem senha`);let r=await e.ler(Va),i=Ka(r);if(r!=null&&(i===null||i.byteLength!==Wa))throw Error(`a chave deste aparelho não tem o tamanho certo`);let a=i??crypto.getRandomValues(new Uint8Array(Wa));return await e.gravar(Ha,await Ja(a,n)),i!==null&&await e.apagar(Va),a}async function i(e){let n=await t();if(n===null)throw Error(`este aparelho ainda não tem senha`);let r=await qa(e,n.sal,n.iteracoes),i;try{i=new Uint8Array(await crypto.subtle.decrypt({name:`AES-GCM`,iv:n.iv.slice()},r,n.cifrada.slice()))}catch{throw new Ga}if(i.byteLength!==Wa)throw Error(`a chave protegida deste aparelho não tem o tamanho certo`);return i}async function a(t,n){if(n.length<6)throw Error(`a senha tem menos de 6 caracteres`);let r=await i(t);await e.gravar(Ha,await Ja(r,n))}return{temSenha:n,criarSenha:r,abrirComSenha:i,trocarSenha:a}}var Xa=`kv`;function Za(e){let t,n=()=>{t??=new Promise((t,n)=>{let r=indexedDB.open(e,1);r.onupgradeneeded=()=>r.result.createObjectStore(Xa),r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error??Error(`IndexedDB não abriu`))});let n=t;return n.catch(()=>{t===n&&(t=void 0)}),t};return{async ler(e){let t=await n();return new Promise((n,r)=>{let i=t.transaction(Xa,`readonly`).objectStore(Xa).get(e);i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error??Error(`leitura do IndexedDB falhou`))})},async gravar(e,t){let r=await n();return new Promise((n,i)=>{let a=r.transaction(Xa,`readwrite`);a.objectStore(Xa).put(t,e),a.oncomplete=()=>n(),a.onerror=()=>i(a.error??Error(`gravação no IndexedDB falhou`))})},async apagar(e){let t=await n();return new Promise((n,r)=>{let i=t.transaction(Xa,`readwrite`);i.objectStore(Xa).delete(e),i.oncomplete=()=>n(),i.onerror=()=>r(i.error??Error(`exclusão no IndexedDB falhou`))})},async fechar(){t!==void 0&&((await t.catch(()=>void 0))?.close(),t=void 0)}}}var Qa=Za(`corretor_fallback`),$a=Ya(Qa);function eo(e){return new Promise(t=>setTimeout(t,e))}var to=10,no=100,ro=`workbox-expiration`,io=`cache-entries`;function ao(e,t){return t.startsWith(`${e}_`)||t.startsWith(`${e}-`)}function oo(){return new URL(`./`,location.href).href}function so(e,t){return n=>ao(e,n)||n.endsWith(`-${t}`)}async function co(e){let t=await navigator.storage?.getDirectory?.();if(t!==void 0){for(let n=0;n<to;n++){let n=[];for await(let r of t.keys())ao(e,r)&&n.push(r);if(n.length===0)return;let r=!1;for(let e of n)try{await t.removeEntry(e,{recursive:!0})}catch{r=!0}if(!r)return;await eo(no)}throw Error(`o OPFS do app não saiu`)}}async function lo(e,t){let n=await navigator.serviceWorker?.getRegistrations?.()??[];await Promise.all(n.filter(({scope:e})=>e===t).map(e=>e.unregister()));let r=so(e,t),i=await globalThis.caches?.keys?.()??[];await Promise.all(i.filter(r).map(e=>caches.delete(e)))}function uo(e){return new Promise(t=>{let n=indexedDB.deleteDatabase(e);n.onsuccess=()=>t(!0),n.onerror=()=>t(!1),n.onblocked=()=>t(!1)})}async function fo(e){for(let t=0;t<to;t++){let t=(await indexedDB.databases?.()??[]).map(({name:e})=>e).filter(t=>t!==void 0&&ao(e,t));if(t.length===0||(await Promise.all(t.map(uo))).every(Boolean))return;await eo(no)}throw Error(`o IndexedDB do app não saiu`)}function po(e){return new Promise(t=>{let n=indexedDB.open(e);n.onupgradeneeded=()=>n.transaction?.abort(),n.onsuccess=()=>{let e=n.result;e.onversionchange=()=>e.close(),t(e)},n.onerror=()=>t(null)})}async function mo(e){if(!(await indexedDB.databases?.()??[]).some(({name:e})=>e===ro))return 0;let t=await po(ro);if(t===null)return 0;try{return t.objectStoreNames.contains(io)?await new Promise((n,r)=>{let i=0,a=t.transaction(io,`readwrite`),o=a.objectStore(io).openCursor();o.onsuccess=()=>{let t=o.result;if(t===null)return;let{cacheName:n}=t.value;typeof n==`string`&&e(n)&&(t.delete(),i+=1),t.continue()},a.oncomplete=()=>n(i),a.onerror=()=>r(a.error??Error(`as datas do cache não saíram`)),a.onabort=()=>r(a.error??Error(`as datas do cache não saíram`))}):0}finally{t.close()}}async function ho(e,t){let n=so(e,t);for(let e=0;e<to;e++){await eo(no);let e=(await globalThis.caches?.keys?.()??[]).filter(n);await Promise.all(e.map(e=>caches.delete(e)));let t=await mo(n);if(e.length===0&&t===0)return}}function go(e,t){let n=[];for(let r=0;r<e.length;r+=1){let i=e.key(r);i!==null&&ao(t,i)&&n.push(i)}for(let t of n)e.removeItem(t)}async function _o({app:e,fechar:t}){let n=oo(),r=[t,()=>co(e),()=>lo(e,n),()=>fo(e),()=>mo(so(e,n)),()=>go(localStorage,e),()=>go(sessionStorage,e),()=>ho(e,n)],i=[];for(let e of r)try{await e()}catch(e){i.push(e)}if(i.length>0)throw AggregateError(i,`parte do ${e} ficou no aparelho`)}function vo({novoWorker:e,antesDeGravar:t}){let n,r=0,i=new Map,a,o=!1;function s(){if(o)throw Error(`o banco foi fechado`);return n===void 0&&(n=e(),n.addEventListener(`error`,e=>{let t=Error(`worker do banco falhou: ${e.message}`);for(let e of i.values())e.rejeitar(t);i.clear()})),n}let c=!1;function l(){c||(c=!0,document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&n!==void 0&&f({op:`otimizar`}).catch(()=>void 0)}))}function u(e){return a??=new Promise((t,n)=>{l();let r=s();if(r.addEventListener(`error`,e=>{n(Error(`o worker do banco não subiu: ${e.message||`o script não carregou`}`))},{once:!0}),r.addEventListener(`message`,e=>{let r=e.data;if(`tipo`in r){r.tipo===`pronto`?t({versaoSqlite:r.versaoSqlite,persistente:r.persistente,cifrado:r.cifrado,...r.motivo===void 0?{}:{motivo:r.motivo}}):n(Error(r.erro));return}let a=i.get(r.seq);a!==void 0&&(i.delete(r.seq),r.ok?a.resolver(r.valor):a.rejeitar(Error(r.erro)))}),e===null)return;let a={tipo:`abrir`,chave:e};r.postMessage(a)})}function d(){o=!0,n?.terminate(),n=void 0,a=void 0;let e=Error(`o banco foi fechado`);for(let t of i.values())t.rejeitar(e);i.clear()}function f(e){return new Promise((t,n)=>{let a=s(),o=++r;i.set(o,{resolver:t,rejeitar:n});let c={seq:o,operacao:e};a.postMessage(c)})}function p(e){return{async todos(){return await f({op:`todos`,store:e})},async obter(t){return await f({op:`obter`,store:e,id:t})},async contar(){return Number(await f({op:`contar`,store:e}))},async salvar(n){return t?.(e),Number(await f({op:`salvar`,store:e,registro:n}))},async excluir(n){t?.(e),await f({op:`excluir`,store:e,id:n})},async substituirTudo(n){t?.(e),await f({op:`substituirTudo`,store:e,registros:n})}}}async function ee(e){return t?.(...e.map(e=>e.store)),(await f({op:`salvarLote`,itens:e})).map(Number)}async function te(e){await f({op:`restaurar`,stores:e})}async function ne(e,t=[]){return await f({op:`consulta`,nome:e,parametros:t})}return{abrirBanco:u,fecharBanco:d,repositorio:p,salvarLote:ee,restaurarStores:te,consultar:ne}}var yo=`config`,bo=3e3,xo=!1,So=0,Co,wo=class extends Error{constructor(){super(`modo leitura`),this.name=`ModoLeitura`}};function To(e){xo=e}function Eo(e){Co=e}function Do(...e){if(xo&&!e.every(e=>e===yo))throw So=Date.now(),Co?.(),new wo}function Oo(e=Date.now()){return So!==0&&e-So<bo}var{abrirBanco:ko,fecharBanco:Ao,repositorio:jo,salvarLote:Mo,restaurarStores:No}=vo({novoWorker:()=>new Worker(new URL(new URL(`worker-hxbnvNLl.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),antesDeGravar:Do});function Po(){return _o({app:`corretor`,fechar:async()=>{Ao(),await Qa.fechar()}})}var w=e=>e??h;function Fo(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}function Io({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){function s(){let n=e();return m`
      <footer class="rodape">
        <kk-signature>
          <nav class="rodape__links">
            <button class="rodape__link" @click=${()=>St(`sobre/termos`)}>${n.rodape.termos}</button>
            <button class="rodape__link" @click=${()=>St(`sobre/privacidade`)}>
              ${n.rodape.privacidade}
            </button>
            <a class="rodape__link" href=${`mailto:${n.sobre.email}?subject=${encodeURIComponent(t)}`}>
              ${n.rodape.contato}
            </a>
          </nav>
          ${r===``?h:m`<span>${n.rodape.direitos(r)}</span>`}
        </kk-signature>
      </footer>
    `}return(t,r,c)=>{let l=e(),u=i.temaAtual()===`escuro`,d=n();return m`
      <a class="pular" href="#conteudo" @click=${Fo}>${l.acoes.pularParaConteudo}</a>

      <header class="barra">
        ${t.voltarPara===void 0?m`<img class="barra__logo" src=${d.src} alt="" width="30" height=${w(d.altura)} />`:m`
              <kk-icon-button
                name="arrow-left"
                label=${l.acoes.voltar}
                @click=${()=>{t.aoVoltar?.()!==!0&&St(t.voltarPara??`home`)}}
              ></kk-icon-button>
            `}

        <h1 class="barra__titulo">${l.app.nome}</h1>

        <div class="barra__acoes">
          ${t.acoes??h}
          ${a?.()??h}
          <kk-icon-button
            name=${u?`sun`:`moon`}
            label=${l.acoes.tema}
            @click=${()=>{i.alternarTema(),c()}}
          ></kk-icon-button>
        </div>
      </header>

      ${o?.()??h}

      <main class="conteudo" id="conteudo" tabindex="-1">
        ${t.capaPropria===!0||t.titulo===l.app.nome?h:m`<h2 class="conteudo__titulo">${t.titulo}</h2>`}
        ${r}
      </main>

      ${s()}
    `}}function Lo(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e+=1)n[e]=t.charCodeAt(e);return n}function Ro(e){return Lo(e.replaceAll(`-`,`+`).replaceAll(`_`,`/`))}var zo={name:`Ed25519`};async function Bo(e){return crypto.subtle.importKey(`raw`,Lo(e),zo,!1,[`verify`])}async function Vo(e,t){try{let[n,r,i]=e.trim().split(`.`);if(n===void 0||r===void 0||i!==void 0)return null;let a=Ro(n),o=await Bo(t);return await crypto.subtle.verify(zo,o,Ro(r),a)?Ho(JSON.parse(new TextDecoder().decode(a))):null}catch{return null}}function Ho(e){if(typeof e!=`object`||!e)return null;let t=e,n=e=>typeof e==`string`?e:``,r=e=>{let t=Number(e??0);return Number.isFinite(t)&&t>0?Math.trunc(t):0},i=n(t.produto);return i===``?null:{cliente:n(t.cliente),email:n(t.email),produto:i,tipo:n(t.tipo),emitida_em:r(t.emitida_em),expira_em:r(t.expira_em)}}async function Uo(e,t,n=Date.now()){if(e===void 0||e.trim()===``)return{situacao:`ausente`};if(t.trim()===``)return{situacao:`invalida`};let r=await Vo(e,t);return r===null?{situacao:`invalida`}:{situacao:r.expira_em>0&&r.expira_em<=n?`expirada`:`ativa`,payload:r}}function Wo(e,t=Date.now()){return e.expira_em<=0?null:Math.ceil((e.expira_em-t)/864e5)}var Go=`EpWVg6diZ29yClganDu5lNWvaBQIzolEL81zwSRffDo=`,Ko=jo(`config`),qo={situacao:`ausente`};async function Jo(){let[e]=await Ko.todos(),t=e?.licenca;return typeof t==`string`?t:``}async function Yo(e){let[t]=await Ko.todos();await Ko.salvar({...t===void 0?{}:{id:t.id},licenca:e})}async function Xo(e,t=Date.now()){let n=await Uo(e,Go,t);return n.payload!==void 0&&n.payload.produto!==`kobi-corretor`?{situacao:`invalida`}:n}function Zo(e){return qo=e,To(e.situacao!==`ativa`),e}async function Qo(){return Zo(await Xo(await Jo()))}function $o(e=Date.now()){let{payload:t}=qo;return qo.situacao===`ativa`&&t!==void 0&&t.expira_em>0&&t.expira_em<=e?Zo({situacao:`expirada`,payload:t}):qo}async function es(e){let t=e.trim(),n=await Xo(t);return n.situacao===`ativa`?(await Yo(t),Zo(n)):n}function ts(e=Date.now()){let{situacao:t,payload:n}=$o(e);if(t!==`ativa`||n===void 0)return null;let r=Wo(n,e);return r!==null&&r<=30?r:null}var ns=`#ffffff`,rs=`#0f1115`;function is(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?rs:ns);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}var{temaAtual:as,aplicarTema:os,alternarTema:ss}=is(`corretor_tema`);function cs(){let{situacao:e}=$o();if(e===`ativa`||location.hash===`#/sobre/ativacao`)return or;let t=e===`expirada`?C.licenca.leituraExpirada:e===`invalida`?C.licenca.leituraInvalida:C.licenca.leituraAusente;return ir`
    <div class="faixa-leitura" role="status">
      <kk-icon name="lock"></kk-icon>
      <span class="faixa-leitura__texto"><strong>${C.licenca.leituraTitulo}.</strong> ${t}</span>
      <kk-button size="small" variant="primary" @click=${()=>St(`sobre/ativacao`)}>
        ${C.licenca.leituraAtivar}
      </kk-button>
    </div>
  `}var ls=Io({frases:()=>C,marca:`Kobi Corretor`,logo:()=>({src:`./icons/kobi-corretor.svg`}),ano:{projetos:{loja:{versao:`2.0.17`,build:`2026-12-12T19:07:04.361Z`},bioma:{versao:`2.0.0`,build:`2026-12-12T22:01:27.041Z`},admin:{versao:`2.0.21`,build:`2026-12-12T22:01:27.041Z`},note:{versao:`2.0.13`,build:`2026-12-12T21:57:31.053Z`},ui:{versao:`2.0.48`,build:`2026-12-12T21:52:29.290Z`},dev:{versao:`2.0.35`,build:`2026-12-12T15:21:20.929Z`},corretor:{versao:`2.0.14`,build:`2026-12-12T18:58:59.160Z`},gota:{versao:`0.1.10`,build:`2026-12-12T18:59:16.934Z`},jogos:{versao:`2.0.15`,build:`2026-12-12T18:59:35.561Z`},org:{versao:`2.0.12`,build:`2026-12-12T22:01:00.121Z`},vendas:{versao:`2.0.14`,build:`2026-12-12T19:00:26.826Z`},sql:{versao:`3.54.1`,build:`2026-12-11T19:31:41.408Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.21`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.14`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.35`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.10`,caminho:`apps/gota`},{nome:`@kobi/jogos`,versao:`2.0.15`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.17`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.13`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.12`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.14`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.48`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150740,testes:61},admin:{arquivos:86,linhas:25778,testes:12},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1622,testes:1},jogos:{arquivos:99,linhas:13023,testes:16},dev:{arquivos:44,linhas:13080,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:167,linhas:52532,testes:77}},atividade:{loja:[0,0,0,0,0,0,71,74,84,73,8,23],admin:[21,26,27,17,17,13,17,13,10,31,14,23],note:[33,29,53,23,6,4,9,7,4,42,9,25],org:[0,0,74,8,1,2,8,8,4,47,6,31],corretor:[0,0,0,0,0,0,0,0,18,44,5,31],gota:[0,0,0,0,0,0,0,0,0,14,18,29],vendas:[0,0,0,0,0,5,11,9,7,20,7,13],jogos:[0,0,0,0,0,0,0,0,0,0,0,43],dev:[10,19,18,17,21,23,33,24,21,44,14,23],ui:[15,17,36,11,7,4,16,19,13,52,5,34],bioma:[20,22,53,17,28,17,34,31,41,90,28,59]}}.projetos.corretor?.build.slice(0,4)??``,tema:{temaAtual:as,alternarTema:ss},faixa:cs});function us(e,t){return e.filter(e=>!t.has(e.id))}function ds({chave:e,recursos:t,textoDe:n,frases:r}){let i=!1;function a(){try{let t=JSON.parse(localStorage.getItem(e)??`[]`);return new Set(Array.isArray(t)?t.filter(e=>typeof e==`string`):[])}catch{return new Set}}function o(n){try{localStorage.setItem(e,JSON.stringify(t.map(e=>e.id).filter(e=>n.has(e))))}catch{}}function s(e,t,n){return m`
      <li class="novidades__recurso">
        <strong>${t.titulo}</strong>
        <p>${t.texto}</p>
        ${e.rota===void 0?h:m`
              <kk-button size="small" @click=${()=>n(e.rota)}>
                ${r().abrir}
                <kk-icon slot="suffix" name="arrow-right"></kk-icon>
              </kk-button>
            `}
      </li>
    `}async function c(){if(i)return!0;let e=us(t,a()).filter(({id:e})=>n(e)!==void 0);if(e.length===0||document.querySelector(`kk-dialog[open]`)!==null)return!1;i=!0;try{let t=await Xt(r().titulo,void 0,t=>m`
          <ul class="novidades__lista">
            ${e.map(e=>{let r=n(e.id);return r===void 0?h:s(e,r,t)})}
          </ul>
          <kk-button slot="footer" variant="primary" @click=${()=>t(void 0)}>
            ${r().entendi}
          </kk-button>
        `,{classe:`novidades__dialogo`});o(new Set([...a(),...e.map(({id:e})=>e)])),t!==void 0&&St(t)}finally{i=!1}return!0}return{mostrarNovidades:c,darTudoComoVistoNaInstalacao:()=>o(new Set(t.map(({id:e})=>e)))}}var{mostrarNovidades:fs,darTudoComoVistoNaInstalacao:ps}=ds({chave:`corretor_novidades_vistas`,recursos:[],textoDe:e=>C.recursos[e],frases:()=>C.novidades});function ms(e){return m`
    <button
      class="tile"
      style="--cor: ${e.cor}"
      data-modulo-tile=${e.modulo??h}
      data-acao-tile=${e.acao??h}
      ?data-em-breve=${e.selo!==void 0}
      ?disabled=${e.ocupado===!0}
      @click=${()=>e.aoTocar()}
    >
      <kk-icon class="tile__icone" name=${e.icone}></kk-icon>
      <span class="tile__rotulo">${e.rotulo}</span>
      ${e.selo===void 0?h:m`<span class="tile__selo">${e.selo}</span>`}
      ${e.resumo===void 0?h:m`<span class="tile__resumo">${e.resumo}</span>`}
    </button>
  `}function hs(e,{selo:t,resumo:n}={}){return ms({cor:e.cor,icone:e.icone,rotulo:e.rotulo,resumo:n,selo:t,modulo:e.id,aoTocar:()=>St(e.id)})}function gs(e,t){return m`
    ${t?h:m`<hr class="divisor" />`}
    ${e===void 0?h:m`<h2 class="secao">${e}</h2>`}
  `}function _s(e,t){return m`${e.map((e,n)=>{let r=e.itens.map(t).filter(e=>e!==h);return r.length===0?h:m`
      ${gs(e.titulo,n===0)}
      <div class="tiles">${r}</div>
    `})}`}function vs(){return _s(Ea,e=>{let t=Oa(e.id);return t===void 0?or:hs(t,{selo:Aa(t.id)?void 0:C.emBreve.titulo})})}async function ys({acoes:e,armazenamento:t},n){if(await Zt(e,{titulo:t.apagarTudoTitulo,texto:t.apagarTudoTexto,rotuloConfirmar:t.apagarTudoConfirmar,variante:`danger`})){try{await n()}catch{Na(t.apagarTudoFalhou,`warning`);return}location.reload()}}function bs(){return ys(C,Po)}var xs=[100,115,130,150],Ss={texto:100,movimento:!1,contraste:!1,foco:!1,alvos:!1,espacamento:!1,sublinhar:!1},Cs=`kk-a11y-`;function ws(e){let t=[];for(let[n,r]of Object.entries(e))r===!0?t.push(`${Cs}${n}`):typeof r==`number`&&r!==100&&t.push(`kk-a11y-${n}-${r}`);return t}function Ts(e,t){let n=null;try{n=JSON.parse(localStorage.getItem(e)??`null`)}catch{}if(typeof n!=`object`||!n)return t;let r=n,i={...t};for(let[e,n]of Object.entries(t)){let t=r[e];typeof n==`boolean`&&typeof t==`boolean`&&(i[e]=t),typeof n==`number`&&xs.includes(t)&&(i[e]=t)}return i}function Es(e,t=document.documentElement){for(let e of[...t.classList])e.startsWith(`kk-a11y-`)&&t.classList.remove(e);t.classList.add(...ws(e))}function Ds(e,t){Es(t);try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var Os={...Ss,vibrar:!1};function ks(){return typeof navigator<`u`&&typeof navigator.vibrate==`function`}function As(e){let t=()=>Ts(e,Os);return{lerAcessibilidade:t,aplicarAcessibilidade:e=>Es(e),mudarAcessibilidade:n=>{let r={...t(),...n};return Ds(e,r),r},vibrar:e=>{!ks()||!t().vibrar||navigator.vibrate(e)}}}var js=As(`corretor_acessibilidade`),{vibrar:Ms}=js;function Ns(e,t=`success`){t===`danger`&&Oo()||Na(e,t,Ms)}var{primeiraAbertura:Ps,desbloquear:Fs,reverBoasVindas:Is,trocarASenha:Ls}=rn({frases:()=>C,cofre:$a,passos:[{id:`bemVindo`,icone:`sparkles`,cor:`#1971c2`},{id:`mapa`,icone:`calendar-month`,cor:`#0d6efd`},{id:`negocios`,icone:`key`,cor:`#e8590c`},{id:`privado`,icone:`shield-lock`,cor:`#dc3545`},{id:`acessibilidade`,icone:`accessible`,cor:`#0d6efd`}],logo:`./icons/kobi-corretor.svg`,cor:`#7048e8`,chave:`corretor_boasvindas`,rotaDaAcessibilidade:`ajustes/acessibilidade`,apagarTudo:bs,notificar:Ns}),Rs={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Vers\xE3o ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorBrown:`Marrom`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPewter:`Estanho`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`V\xE1 para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,nothingHere:`Nada por aqui.`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} op\xE7\xF5es selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do c\xF3digo.`,page:e=>`P\xE1gina ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cart\xF5es selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}\u2013${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} n\xE3o tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posi\xE7\xE3o ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posi\xE7\xE3o ${t} de ${n}. Use as setas para mover, Espa\xE7o para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posi\xE7\xE3o ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`m\xEDnimo ${e}, m\xE1ximo ${t}, \xFAltimo ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepCompleted:`concluída`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,typeAndEnter:`Digite e aperte Enter.`,useTyped:e=>`Usar \u201C${e}\u201D`,valueMissing:`Preencha este campo.`,yes:`Sim`},zs={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorBrown:`Brown`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPewter:`Pewter`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,nothingHere:`Nothing here.`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}\u2013${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepCompleted:`completed`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,typeAndEnter:`Type and press Enter.`,useTyped:e=>`Use \u201C${e}\u201D`,valueMissing:`Please fill out this field.`,yes:`Yes`};function Bs(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Vs(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${Bs(t)}T${n}:${r}`}function Hs(e=new Date){return Bs(e).slice(0,7)}function Us(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(e))return!1;let[t=0,n=0,r=0]=e.split(`-`).map(Number),i=new Date(t,n-1,r);return i.getFullYear()===t&&i.getMonth()===n-1&&i.getDate()===r}function Ws(e){return e.slice(0,7)}function Gs(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return Bs(new Date(n,r-1,i+t))}function Ks(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return Js(Hs(new Date(n,r-1+t,1)),i)}function qs(e,t){return new Date(e,t,0).getDate()}function Js(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),qs(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function Ys(e,t){return Ws(Ks(`${e}-01`,t))}function Xs(e,t){if(e===``||t===``)return 0;let[n=0,r=1,i=1]=e.split(`-`).map(Number),[a=0,o=1,s=1]=t.split(`-`).map(Number),c=new Date(a,o-1,s).getTime()-new Date(n,r-1,i).getTime();return Math.round(c/864e5)}var Zs=/[̀-ͯ]/g;function Qs(e){return e.normalize(`NFD`).replace(Zs,``)}function $s(e){return Qs(e).toLowerCase().trim()}function ec(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function tc(e,t){return Gs(e,-((ec(e)-t+7)%7))}function nc(e,t){let n=tc(e,t);return Array.from({length:7},(e,t)=>Gs(n,t))}function rc(e,t,n=`seis`){let r=tc(`${e}-01`,t),i=n===`seis`?6:Math.ceil((Xs(r,Js(e,31))+1)/7);return Array.from({length:i},(e,t)=>Array.from({length:7},(e,n)=>Gs(r,t*7+n)))}function ic(e){let t=e.find(e=>ec(e)===4)??e[0]??`1970-01-01`,n=Number(t.slice(0,4));return{ano:n,semana:Math.floor(Xs(`${n}-01-01`,t)/7)+1}}function ac(e){return(e[3]??e[0]??``).slice(0,7)}function oc(e){let[t=0,n=1]=e.split(`-`).map(Number);return Array.from({length:qs(t,n)},(t,n)=>Gs(`${e}-01`,n))}var sc=1;function cc(e,t){let n=Bs(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=nc(n,sc);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Hs(t);return{de:`${e}-01`,ate:Js(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var lc=[`pt-BR`,`en`,`es-ES`];function uc(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function dc(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=lc.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=uc(e);return lc.find(e=>e.split(`-`)[0]===r)??`en`}var fc={"pt-BR":`BR`,en:`US`,"es-ES":`ES`},pc=new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),mc=new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),hc={...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]])),AF:[4,5],IN:[0],IR:[5],UG:[0]};function gc(e){let{lingua:t,regiao:n}=uc(e),r=dc(e),i=n||(r.split(`-`)[0]===t?fc[r]:``);return{primeiro:pc.has(i)?0:mc.has(i)?6:i===`MV`?5:1,fimDeSemana:hc[i]??[6,0]}}var _c={decimal:`,`,milhar:`.`};function vc(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var yc=[`B`,`KB`,`MB`,`GB`,`TB`];function bc(e,t=_c){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),yc.length-1),r=n===0?0:1;return`${vc(e/1024**n,r,r,t)} ${yc[n]}`}var xc=`\xA0`;function Sc(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function Cc(e,t){return`${e}${xc}${t}`}var wc=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,Tc=(e,t)=>`${e}:${t}`,Ec=e=>e%12||12,Dc=(e,t)=>(n,r)=>`${Ec(n)}:${r}${xc}${n<12?e:t}`,Oc=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,kc={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:wc,entreDataEHora:`, `,hora12:Dc(`AM`,`PM`),hora24:wc,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Oc(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} \u2013 ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:Sc},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:Dc(`AM`,`PM`),entreDataEHora:`, `,hora12:Dc(`AM`,`PM`),hora24:wc,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${Oc(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} \u2013 ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${xc}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:Cc},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Tc,entreDataEHora:`, `,hora12:Dc(`a.${xc}m.`,`p.${xc}m.`),hora24:Tc,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Oc(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}\u2013${t} ${n} ${r}`}};function Ac(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function jc(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var Mc=e=>e===void 0||e===0||Number.isNaN(e),Nc=e=>(ec(e)+6)%7,Pc=class{constructor(e){this.c=e}c;decimal(e,t,n){return vc(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return vc(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return bc(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=vc(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(Nc(e)+1)}inicialDe(e){return this.inicial(Nc(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=jc(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return Mc(e)?``:this.dataDeISO(Bs(e))}diaMes(e){if(e===void 0||e===``)return``;let t=jc(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(Mc(e))return``;let t=Vs(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=Ac(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=Ac(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=Ac(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return Mc(e)?``:this.comMes(Bs(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=Ac(e),[a,o,s]=Ac(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} \u2013 ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(Bs(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=cc(`semana`,t);return this.faixa(e,n)}let[n,r]=Ac(Bs(t));return e===`mes`?this.mesEAno(n,r):String(n)}},Fc=new Map;function Ic(e){let t=dc(e),n=Fc.get(t);return n===void 0&&(n=new Pc(kc[t]),Fc.set(t,n)),n}var Lc=Ic(`pt-BR`);function Rc(e){return Lc.tamanho(e)}function zc(e){return Lc.dataHora(e)}var Bc={pt:()=>ua(()=>import(`./pt-BR.LXFIPOXP-DTEDbzg3.js`),[],import.meta.url),en:()=>ua(()=>import(`./en.2BCZ6F3S-BkRz0q4E.js`),[],import.meta.url),es:()=>ua(()=>import(`./es-ES.ZJZPIZCW-vppzxLtP.js`),[],import.meta.url)},Vc=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,Hc=(()=>{let e=new Map;return Vc.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,Vc.split(`|`).indexOf(`|`)),e})(),T={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},Uc=2097152,Wc={es:{ñ:[`n`,1]}},Gc={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},Kc={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},qc=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,Jc=`ءأؤإئا`,Yc=`αβγδεζηθικλμνξοπρστυφχψω`,Xc=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),Zc=`ぁぃぅぇぉっゃゅょゎゕゖ`,Qc=`あいうえおつやゆよわかけ`,$c=e=>e!==e.toLowerCase();function el(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var tl=e=>/\p{M}/u.test(e);function nl(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=Wc[t]??{},s=(e,t)=>e*Uc+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!$c(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(T.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(T.Digito,65536+el(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(el(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(T.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(T.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(T.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(T.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(T.Ideograma,65536+r));continue}let f=qc.indexOf(i);if(f>=0){c(s(T.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=Jc.indexOf(t);t===`آ`?(c(s(T.Arabe,1575),0),c(s(T.Arabe,1575),Jc.indexOf(`ا`))):e>=0?c(s(T.Arabe,1575),e):c(s(T.Arabe,r));continue}let p=Hc.get(t);if(p!==void 0){c(s(T.Pontuacao,p));continue}let ee=[...i.normalize(`NFKD`)],te=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,ne=ee.filter(tl).map(e=>e.codePointAt(0)??0),re=ee.filter(e=>!tl(e)),ie=ne.reduce((e,t)=>e*1024+(t&1023),0);if(re.length===0)for(let e of ne)l(e);else re.forEach((t,n)=>{let r=n===0?ie:0,i=a+te,l=rl(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function rl(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(T.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(T.Digito,65536+el(i))];let a=n[e];if(a!==void 0)return[t(T.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=Gc[e];if(o!==void 0)return[t(T.Latina,(o.charCodeAt(0)-97)*4)+3];let s=Kc[e];if(s!==void 0)return[...s].map(e=>t(T.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(T.Latina,4096+i)];let c=Yc.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(T.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(T.Grega,4096+i)];let l=qc.indexOf(e);if(l>=0)return[t(T.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(T.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(T.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(T.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=Xc.get(i);if(a===void 0)return[t(T.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=Zc.indexOf(n);return i>=0&&(n=Qc[i]??n),[t(T.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(T.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(T.Simbolo,i)]:[t(T.Outra,i)]}var il=new Map;function al(e,t){let n=`${t.lingua}\0${+!!t.numerico}\0${e}`,r=il.get(n);return r===void 0&&(il.size>2e4&&il.clear(),r=nl(e,t),il.set(n,r)),r}function ol(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function sl(e,t){return e<t?-1:+(e>t)}function cl(e,t,n,r={}){let{lingua:i}=uc(dc(e)),a={lingua:i,numerico:r.numerico===!0},o=al(t,a),s=al(n,a);return ol(o.primario,s.primario)||ol(o.secundario,s.secundario)||ol(o.terciario,s.terciario)||sl(t,n)}var ll=new Set,ul=new Map,dl,fl=new Map,pl=`ltr`,ml=`en`,hl=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;hl&&(pl=document.documentElement.dir||`ltr`,ml=document.documentElement.lang||navigator.language,_l(ml),new MutationObserver(()=>{let e=vl(document.documentElement.lang||navigator.language);e===void 0?yl():e.then(yl)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function gl(...e){for(let t of e){let e=t.$code.toLowerCase(),n=ul.get(e);ul.set(e,n?{...n,...t}:t),dl??=t}yl()}function _l(e){vl(e)}function vl(e){let t=uc(e).lingua.toLowerCase();if(ul.has(t))return;let n=Bc[t];if(n===void 0)return;let r=fl.get(t);return r===void 0&&(r=n().then(e=>gl(e.default),e=>console.error(`Kobi Kit: os r\xF3tulos de "${t}" n\xE3o chegaram.`,e)),fl.set(t,r)),r}function yl(){hl&&(pl=document.documentElement.dir||`ltr`,ml=document.documentElement.lang||navigator.language,_l(ml));for(let e of ll)e.requestUpdate()}function bl(e){let t=uc(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?ul.get(`${n}-${r}`):void 0,idioma:ul.get(n)}}var xl=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){ll.add(this.host),this.host.lang&&_l(this.host.lang)}hostDisconnected(){ll.delete(this.host)}dir(){return`${this.host.dir||pl}`.toLowerCase()}lang(){return`${this.host.lang||ml}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=bl(r);return!!(i?.[e]??a?.[e]??(n?dl?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=bl(this.lang()),i=n?.[e]??r?.[e]??dl?.[e];return i===void 0?(console.error(`Nenhuma tradu\xE7\xE3o encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return Ic(this.lang())}comparar(e,t,n){return cl(this.lang(),e,t,n)}};gl(zs);var Sl=zs,Cl,wl=({a:class extends xl{static#e=Cl=()=>(gl(Sl),this)}}.a,Cl());gl(Rs);var Tl=c`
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
`,El=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function Dl(e){return typeof e==`string`&&El.includes(e)}function Ol(e,t){if(Dl(e))return e;if(Dl(t))return t}var kl=c`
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
`,E=Ht(class extends Ut{constructor(e){if(super(e),e.type!==Vt.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return Ne}}),Al=c`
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
`,jl={attribute:!0,type:String,converter:ce,reflect:!1,hasChanged:le},Ml=(e=jl,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function D(e){return(t,n)=>typeof n==`object`?Ml(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function O(e){return D({...e,state:!0,attribute:!1})}var Nl=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function Pl(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return Nl(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return Nl(n,r,{get(){return a(this)}})}}var Fl=new WeakMap,Il=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=Fl.get(this);r?r.push(t):Fl.set(this,[t])})};function Ll(e,t,n){let r=Fl.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||ce,c=(typeof s==`function`?s:s?.fromAttribute??ce.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var Rl=new WeakMap;function zl(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=Rl.get(this);i?i.push(t):Rl.set(this,[t])})}}function Bl(e,t){let n=Rl.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var Vl=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function Hl(e){return{...Object.fromEntries(Vl.map(t=>[t,e[t]===!0])),valid:!Vl.some(t=>e[t])}}var Ul=class{states=void 0;#e;#t=Hl({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=Hl(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function Wl(e){return typeof e.attachInternals==`function`?e.attachInternals():new Ul(e)}var Gl,Kl,ql,Jl,Yl,Xl,Zl,k=class extends (ql=Xe,Kl=[D()],Gl=[D()],ql){constructor(){super(),y(this,`_internals`),b(this,Yl,_(Jl,8,this)),_(Jl,11,this),b(this,Xl,_(Jl,12,this)),_(Jl,15,this),b(this,Zl,!1),y(this,`initialReflectedProperties`,new Map),this._internals=Wl(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ut(this,Zl)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),dt(this,Zl,!0)),Ll(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){Bl(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};Jl=it(ql),Yl=new WeakMap,Xl=new WeakMap,Zl=new WeakMap,v(Jl,4,`dir`,Kl,k,Yl),v(Jl,4,`lang`,Gl,k,Xl),g(Jl,k),y(k,`version`,`0.0.0`),y(k,`dependencies`,{});var Ql,$l,eu,tu,nu,ru,iu,au,ou,su,cu=class extends (nu=k,tu=[D({reflect:!0})],eu=[D({reflect:!0})],$l=[D({type:Boolean,reflect:!0})],Ql=[D({type:Boolean,reflect:!0})],nu){constructor(){super(...arguments),b(this,iu,_(ru,8,this,``)),_(ru,11,this),b(this,au,_(ru,12,this,`primary`)),_(ru,15,this),b(this,ou,_(ru,16,this,!1)),_(ru,19,this),b(this,su,_(ru,20,this,!1)),_(ru,23,this)}render(){return m`
      <span
        part="base"
        class=${E({badge:!0,[`tema--${Ol(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};ru=it(nu),iu=new WeakMap,au=new WeakMap,ou=new WeakMap,su=new WeakMap,v(ru,4,`tema`,tu,cu,iu),v(ru,4,`variant`,eu,cu,au),v(ru,4,`pill`,$l,cu,ou),v(ru,4,`pulse`,Ql,cu,su),g(ru,cu),y(cu,`styles`,[Al,kl,Tl]);var lu=c`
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
`,uu=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},du={name:`default`,resolver:(e,t)=>bt(`assets/icons/${t}/${e}.svg`)},fu=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>bt(`assets/${e}/${t}.svg`)})),pu={caret:`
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
  `},mu=[du,{name:`system`,resolver:e=>e in pu?`data:image/svg+xml,${encodeURIComponent(pu[e])}`:``},...fu],hu=[];function gu(e){hu.push(e)}function _u(e){hu=hu.filter(t=>t!==e)}function vu(e){return mu.find(t=>t.name===e)}var yu=c`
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
`,bu=Symbol(),xu=Symbol(),Su,Cu=new Map,wu,Tu,Eu,Du,Ou,ku,Au,ju,Mu,Nu,Pu,Fu,Iu,Lu,Ru,zu,Bu=class extends (Mu=k,ju=[O()],Au=[D({reflect:!0})],ku=[D()],Ou=[D()],Du=[D({reflect:!0})],Eu=[D({reflect:!0})],Tu=[zl(`label`)],wu=[zl([`name`,`src`,`library`,`variant`])],Mu){constructor(){super(...arguments),_(Nu,5,this),y(this,`initialRender`,!1),b(this,Pu,_(Nu,8,this,null)),_(Nu,11,this),b(this,Fu,_(Nu,12,this)),_(Nu,15,this),b(this,Iu,_(Nu,16,this)),_(Nu,19,this),b(this,Lu,_(Nu,20,this,``)),_(Nu,23,this),b(this,Ru,_(Nu,24,this,`default`)),_(Nu,27,this),b(this,zu,_(Nu,28,this,`outline`)),_(Nu,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=m`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(n=await fetch(e,{mode:`cors`}),!n.ok)return n.status===410?bu:xu}catch{return xu}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return bu;Su||=new DOMParser;let r=Su.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):bu}catch{return bu}}connectedCallback(){super.connectedCallback(),gu(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),_u(this)}getIconSource(){let e=vu(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?vu(this.library):void 0;if(!e){this.svg=null;return}let r=Cu.get(e);if(r||(r=this.resolveIcon(e,n),Cu.set(e,r)),!this.initialRender)return;let i=await r;if(i===xu&&Cu.delete(e),e===this.getIconSource().url){if(Gt(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case xu:case bu:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};Nu=it(Mu),Pu=new WeakMap,Fu=new WeakMap,Iu=new WeakMap,Lu=new WeakMap,Ru=new WeakMap,zu=new WeakMap,v(Nu,4,`svg`,ju,Bu,Pu),v(Nu,4,`name`,Au,Bu,Fu),v(Nu,4,`src`,ku,Bu,Iu),v(Nu,4,`label`,Ou,Bu,Lu),v(Nu,4,`library`,Du,Bu,Ru),v(Nu,4,`variant`,Eu,Bu,zu),v(Nu,1,`handleLabelChange`,Tu,Bu),v(Nu,1,`setIcon`,wu,Bu),g(Nu,Bu),y(Bu,`styles`,[Al,yu]);var Vu,Hu,Uu,Wu,Gu,Ku,qu,Ju,Yu,Xu,Zu,Qu,$u,ed,td,nd,A,rd,id,ad,od,sd,cd,ld,ud,dd,fd,pd,md,hd,gd,_d,vd=class extends (nd=k,td=[D()],ed=[D()],$u=[D()],Qu=[D()],Zu=[D()],Xu=[D()],Yu=[D()],Ju=[D()],qu=[D({attribute:`features-label`})],Ku=[D({attribute:!1})],Gu=[D({attribute:!1})],Wu=[D({attribute:!1})],Uu=[D({attribute:!1})],Hu=[D({attribute:!1})],Vu=[D({attribute:!1})],nd){constructor(){super(...arguments),y(this,`localize`,new wl(this)),y(this,`hasSlotController`,new uu(this,`logo`,`name`)),b(this,rd,_(A,8,this,``)),_(A,11,this),b(this,id,_(A,12,this,``)),_(A,15,this),b(this,ad,_(A,16,this,``)),_(A,19,this),b(this,od,_(A,20,this,``)),_(A,23,this),b(this,sd,_(A,24,this,``)),_(A,27,this),b(this,cd,_(A,28,this,``)),_(A,31,this),b(this,ld,_(A,32,this,``)),_(A,35,this),b(this,ud,_(A,36,this,``)),_(A,39,this),b(this,dd,_(A,40,this,``)),_(A,43,this),b(this,fd,_(A,44,this,[])),_(A,47,this),b(this,pd,_(A,48,this,[])),_(A,51,this),b(this,md,_(A,52,this,[])),_(A,55,this),b(this,hd,_(A,56,this,[])),_(A,59,this),b(this,gd,_(A,60,this,[])),_(A,63,this),b(this,_d,_(A,64,this,null)),_(A,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return m`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
      library="system"></kk-icon>`}linhaDeDocumento(e){return m`<button class="row" type="button" data-document=${e.id} @click=${()=>this.escolher(`document`,e.id)}>
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.title}</span>
      ${this.seta()}
    </button>`}trechos(e){return m`${e.map(e=>e.strong===!0?m`<strong>${e.text}</strong>`:e.text)}`}bloco(e){switch(e.type){case`heading`:return m`<h2 class="doc__heading">${e.text}</h2>`;case`paragraph`:return m`<p>${this.trechos(e.parts)}</p>`;case`list`:return m`<ul class="doc__list">${e.items.map(e=>m`<li>${this.trechos(e)}</li>`)}</ul>`;case`definitions`:return m`<dl class="doc__definitions">
          ${e.items.map(e=>m`<div class="doc__definition">
              <dt>${e.term}</dt>
              <dd>${e.text}</dd>
            </div>`)}
        </dl>`;case`table`:return m`<div class="doc__scroll">
          <table class="doc__table">
            <thead>
              <tr>${e.columns.map(e=>m`<th>${e}</th>`)}</tr>
            </thead>
            <tbody>
              ${e.rows.map(e=>m`<tr>${e.map(e=>m`<td>${e}</td>`)}</tr>`)}
            </tbody>
          </table>
        </div>`;case`code`:return m`<pre class="doc__code">${e.text}</pre>`;case`see`:{let t=e.documents.map(e=>this.documents.find(t=>t.id===e)).filter(e=>e!==void 0);return t.length===0?h:m`<nav class="doc__see" aria-label=${this.localize.term(`aboutSeeAlso`)}>
          <h2 class="doc__heading">${this.localize.term(`aboutSeeAlso`)}</h2>
          <div class="rows">${t.map(e=>this.linhaDeDocumento(e))}</div>
        </nav>`}}}renderDocumento(e){return m`<article part="document" class="doc">
      ${e.subtitle===``?h:m`<p class="doc__subtitle">${e.subtitle}</p>`}
      ${e.blocks.map(e=>this.bloco(e))}
    </article>`}renderCapa(){return m`<section part="cover" class="cover">
      ${this.logo!==``||this.hasSlotController.test(`logo`)?m`<slot name="logo"><img class="cover__logo" src=${this.logo} alt="" /></slot>`:h}
      <h2 class="cover__name"><slot name="name">${this.name}</slot></h2>
      ${this.version===``?h:m`<kk-badge class="cover__version" variant="primary" pill>${this.localize.term(`aboutVersion`,this.version)}</kk-badge>`}
      ${this.tagline===``?h:m`<p class="cover__tagline">${this.tagline}</p>`}
    </section>`}renderAviso(e){let t=m`<kk-icon class="notice__icon" name=${e.icon}></kk-icon>
      <div class="notice__body">
        <strong>${e.title}</strong>
        <p>${e.text}</p>
      </div>`,n=e.id;return n===void 0?m`<div class="notice">${t}</div>`:m`<button class="notice notice--button" type="button" data-notice=${n} @click=${()=>this.escolher(`notice`,n)}>
          ${t} ${this.seta()}
        </button>`}renderAcao(e){return m`<button
      class=${e.danger===!0?`row row--danger`:`row`}
      type="button"
      data-action=${e.id}
      @click=${()=>this.escolher(`action`,e.id)}
    >
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.label}</span>
      ${e.badge===void 0?h:m`<kk-badge variant=${e.badge.variant} pill>${e.badge.label}</kk-badge>`}
      ${this.seta()}
    </button>`}renderLegal(){return this.author===``?h:m`<p part="legal" class="legal">© ${[this.year,this.author].filter(e=>e!==``).join(` `)}. ${this.license===``?this.localize.term(`aboutAllRightsReserved`):this.license}</p>`}render(){return this.document===null?m`
      ${this.renderCapa()}
      ${this.badges.length===0?h:m`<div part="badges" class="badges">
            ${this.badges.map(e=>m`<span class="badge"><kk-icon name=${e.icon}></kk-icon>${e.label}</span>`)}
          </div>`}
      ${this.features.length===0?h:m`${this.featuresLabel===``?h:m`<h2 class="section">${this.featuresLabel}</h2>`}
            <div part="features" class="features">
              ${this.features.map(e=>m`<div class="feature" style="--kk-about-feature-color: ${e.color}">
                  <kk-icon class="feature__icon" name=${e.icon}></kk-icon>
                  <span class="feature__title">${e.title}</span>
                  <span class="feature__text">${e.text}</span>
                </div>`)}
            </div>`}
      ${this.notices.map(e=>this.renderAviso(e))}
      <slot></slot>
      ${this.actions.length===0?h:m`<div part="actions" class="rows actions">${this.actions.map(e=>this.renderAcao(e))}</div>`}
      ${this.documents.length===0?h:m`<h2 class="section">${this.localize.term(`aboutDocuments`)}</h2>
            <div part="documents" class="rows">${this.documents.map(e=>this.linhaDeDocumento(e))}</div>`}
      ${this.renderLegal()}
      ${this.email===``?h:m`<p class="contact">
            <kk-icon name="mail"></kk-icon>
            ${this.localize.term(`aboutContact`)}
            <a href=${`mailto:${this.email}`}>${this.email}</a>
          </p>`}
      <slot name="footer"></slot>
    `:this.renderDocumento(this.document)}};A=it(nd),rd=new WeakMap,id=new WeakMap,ad=new WeakMap,od=new WeakMap,sd=new WeakMap,cd=new WeakMap,ld=new WeakMap,ud=new WeakMap,dd=new WeakMap,fd=new WeakMap,pd=new WeakMap,md=new WeakMap,hd=new WeakMap,gd=new WeakMap,_d=new WeakMap,v(A,4,`name`,td,vd,rd),v(A,4,`version`,ed,vd,id),v(A,4,`tagline`,$u,vd,ad),v(A,4,`logo`,Qu,vd,od),v(A,4,`author`,Zu,vd,sd),v(A,4,`year`,Xu,vd,cd),v(A,4,`license`,Yu,vd,ld),v(A,4,`email`,Ju,vd,ud),v(A,4,`featuresLabel`,qu,vd,dd),v(A,4,`badges`,Ku,vd,fd),v(A,4,`features`,Gu,vd,pd),v(A,4,`notices`,Wu,vd,md),v(A,4,`actions`,Uu,vd,hd),v(A,4,`documents`,Hu,vd,gd),v(A,4,`document`,Vu,vd,_d),g(A,vd),y(vd,`styles`,[Al,lu]),y(vd,`dependencies`,{"kk-badge":cu,"kk-icon":Bu}),vd.define(`kk-about`);var yd=e=>{let{activeElement:t}=document;t&&e.contains(t)&&document.activeElement?.blur()};function bd(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}var xd=c`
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
`,Sd=Symbol.for(``),Cd=e=>{if(e?.r===Sd)return e?._$litStatic$},wd=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:Sd}),Td=new Map,Ed=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=Cd(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=Td.get(e))===void 0&&(o.raw=o,Td.set(e,t=o)),n=s}return e(t,...n)})(m),Dd={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},Od=new WeakMap,kd=new WeakMap,Ad=new WeakMap,jd=new WeakSet,Md=new WeakMap,Nd=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),Md.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),Md.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,Od.has(this.form)?Od.get(this.form).add(this.host):Od.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),kd.has(this.form)||(kd.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Ad.has(this.form)||(Ad.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=Od.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),kd.has(this.form)&&(this.form.reportValidity=kd.get(this.form),kd.delete(this.form)),Ad.has(this.form)&&(this.form.checkValidity=Ad.get(this.form),Ad.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&Od.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),Md.set(this.host,[])};handleInteraction=e=>{let t=Md.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>this.formularioValido(`checkValidity`);reportFormValidity=()=>this.formularioValido(`reportValidity`);formularioValido(e){if(this.form&&!this.form.noValidate){let t=this.form.querySelectorAll(`*`);for(let n of t)if(typeof n[e]==`function`&&!n[e]())return!1}return!0}setUserInteracted(e,t){t?jd.add(e):jd.delete(e),e.requestUpdate()}doAction(e,t){this.form&&Fd(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!jd.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},Pd=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function Fd(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var Id,Ld,Rd,zd,Bd,Vd,Hd,Ud,Wd,Gd,Kd,qd,Jd,Yd,j,Xd,Zd,Qd,$d,ef,tf,nf,rf,af,of,sf,cf,lf,uf=class extends (Yd=k,Jd=[Pl(`.icon-button`)],qd=[O()],Kd=[D()],Gd=[D()],Wd=[D()],Ud=[D()],Hd=[D()],Vd=[D()],Bd=[D()],zd=[D()],Rd=[D({type:Boolean,reflect:!0})],Ld=[D()],Id=[D({reflect:!0})],Yd){constructor(){super(...arguments),b(this,Xd,_(j,8,this)),_(j,11,this),b(this,Zd,_(j,12,this,!1)),_(j,15,this),b(this,Qd,_(j,16,this)),_(j,19,this),b(this,$d,_(j,20,this)),_(j,23,this),b(this,ef,_(j,24,this,`outline`)),_(j,27,this),b(this,tf,_(j,28,this)),_(j,31,this),b(this,nf,_(j,32,this)),_(j,35,this),b(this,rf,_(j,36,this)),_(j,39,this),b(this,af,_(j,40,this)),_(j,43,this),b(this,of,_(j,44,this,``)),_(j,47,this),b(this,sf,_(j,48,this,!1)),_(j,51,this),b(this,cf,_(j,52,this,`button`)),_(j,55,this),b(this,lf,_(j,56,this)),_(j,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&Fd(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?wd`a`:wd`button`;return Ed`
      <${t}
        part="base"
        class=${E({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${w(e?void 0:this.disabled)}
        type=${w(e?void 0:this.type)}
        href=${w(e?this.href:void 0)}
        target=${w(e?this.target:void 0)}
        download=${w(e?this.download:void 0)}
        rel=${w(e&&this.target?`noreferrer noopener`:void 0)}
        role=${w(e?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        aria-label="${this.label}"
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <kk-icon
          class="icon-button__icon"
          name=${w(this.name)}
          library=${w(this.library)}
          variant=${this.variant}
          src=${w(this.src)}
          aria-hidden="true"
        ></kk-icon>
      </${t}>
    `}};j=it(Yd),Xd=new WeakMap,Zd=new WeakMap,Qd=new WeakMap,$d=new WeakMap,ef=new WeakMap,tf=new WeakMap,nf=new WeakMap,rf=new WeakMap,af=new WeakMap,of=new WeakMap,sf=new WeakMap,cf=new WeakMap,lf=new WeakMap,v(j,4,`button`,Jd,uf,Xd),v(j,4,`hasFocus`,qd,uf,Zd),v(j,4,`name`,Kd,uf,Qd),v(j,4,`library`,Gd,uf,$d),v(j,4,`variant`,Wd,uf,ef),v(j,4,`src`,Ud,uf,tf),v(j,4,`href`,Hd,uf,nf),v(j,4,`target`,Vd,uf,rf),v(j,4,`download`,Bd,uf,af),v(j,4,`label`,zd,uf,of),v(j,4,`disabled`,Rd,uf,sf),v(j,4,`type`,Ld,uf,cf),v(j,4,`form`,Id,uf,lf),g(j,uf),y(uf,`styles`,[Al,xd]),y(uf,`dependencies`,{"kk-icon":Bu});var df=c`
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
`;function ff(){return document.documentElement.classList.contains(`kk-a11y-movimento`)?!0:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}async function pf(e,...t){await e.updateComplete,await Promise.allSettled(t.flatMap(e=>e.getAnimations()).map(e=>e.finished))}var mf,hf,gf,_f,vf,yf,bf,xf,Sf,Cf,wf,Tf,Ef,Df,M,Of,kf,Af,jf,Mf,Nf,Pf,Ff,If,Lf,Rf,zf=class e extends (Df=k,Ef=[Pl(`[part~="base"]`)],Tf=[Pl(`.alert__countdown-elapsed`)],wf=[D({type:Boolean,reflect:!0})],Cf=[D()],Sf=[D({type:Boolean,reflect:!0})],xf=[D({reflect:!0})],bf=[D({reflect:!0})],yf=[D({type:Number})],vf=[D({type:String,reflect:!0})],_f=[O()],gf=[O()],hf=[zl(`open`,{waitUntilFirstUpdate:!0})],mf=[zl(`duration`)],Df){constructor(){super(...arguments),_(M,5,this),y(this,`autoHideTimeout`),y(this,`remainingTimeInterval`),y(this,`countdownAnimation`),y(this,`hasSlotController`,new uu(this,`icon`,`heading`,`action`)),y(this,`localize`,new wl(this)),y(this,`origemDoFoco`),b(this,Of,_(M,8,this)),_(M,11,this),b(this,kf,_(M,12,this)),_(M,15,this),b(this,Af,_(M,16,this,!1)),_(M,19,this),b(this,jf,_(M,20,this,``)),_(M,23,this),b(this,Mf,_(M,24,this,!1)),_(M,27,this),b(this,Nf,_(M,28,this,``)),_(M,31,this),b(this,Pf,_(M,32,this,`primary`)),_(M,35,this),b(this,Ff,_(M,36,this,1/0)),_(M,39,this),b(this,If,_(M,40,this)),_(M,43,this),b(this,Lf,_(M,44,this,this.duration)),_(M,47,this),b(this,Rf,_(M,48,this,!1)),_(M,51,this)}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`kk-toast-stack`}),this.currentToastStack}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){this.countdownAnimation?.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),this.countdownAnimation?.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleFocusIn(e){let t=e.relatedTarget;t instanceof HTMLElement&&!this.contains(t)&&t!==this&&(this.origemDoFoco=t)}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.transicao=!0,this.open)this.emit(`kk-show`),this.duration<1/0&&this.restartAutoHide(),await pf(this,this.base),this.emit(`kk-after-show`);else{let e=this.matches(`:focus-within`);yd(this),this.emit(`kk-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await pf(this,this.base),e&&this.origemDoFoco?.isConnected&&this.origemDoFoco.focus(),this.origemDoFoco=void 0,this.emit(`kk-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,bd(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,bd(this,`kk-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`kk-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`kk-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return m`
      <div
        part="base"
        class=${E({alert:!0,"alert--open":this.open,"alert--transicao":this.transicao,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),[`tema--${Ol(this.tema,this.variant)??`primary`}`]:!0})}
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
          ${this.heading||this.hasSlotController.test(`heading`)?m`<div part="heading" class="alert__heading"><slot name="heading">${this.heading}</slot></div>`:h}
          <slot></slot>
          <div part="action" class="alert__action" ?hidden=${!this.hasSlotController.test(`action`)}>
            <slot name="action"></slot>
          </div>
        </div>

        ${this.closable?m`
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

        ${this.countdown?m`
              <div
                class=${E({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};M=it(Df),Of=new WeakMap,kf=new WeakMap,Af=new WeakMap,jf=new WeakMap,Mf=new WeakMap,Nf=new WeakMap,Pf=new WeakMap,Ff=new WeakMap,If=new WeakMap,Lf=new WeakMap,Rf=new WeakMap,v(M,4,`base`,Ef,zf,Of),v(M,4,`countdownElement`,Tf,zf,kf),v(M,4,`open`,wf,zf,Af),v(M,4,`heading`,Cf,zf,jf),v(M,4,`closable`,Sf,zf,Mf),v(M,4,`tema`,xf,zf,Nf),v(M,4,`variant`,bf,zf,Pf),v(M,4,`duration`,yf,zf,Ff),v(M,4,`countdown`,vf,zf,If),v(M,4,`remainingTime`,_f,zf,Lf),v(M,4,`transicao`,gf,zf,Rf),v(M,1,`handleOpenChange`,hf,zf),v(M,1,`handleDurationChange`,mf,zf),g(M,zf),y(zf,`styles`,[Al,kl,df]),y(zf,`dependencies`,{"kk-icon-button":uf}),y(zf,`currentToastStack`),zf.define(`kk-alert`),cu.define(`kk-badge`);var Bf=c`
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
`,Vf=class extends k{static styles=[Al,Bf];localize=new wl(this);render(){return m`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};function Hf(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function Uf(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var Wf=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),Uf(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}doCampo(e,t,n){this.aplicar(t.validity.valid,n),e.setValidity(t.validity,Hf(t),t)}},Gf=c`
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
`,Kf,qf,Jf,Yf,Xf,Zf,Qf,$f,ep,tp,np,rp,ip,ap,op,sp,cp,lp,up,dp,fp,pp,mp,hp,gp,_p,vp,yp,bp,xp,Sp,N,Cp,wp,Tp,Ep,Dp,Op,kp,Ap,jp,Mp,Np,Pp,Fp,Ip,Lp,Rp,zp,Bp,Vp,Hp,Up,Wp,Gp,Kp,qp,Jp,Yp,Xp,P=class extends (Sp=k,xp=[Pl(`.button`)],bp=[O()],yp=[O()],vp=[D()],_p=[D({reflect:!0})],gp=[D({reflect:!0})],hp=[D({reflect:!0})],mp=[D({type:Boolean,reflect:!0})],pp=[D({type:Boolean,reflect:!0})],fp=[D({type:Boolean,reflect:!0})],dp=[D({type:Boolean,reflect:!0})],up=[D({type:Boolean,reflect:!0})],lp=[D({type:Boolean,reflect:!0})],cp=[D({type:Boolean,reflect:!0})],sp=[D({type:Boolean,reflect:!0})],op=[D()],ap=[D()],ip=[D()],rp=[D()],np=[D()],tp=[D()],ep=[D()],$f=[D()],Qf=[D({attribute:`formaction`})],Zf=[D({attribute:`formenctype`})],Xf=[D({attribute:`formmethod`})],Yf=[D({attribute:`formnovalidate`,type:Boolean})],Jf=[D({attribute:`formtarget`})],qf=[zl(`disabled`,{waitUntilFirstUpdate:!0})],Kf=[zl(`loading`,{waitUntilFirstUpdate:!0})],Sp){constructor(){super(...arguments),_(N,5,this),y(this,`formControlController`,new Nd(this,{assumeInteractionOn:[`click`]})),y(this,`hasSlotController`,new uu(this,`[default]`,`prefix`,`suffix`)),y(this,`localize`,new wl(this)),b(this,Cp,_(N,8,this)),_(N,11,this),b(this,wp,_(N,12,this,!1)),_(N,15,this),b(this,Tp,_(N,16,this,!1)),_(N,19,this),b(this,Ep,_(N,20,this,``)),_(N,23,this),b(this,Dp,_(N,24,this,``)),_(N,27,this),b(this,Op,_(N,28,this,`default`)),_(N,31,this),b(this,kp,_(N,32,this,`medium`)),_(N,35,this),b(this,Ap,_(N,36,this,!1)),_(N,39,this),b(this,jp,_(N,40,this,!1)),_(N,43,this),b(this,Mp,_(N,44,this,!1)),_(N,47,this),b(this,Np,_(N,48,this,!1)),_(N,51,this),b(this,Pp,_(N,52,this,!1)),_(N,55,this),b(this,Fp,_(N,56,this,!1)),_(N,59,this),b(this,Ip,_(N,60,this,!1)),_(N,63,this),b(this,Lp,_(N,64,this,!1)),_(N,67,this),b(this,Rp,_(N,68,this,`button`)),_(N,71,this),b(this,zp,_(N,72,this,``)),_(N,75,this),b(this,Bp,_(N,76,this,``)),_(N,79,this),b(this,Vp,_(N,80,this,``)),_(N,83,this),b(this,Hp,_(N,84,this)),_(N,87,this),b(this,Up,_(N,88,this,`noreferrer noopener`)),_(N,91,this),b(this,Wp,_(N,92,this)),_(N,95,this),b(this,Gp,_(N,96,this)),_(N,99,this),b(this,Kp,_(N,100,this)),_(N,103,this),b(this,qp,_(N,104,this)),_(N,107,this),b(this,Jp,_(N,108,this)),_(N,111,this),b(this,Yp,_(N,112,this)),_(N,115,this),b(this,Xp,_(N,116,this)),_(N,119,this)}get validity(){return this.isButton()?this.button.validity:Pd}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),Uf(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=Ol(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?wd`a`:wd`button`;return Ed`
      <${r}
        part="base"
        class=${E({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
        ?disabled=${w(n?void 0:this.disabled)}
        type=${w(n?void 0:this.type)}
        title=${this.title}
        name=${w(n?void 0:this.name)}
        value=${w(n?void 0:this.value)}
        href=${w(n&&!this.disabled?this.href:void 0)}
        target=${w(n?this.target:void 0)}
        download=${w(n?this.download:void 0)}
        rel=${w(n?this.rel:void 0)}
        role=${w(n?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        ${this.swipe?Ed`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?Ed`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:Ed`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?Ed` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?Ed`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};N=it(Sp),Cp=new WeakMap,wp=new WeakMap,Tp=new WeakMap,Ep=new WeakMap,Dp=new WeakMap,Op=new WeakMap,kp=new WeakMap,Ap=new WeakMap,jp=new WeakMap,Mp=new WeakMap,Np=new WeakMap,Pp=new WeakMap,Fp=new WeakMap,Ip=new WeakMap,Lp=new WeakMap,Rp=new WeakMap,zp=new WeakMap,Bp=new WeakMap,Vp=new WeakMap,Hp=new WeakMap,Up=new WeakMap,Wp=new WeakMap,Gp=new WeakMap,Kp=new WeakMap,qp=new WeakMap,Jp=new WeakMap,Yp=new WeakMap,Xp=new WeakMap,v(N,4,`button`,xp,P,Cp),v(N,4,`hasFocus`,bp,P,wp),v(N,4,`invalid`,yp,P,Tp),v(N,4,`title`,vp,P,Ep),v(N,4,`tema`,_p,P,Dp),v(N,4,`variant`,gp,P,Op),v(N,4,`size`,hp,P,kp),v(N,4,`caret`,mp,P,Ap),v(N,4,`disabled`,pp,P,jp),v(N,4,`loading`,fp,P,Mp),v(N,4,`outline`,dp,P,Np),v(N,4,`pill`,up,P,Pp),v(N,4,`circle`,lp,P,Fp),v(N,4,`swipe`,cp,P,Ip),v(N,4,`expand`,sp,P,Lp),v(N,4,`type`,op,P,Rp),v(N,4,`name`,ap,P,zp),v(N,4,`value`,ip,P,Bp),v(N,4,`href`,rp,P,Vp),v(N,4,`target`,np,P,Hp),v(N,4,`rel`,tp,P,Up),v(N,4,`download`,ep,P,Wp),v(N,4,`form`,$f,P,Gp),v(N,4,`formAction`,Qf,P,Kp),v(N,4,`formEnctype`,Zf,P,qp),v(N,4,`formMethod`,Xf,P,Jp),v(N,4,`formNoValidate`,Yf,P,Yp),v(N,4,`formTarget`,Jf,P,Xp),v(N,1,`handleDisabledChange`,qf,P),v(N,1,`handleLoadingChange`,Kf,P),g(N,P),y(P,`styles`,[Al,kl,Gf]),y(P,`dependencies`,{"kk-icon":Bu,"kk-spinner":Vf}),P.define(`kk-button`);var Zp=c`
  :host {
    --kk-card-border-color: var(--kk-color-neutral-200);
    --kk-card-border-radius: var(--kk-border-radius-medium);
    --kk-card-border-width: 1px;
    --kk-card-padding: var(--kk-spacing-large);
    --kk-card-image-size: 12rem;
    /*
     * A tinta do papel sai da folha de tema, onde a receita é única para cartão,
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
   * O cartão com tema: uma faixa de acento no topo e o corpo tingido pela mesma
   * cor, desbotando para o fundo do painel.
   *
   * É a mesma gramática de kk-alert e kk-stat — faixa de acento e véu da mesma cor —,
   * e isso é de propósito: um alerta, um cartão de destaque e um indicador lado a
   * lado têm de parecer da mesma família. A receita do véu (força e alcance) está em
   * themes/kobi.css, com o porquê escrito lá; aqui fica só a montagem.
   *
   * O acento é o do papel (styles/tema.styles.ts), ou o que o app der em
   * --kk-card-accent-color, e a tinta sai dele: um segundo token por papel seria uma
   * segunda chance de as duas discordarem. Sem tema, nenhuma regra daqui se aplica.
   */
  .card--tema {
    --_acento: var(--kk-card-accent-color, var(--kk-tema-bg));
    --kk-card-tint-color: color-mix(
      in oklab,
      var(--_acento) var(--kk-card-tint-strength),
      transparent
    );

    border-block-start-width: calc(var(--kk-card-border-width) * 3);
    border-block-start-color: var(--_acento);
    background-image: linear-gradient(
      to bottom,
      var(--kk-card-tint-color),
      transparent var(--kk-card-tint-extent)
    );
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
`,Qp,$p,em,tm,nm,rm,im,am,om=class extends (tm=k,em=[D({reflect:!0})],$p=[D({reflect:!0})],Qp=[D({reflect:!0})],tm){constructor(){super(...arguments),y(this,`hasSlotController`,new uu(this,`footer`,`header`,`image`)),b(this,rm,_(nm,8,this,`vertical`)),_(nm,11,this),b(this,im,_(nm,12,this,``)),_(nm,15,this),b(this,am,_(nm,16,this,`default`)),_(nm,19,this)}render(){let e=Ol(this.tema,this.variant);return m`
      <div
        part="base"
        class=${E({card:!0,"card--horizontal":this.orientation===`horizontal`,"card--has-footer":this.hasSlotController.test(`footer`),"card--has-image":this.hasSlotController.test(`image`),"card--has-header":this.hasSlotController.test(`header`),"card--tema":e!==void 0,[`tema--${e}`]:e!==void 0})}
      >
        <slot name="image" part="image" class="card__image"></slot>
        <slot name="header" part="header" class="card__header"></slot>
        <slot part="body" class="card__body"></slot>
        <slot name="footer" part="footer" class="card__footer"></slot>
      </div>
    `}};nm=it(tm),rm=new WeakMap,im=new WeakMap,am=new WeakMap,v(nm,4,`orientation`,em,om,rm),v(nm,4,`tema`,$p,om,im),v(nm,4,`variant`,Qp,om,am),g(nm,om),y(om,`styles`,[Al,kl,Zp]),om.define(`kk-card`);var sm=c`
  :host {
    display: inline-block;
  }

  /* flex, não inline-flex: esticado pela grade (o host vira bloco), o rótulo acompanha
     a largura e a linha inteira responde ao toque. Solto, o host inline-block encolhe nele. */
  .checkbox {
    position: relative;
    display: flex;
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
`,cm=Ht(class extends Ut{constructor(e){if(super(e),e.type!==Vt.PROPERTY&&e.type!==Vt.ATTRIBUTE&&e.type!==Vt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Kt(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Ne||t===h)return t;let n=e.element,r=e.name;if(e.type===Vt.PROPERTY){if(t===n[r])return Ne}else if(e.type===Vt.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return Ne}else if(e.type===Vt.ATTRIBUTE&&n.getAttribute(r)===t+``)return Ne;return Jt(e),t}}),lm=c`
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
`,um,dm,fm,pm,mm,hm,gm,_m,vm,ym,bm,xm,Sm,Cm,wm,Tm,F,Em,Dm,Om,km,Am,jm,Mm,Nm,Pm,Fm,Im,Lm,Rm=class extends (Tm=k,wm=[Pl(`input[type="checkbox"]`)],Cm=[O()],Sm=[D()],xm=[D()],bm=[D()],ym=[D({reflect:!0})],vm=[D({type:Boolean,reflect:!0})],_m=[D({type:Boolean,reflect:!0})],gm=[D({type:Boolean,reflect:!0})],hm=[Il(`checked`)],mm=[D({reflect:!0,converter:Dd})],pm=[D({type:Boolean,reflect:!0})],fm=[D({attribute:`help-text`})],dm=[zl(`disabled`,{waitUntilFirstUpdate:!0})],um=[zl([`checked`,`indeterminate`,`value`],{waitUntilFirstUpdate:!0})],Tm){constructor(){super(...arguments),_(F,5,this),y(this,`validade`,new Wf(this,{interacaoEm:[`kk-input`]})),y(this,`hasSlotController`,new uu(this,`help-text`)),b(this,Em,_(F,8,this)),_(F,11,this),b(this,Dm,_(F,12,this,!1)),_(F,15,this),b(this,Om,_(F,16,this,``)),_(F,19,this),b(this,km,_(F,20,this,``)),_(F,23,this),b(this,Am,_(F,24,this)),_(F,27,this),b(this,jm,_(F,28,this,`medium`)),_(F,31,this),b(this,Mm,_(F,32,this,!1)),_(F,35,this),b(this,Nm,_(F,36,this,!1)),_(F,39,this),b(this,Pm,_(F,40,this,!1)),_(F,43,this),y(this,`defaultChecked`,_(F,56,this,!1)),_(F,59,this),b(this,Fm,_(F,44,this,``)),_(F,47,this),b(this,Im,_(F,48,this,!1)),_(F,51,this),b(this,Lm,_(F,52,this,``)),_(F,55,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleClick(){this.checked=!this.checked,this.indeterminate=!1,this.emit(`kk-change`)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.input.indeterminate=this.indeterminate,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return m`
      <div
        class=${E({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${E({checkbox:!0,"checkbox--checked":this.checked,"checkbox--disabled":this.disabled,"checkbox--focused":this.hasFocus,"checkbox--indeterminate":this.indeterminate,"checkbox--small":this.size===`small`,"checkbox--medium":this.size===`medium`,"checkbox--large":this.size===`large`})}
        >
          <input
            class="checkbox__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${w(this.value)}
            .indeterminate=${cm(this.indeterminate)}
            .checked=${cm(this.checked)}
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
            ${this.checked?m`
                  <kk-icon part="checked-icon" class="checkbox__checked-icon" library="system" name="check"></kk-icon>
                `:``}
            ${!this.checked&&this.indeterminate?m`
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
    `}};F=it(Tm),Em=new WeakMap,Dm=new WeakMap,Om=new WeakMap,km=new WeakMap,Am=new WeakMap,jm=new WeakMap,Mm=new WeakMap,Nm=new WeakMap,Pm=new WeakMap,Fm=new WeakMap,Im=new WeakMap,Lm=new WeakMap,v(F,4,`input`,wm,Rm,Em),v(F,4,`hasFocus`,Cm,Rm,Dm),v(F,4,`title`,Sm,Rm,Om),v(F,4,`name`,xm,Rm,km),v(F,4,`value`,bm,Rm,Am),v(F,4,`size`,ym,Rm,jm),v(F,4,`disabled`,vm,Rm,Mm),v(F,4,`checked`,_m,Rm,Nm),v(F,4,`indeterminate`,gm,Rm,Pm),v(F,4,`form`,mm,Rm,Fm),v(F,4,`required`,pm,Rm,Im),v(F,4,`helpText`,fm,Rm,Lm),v(F,1,`handleDisabledChange`,dm,Rm),v(F,1,`handleStateChange`,um,Rm),v(F,5,`defaultChecked`,hm,Rm),g(F,Rm),y(Rm,`styles`,[Al,lm,sm]),y(Rm,`dependencies`,{"kk-icon":Bu}),y(Rm,`formAssociated`,!0),Rm.define(`kk-checkbox`);var zm=c`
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
`,Bm=c`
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
`,Vm=typeof HTMLElement<`u`&&typeof HTMLElement.prototype.showPopover==`function`,Hm=`data-popover-aberto`;function Um(e){return Vm?e.matches(`:popover-open`):e.hasAttribute(Hm)}function Wm(e){Um(e)||(Vm?e.showPopover():e.setAttribute(Hm,``))}function Gm(e){Um(e)&&(Vm?e.hidePopover():e.removeAttribute(Hm))}var Km={top:`bottom`,bottom:`top`,left:`right`,right:`left`};function qm(e){return e.split(`-`)[0]}function Jm(e){return e.split(`-`)[1]}function Ym(e){return e===`top`||e===`bottom`}function Xm(e){let t=Jm(e),n=Km[qm(e)];return t===void 0?n:`${n}-${t}`}function Zm(e,t){let n={esquerda:0,topo:0,direita:window.innerWidth,base:window.innerHeight},r=e===void 0?[]:Array.isArray(e)?e:[e];for(let e of r){let t=e.getBoundingClientRect();n.esquerda=Math.max(n.esquerda,t.left),n.topo=Math.max(n.topo,t.top),n.direita=Math.min(n.direita,t.right),n.base=Math.min(n.base,t.bottom)}return{esquerda:n.esquerda+t,topo:n.topo+t,direita:n.direita-t,base:n.base-t}}function Qm(e,t,n,r,i,a){let o=qm(r),s=Jm(r),c=0,l=0;return Ym(o)?(l=o===`top`?e.top-n-i:e.bottom+i,c=s===`start`?e.left:s===`end`?e.right-t:e.left+(e.width-t)/2,c+=a):(c=o===`left`?e.left-t-i:e.right+i,l=s===`start`?e.top:s===`end`?e.bottom-n:e.top+(e.height-n)/2,l+=a),{x:c,y:l}}function $m(e,t,n,r,i){return Math.max(0,i.esquerda-e)+Math.max(0,i.topo-t)+Math.max(0,e+n-i.direita)+Math.max(0,t+r-i.base)}function eh(e,t,n,r,i,a){switch(i){case`top`:return Math.max(0,a.topo-t);case`bottom`:return Math.max(0,t+r-a.base);case`left`:return Math.max(0,a.esquerda-e);case`right`:return Math.max(0,e+n-a.direita)}}function th(e,t,n,r){let i=r.direita-r.esquerda,a=r.base-r.topo;switch(t){case`top`:return{largura:i,altura:e.top-r.topo-n};case`bottom`:return{largura:i,altura:r.base-e.bottom-n};case`left`:return{largura:e.left-r.esquerda-n,altura:a};case`right`:return{largura:r.direita-e.right-n,altura:a}}}function nh(e){let t=e.contextElement??(e instanceof Element?e:void 0);if(t===void 0)return!1;let n=t.getBoundingClientRect();if(n.width===0&&n.height===0)return!0;for(let e=t.parentElement;e!==null;e=e.parentElement){let t=getComputedStyle(e);if(!/auto|scroll|hidden|clip/.test(t.overflow+t.overflowX+t.overflowY))continue;let r=e.getBoundingClientRect();if(n.bottom<=r.top||n.top>=r.bottom||n.right<=r.left||n.left>=r.right)return!0}return!1}function rh(e,t,n){let r=n.distancia??0,i=n.desvio??0,a=e.getBoundingClientRect();if(n.espelhar!==void 0){let e=n.espelhar===`width`||n.espelhar===`both`,r=n.espelhar===`height`||n.espelhar===`both`;t.style.width=e?`${a.width}px`:``,t.style.height=r?`${a.height}px`:``}else t.style.width=``,t.style.height=``;let o=t.offsetWidth,s=t.offsetHeight,c=n.posicionamento,l=Zm(n.virarLimite,n.virarPreenchimento??0);if(n.virar===!0){let e=[n.posicionamento,...n.virarAlternativas??[Xm(n.posicionamento)]],t=n.posicionamento,u=1/0,d=!1;for(let n of e){let{x:e,y:c}=Qm(a,o,s,n,r,i);if(eh(e,c,o,s,qm(n),l)===0){t=n,d=!0;break}let f=$m(e,c,o,s,l);f<u&&(u=f,t=n)}c=d||(n.virarEstrategia??`melhor-encaixe`)===`melhor-encaixe`?t:n.posicionamento}let u=qm(c),{x:d,y:f}=Qm(a,o,s,c,r,i);if(n.deslizar===!0){let e=Zm(n.deslizarLimite,n.deslizarPreenchimento??0);Ym(u)?d=Math.min(Math.max(d,e.esquerda),Math.max(e.esquerda,e.direita-o)):f=Math.min(Math.max(f,e.topo),Math.max(e.topo,e.base-s))}let p=n.medirEspaco===!0?th(a,u,r,Zm(n.medirLimite,n.medirPreenchimento??0)):{largura:1/0,altura:1/0},ee={};if(n.seta!==void 0){let e=n.setaPreenchimento??0,t=Ym(u)?n.seta.offsetWidth:n.seta.offsetHeight;if(Ym(u)){let n=a.left+a.width/2-d-t/2;ee.x=Math.min(Math.max(n,e),o-t-e)}else{let n=a.top+a.height/2-f-t/2;ee.y=Math.min(Math.max(n,e),s-t-e)}}return{x:Math.round(d),y:Math.round(f),posicionamento:c,espacoLivre:p,ancoraOculta:nh(e),seta:ee}}function ih(e,t,n){let r=e.contextElement??(e instanceof Element?e:void 0),i=[window];for(let e=r?.parentElement??null;e!==null;e=e.parentElement){let t=getComputedStyle(e);/auto|scroll|overlay/.test(t.overflow+t.overflowX+t.overflowY)&&i.push(e)}for(let e of i)e.addEventListener(`scroll`,n,{passive:!0,capture:!0});window.addEventListener(`resize`,n,{passive:!0});let a=new ResizeObserver(n);return r!==void 0&&a.observe(r),a.observe(t),n(),()=>{for(let e of i)e.removeEventListener(`scroll`,n,{capture:!0});window.removeEventListener(`resize`,n),a.disconnect()}}function ah(e){return(Array.isArray(e)?e:String(e).split(` `)).map(e=>e.trim()).filter(e=>e!==``)}function oh(e){return typeof e==`object`&&!!e&&`getBoundingClientRect`in e&&(`contextElement`in e?e.contextElement instanceof Element:!0)}var sh,ch,lh,uh,dh,fh,ph,mh,hh,gh,_h,vh,yh,bh,xh,Sh,Ch,wh,Th,Eh,Dh,Oh,kh,Ah,jh,I,Mh,Nh,Ph,Fh,Ih,Lh,Rh,zh,Bh,Vh,Hh,Uh,Wh,Gh,Kh,qh,Jh,Yh,Xh,Zh,Qh,$h,eg,tg,L=class extends (jh=k,Ah=[Pl(`.popup`)],kh=[Pl(`.popup__arrow`)],Oh=[Pl(`.popup-hover-bridge`)],Dh=[D()],Eh=[D({type:Boolean,reflect:!0})],Th=[D({reflect:!0})],wh=[D({type:Number})],Ch=[D({type:Number})],Sh=[D({type:Boolean})],xh=[D({attribute:`arrow-placement`})],bh=[D({attribute:`arrow-padding`,type:Number})],yh=[D({type:Boolean})],vh=[D({attribute:`flip-fallback-placements`,converter:{fromAttribute:e=>e.split(` `).map(e=>e.trim()).filter(e=>e!==``),toAttribute:e=>e.join(` `)}})],_h=[D({attribute:`flip-fallback-strategy`})],gh=[D({type:Object})],hh=[D({attribute:`flip-padding`,type:Number})],mh=[D({type:Boolean})],ph=[D({type:Object})],fh=[D({attribute:`shift-padding`,type:Number})],dh=[D({attribute:`auto-size`})],uh=[D()],lh=[D({type:Object})],ch=[D({attribute:`auto-size-padding`,type:Number})],sh=[D({attribute:`hover-bridge`,type:Boolean})],jh){constructor(){super(...arguments),y(this,`anchorEl`),y(this,`cleanup`),y(this,`localize`,new wl(this)),b(this,Mh,_(I,8,this)),_(I,11,this),b(this,Nh,_(I,12,this)),_(I,15,this),b(this,Ph,_(I,16,this)),_(I,19,this),b(this,Fh,_(I,20,this)),_(I,23,this),b(this,Ih,_(I,24,this,!1)),_(I,27,this),b(this,Lh,_(I,28,this,`top`)),_(I,31,this),b(this,Rh,_(I,32,this,0)),_(I,35,this),b(this,zh,_(I,36,this,0)),_(I,39,this),b(this,Bh,_(I,40,this,!1)),_(I,43,this),b(this,Vh,_(I,44,this,`anchor`)),_(I,47,this),b(this,Hh,_(I,48,this,10)),_(I,51,this),b(this,Uh,_(I,52,this,!1)),_(I,55,this),b(this,Wh,_(I,56,this,``)),_(I,59,this),b(this,Gh,_(I,60,this,`best-fit`)),_(I,63,this),b(this,Kh,_(I,64,this)),_(I,67,this),b(this,qh,_(I,68,this,0)),_(I,71,this),b(this,Jh,_(I,72,this,!1)),_(I,75,this),b(this,Yh,_(I,76,this)),_(I,79,this),b(this,Xh,_(I,80,this,0)),_(I,83,this),b(this,Zh,_(I,84,this)),_(I,87,this),b(this,Qh,_(I,88,this)),_(I,91,this),b(this,$h,_(I,92,this)),_(I,95,this),b(this,eg,_(I,96,this,0)),_(I,99,this),b(this,tg,_(I,100,this,!1)),_(I,103,this),y(this,`updateHoverBridge`,()=>{if(this.hoverBridge&&this.anchorEl){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes(`top`)||this.placement.includes(`bottom`),r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0;n?e.top<t.top?(r=e.left,i=e.bottom,a=e.right,o=e.bottom,s=t.left,c=t.top,l=t.right,u=t.top):(r=t.left,i=t.bottom,a=t.right,o=t.bottom,s=e.left,c=e.top,l=e.right,u=e.top):e.left<t.left?(r=e.right,i=e.top,a=t.left,o=t.top,s=e.right,c=e.bottom,l=t.left,u=t.bottom):(r=t.right,i=t.top,a=e.left,o=e.top,s=t.right,c=t.bottom,l=e.left,u=e.bottom),this.style.setProperty(`--kk-popup-hover-bridge-top-left-x`,`${r}px`),this.style.setProperty(`--kk-popup-hover-bridge-top-left-y`,`${i}px`),this.style.setProperty(`--kk-popup-hover-bridge-top-right-x`,`${a}px`),this.style.setProperty(`--kk-popup-hover-bridge-top-right-y`,`${o}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-left-x`,`${s}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-left-y`,`${c}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-right-x`,`${l}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-right-y`,`${u}px`)}})}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),(e.has(`active`)||e.has(`hoverBridge`))&&this.syncTopLayer(),e.has(`active`)&&(this.active?this.start():this.stop()),e.has(`anchor`)&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}syncTopLayer(){if(!this.isConnected||!this.popup||!this.hoverBridgeEl)return;let e=this.active&&this.hoverBridge;e&&!Um(this.hoverBridgeEl)&&Gm(this.popup),e?Wm(this.hoverBridgeEl):Gm(this.hoverBridgeEl),this.active?Wm(this.popup):Gm(this.popup)}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor==`string`){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchorEl=this.anchor instanceof Element||oh(this.anchor)?this.anchor:this.querySelector(`[slot="anchor"]`);this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.active&&this.start()}start(){!this.anchorEl||!this.active||(this.cleanup=ih(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(e=>{this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute(`data-current-placement`),this.removeAttribute(`data-anchor-hidden`),this.style.removeProperty(`--kk-popup-auto-size-available-width`),this.style.removeProperty(`--kk-popup-auto-size-available-height`),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl)return;let{x:e,y:t,posicionamento:n,espacoLivre:r,ancoraOculta:i,seta:a}=rh(this.anchorEl,this.popup,{posicionamento:this.placement,distancia:this.distance,desvio:this.skidding,virar:this.flip,...this.flipFallbackPlacements.length>0?{virarAlternativas:ah(this.flipFallbackPlacements)}:{},virarEstrategia:this.flipFallbackStrategy===`best-fit`?`melhor-encaixe`:`inicial`,virarLimite:this.flipBoundary,virarPreenchimento:this.flipPadding,deslizar:this.shift,deslizarLimite:this.shiftBoundary,deslizarPreenchimento:this.shiftPadding,medirEspaco:!!this.autoSize,medirLimite:this.autoSizeBoundary,medirPreenchimento:this.autoSizePadding,...this.sync?{espelhar:this.sync}:{},...this.arrow?{seta:this.arrowEl,setaPreenchimento:this.arrowPadding}:{}});if(this.setAttribute(`data-current-placement`,n),this.toggleAttribute(`data-anchor-hidden`,i),this.autoSize===`vertical`||this.autoSize===`both`?this.style.setProperty(`--kk-popup-auto-size-available-height`,`${r.altura}px`):this.style.removeProperty(`--kk-popup-auto-size-available-height`),this.autoSize===`horizontal`||this.autoSize===`both`?this.style.setProperty(`--kk-popup-auto-size-available-width`,`${r.largura}px`):this.style.removeProperty(`--kk-popup-auto-size-available-width`),Object.assign(this.popup.style,{left:`${e}px`,top:`${t}px`}),this.arrow){let e=this.localize.dir()===`rtl`,t={top:`bottom`,right:`left`,bottom:`top`,left:`right`}[n.split(`-`)[0]],r=``,i=``,o=``,s=``;if(this.arrowPlacement===`start`){let t=typeof a.x==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``;r=typeof a.y==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``,i=e?t:``,s=e?``:t}else if(this.arrowPlacement===`end`){let t=typeof a.x==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``;i=e?``:t,s=e?t:``,o=typeof a.y==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``}else this.arrowPlacement===`center`?(s=typeof a.x==`number`?`calc(50% - var(--kk-popup-arrow-size-diagonal))`:``,r=typeof a.y==`number`?`calc(50% - var(--kk-popup-arrow-size-diagonal))`:``):(s=typeof a.x==`number`?`${a.x}px`:``,r=typeof a.y==`number`?`${a.y}px`:``);Object.assign(this.arrowEl.style,{top:r,right:i,bottom:o,left:s,[t]:`calc(var(--kk-popup-arrow-size-diagonal) * -1)`})}requestAnimationFrame(()=>this.updateHoverBridge()),this.emit(`kk-reposition`)}render(){return m`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span part="hover-bridge" class="popup-hover-bridge" popover="manual"></span>

      <div
        part="popup"
        popover="manual"
        class=${E({popup:!0,"popup--has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?m`<div part="arrow" class="popup__arrow" role="presentation"></div>`:``}
      </div>
    `}};I=it(jh),Mh=new WeakMap,Nh=new WeakMap,Ph=new WeakMap,Fh=new WeakMap,Ih=new WeakMap,Lh=new WeakMap,Rh=new WeakMap,zh=new WeakMap,Bh=new WeakMap,Vh=new WeakMap,Hh=new WeakMap,Uh=new WeakMap,Wh=new WeakMap,Gh=new WeakMap,Kh=new WeakMap,qh=new WeakMap,Jh=new WeakMap,Yh=new WeakMap,Xh=new WeakMap,Zh=new WeakMap,Qh=new WeakMap,$h=new WeakMap,eg=new WeakMap,tg=new WeakMap,v(I,4,`popup`,Ah,L,Mh),v(I,4,`arrowEl`,kh,L,Nh),v(I,4,`hoverBridgeEl`,Oh,L,Ph),v(I,4,`anchor`,Dh,L,Fh),v(I,4,`active`,Eh,L,Ih),v(I,4,`placement`,Th,L,Lh),v(I,4,`distance`,wh,L,Rh),v(I,4,`skidding`,Ch,L,zh),v(I,4,`arrow`,Sh,L,Bh),v(I,4,`arrowPlacement`,xh,L,Vh),v(I,4,`arrowPadding`,bh,L,Hh),v(I,4,`flip`,yh,L,Uh),v(I,4,`flipFallbackPlacements`,vh,L,Wh),v(I,4,`flipFallbackStrategy`,_h,L,Gh),v(I,4,`flipBoundary`,gh,L,Kh),v(I,4,`flipPadding`,hh,L,qh),v(I,4,`shift`,mh,L,Jh),v(I,4,`shiftBoundary`,ph,L,Yh),v(I,4,`shiftPadding`,fh,L,Xh),v(I,4,`autoSize`,dh,L,Zh),v(I,4,`sync`,uh,L,Qh),v(I,4,`autoSizeBoundary`,lh,L,$h),v(I,4,`autoSizePadding`,ch,L,eg),v(I,4,`hoverBridge`,sh,L,tg),g(I,L),y(L,`styles`,[Al,Bm]);var ng=c`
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
`,rg,ig,ag,og,sg,cg,lg,ug,dg,fg,pg,mg,hg,gg,_g,vg,yg,bg,xg,Sg,Cg,wg,Tg,Eg,Dg,Og,kg,Ag,jg,Mg,Ng,Pg,Fg,Ig,Lg,Rg,zg,Bg,R,Vg,Hg,Ug,Wg,Gg,Kg,qg,Jg,Yg,Xg,Zg,Qg,$g,e_,t_,n_,r_,i_,a_,o_,s_,c_,l_,u_,d_,f_,p_,m_,h_,g_,__,v_,y_,z=class extends (Bg=k,zg=[Pl(`.input__control`)],Rg=[O()],Lg=[D()],Ig=[D({reflect:!0})],Fg=[D()],Pg=[D()],Ng=[Il()],Mg=[D({reflect:!0})],jg=[D({type:Boolean,reflect:!0})],Ag=[D({type:Boolean,reflect:!0})],kg=[D()],Og=[D({attribute:`help-text`})],Dg=[D({type:Boolean})],Eg=[D({type:Boolean,reflect:!0})],Tg=[D()],wg=[D({type:Boolean,reflect:!0})],Cg=[D({attribute:`password-toggle`,type:Boolean})],Sg=[D({attribute:`password-visible`,type:Boolean})],xg=[D({attribute:`no-spin-buttons`,type:Boolean})],bg=[D({reflect:!0,converter:Dd})],yg=[D({type:Boolean,reflect:!0})],vg=[D()],_g=[D({type:Number})],gg=[D({type:Number})],hg=[D()],mg=[D()],pg=[D()],fg=[D()],dg=[D({converter:{fromAttribute:e=>e!==`off`,toAttribute:e=>e?`on`:`off`}})],ug=[D()],lg=[D({type:Boolean})],cg=[D()],sg=[D({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],og=[D()],ag=[zl(`disabled`,{waitUntilFirstUpdate:!0})],ig=[zl(`step`,{waitUntilFirstUpdate:!0})],rg=[zl(`value`,{waitUntilFirstUpdate:!0})],Bg){constructor(){super(...arguments),_(R,5,this),y(this,`validade`,new Wf(this,{interacaoEm:[`kk-blur`,`kk-input`]})),y(this,`hasSlotController`,new uu(this,`help-text`,`label`)),y(this,`localize`,new wl(this)),b(this,Vg,_(R,8,this)),_(R,11,this),b(this,Hg,_(R,12,this,!1)),_(R,15,this),b(this,Ug,_(R,16,this,``)),_(R,19,this),y(this,`__numberInput`,Object.assign(document.createElement(`input`),{type:`number`})),y(this,`__dateInput`,Object.assign(document.createElement(`input`),{type:`date`})),b(this,Wg,_(R,20,this,`text`)),_(R,23,this),b(this,Gg,_(R,24,this,``)),_(R,27,this),b(this,Kg,_(R,28,this,``)),_(R,31,this),y(this,`defaultValue`,_(R,140,this,``)),_(R,143,this),b(this,qg,_(R,32,this,`medium`)),_(R,35,this),b(this,Jg,_(R,36,this,!1)),_(R,39,this),b(this,Yg,_(R,40,this,!1)),_(R,43,this),b(this,Xg,_(R,44,this,``)),_(R,47,this),b(this,Zg,_(R,48,this,``)),_(R,51,this),b(this,Qg,_(R,52,this,!1)),_(R,55,this),b(this,$g,_(R,56,this,!1)),_(R,59,this),b(this,e_,_(R,60,this,``)),_(R,63,this),b(this,t_,_(R,64,this,!1)),_(R,67,this),b(this,n_,_(R,68,this,!1)),_(R,71,this),b(this,r_,_(R,72,this,!1)),_(R,75,this),b(this,i_,_(R,76,this,!1)),_(R,79,this),b(this,a_,_(R,80,this,``)),_(R,83,this),b(this,o_,_(R,84,this,!1)),_(R,87,this),b(this,s_,_(R,88,this)),_(R,91,this),b(this,c_,_(R,92,this)),_(R,95,this),b(this,l_,_(R,96,this)),_(R,99,this),b(this,u_,_(R,100,this)),_(R,103,this),b(this,d_,_(R,104,this)),_(R,107,this),b(this,f_,_(R,108,this)),_(R,111,this),b(this,p_,_(R,112,this)),_(R,115,this),b(this,m_,_(R,116,this,!0)),_(R,119,this),b(this,h_,_(R,120,this)),_(R,123,this),b(this,g_,_(R,124,this)),_(R,127,this),b(this,__,_(R,128,this)),_(R,131,this),b(this,v_,_(R,132,this,!0)),_(R,135,this),b(this,y_,_(R,136,this)),_(R,139,this)}get valueAsDate(){return this.__dateInput.type=this.type,this.__dateInput.value=this.value,this.input?.valueAsDate||this.__dateInput.valueAsDate}set valueAsDate(e){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=e,this.value=this.__dateInput.value}get valueAsNumber(){return this.__numberInput.value=this.value,this.input?.valueAsNumber||this.__numberInput.valueAsNumber}set valueAsNumber(e){this.__numberInput.valueAsNumber=e,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.value),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleChange(){this.value=this.input.value,this.emit(`kk-change`)}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.emit(`kk-clear`),this.emit(`kk-input`),this.emit(`kk-change`)),this.input.focus()}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleInput(){this.value=this.input.value,this.updateValidity(),this.emit(`kk-input`)}handleKeyDown(e){let t=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key===`Enter`&&!t&&setTimeout(()=>{if(!e.defaultPrevented&&!e.isComposing){let e=this._internals.form;typeof e?.requestSubmit==`function`?e.requestSubmit():e?.dispatchEvent(new Event(`submit`,{bubbles:!0,cancelable:!0}))}})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.input.disabled=this.disabled,this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}async handleValueChange(){this._internals.setFormValue(this.value),await this.updateComplete,this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){`showPicker`in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.toggleState(`--empty`,!this.value),this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value==`number`||this.value.length>0);return m`
      <div
        part="form-control"
        class=${E({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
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
            class=${E({input:!0,"input--small":this.size===`small`,"input--medium":this.size===`medium`,"input--large":this.size===`large`,"input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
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
              name=${w(this.name)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${w(this.placeholder)}
              minlength=${w(this.minlength)}
              maxlength=${w(this.maxlength)}
              min=${w(this.min)}
              max=${w(this.max)}
              step=${w(this.step)}
              .value=${cm(this.value)}
              autocapitalize=${w(this.autocapitalize)}
              autocomplete=${w(this.autocomplete)}
              autocorrect=${this.autocorrect?`on`:`off`}
              ?autofocus=${this.autofocus}
              spellcheck=${this.spellcheck}
              pattern=${w(this.pattern)}
              enterkeyhint=${w(this.enterkeyhint)}
              inputmode=${w(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @keydown=${this.handleKeyDown}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            />

            ${i?m`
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
            ${this.passwordToggle&&!this.disabled?m`
                  <button
                    part="password-toggle-button"
                    class="input__password-toggle"
                    type="button"
                    aria-label=${this.localize.term(this.passwordVisible?`hidePassword`:`showPassword`)}
                    @click=${this.handlePasswordToggle}
                    tabindex="-1"
                  >
                    ${this.passwordVisible?m`
                          <slot name="show-password-icon">
                            <kk-icon name="eye-off" library="system"></kk-icon>
                          </slot>
                        `:m`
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
    `}};R=it(Bg),Vg=new WeakMap,Hg=new WeakMap,Ug=new WeakMap,Wg=new WeakMap,Gg=new WeakMap,Kg=new WeakMap,qg=new WeakMap,Jg=new WeakMap,Yg=new WeakMap,Xg=new WeakMap,Zg=new WeakMap,Qg=new WeakMap,$g=new WeakMap,e_=new WeakMap,t_=new WeakMap,n_=new WeakMap,r_=new WeakMap,i_=new WeakMap,a_=new WeakMap,o_=new WeakMap,s_=new WeakMap,c_=new WeakMap,l_=new WeakMap,u_=new WeakMap,d_=new WeakMap,f_=new WeakMap,p_=new WeakMap,m_=new WeakMap,h_=new WeakMap,g_=new WeakMap,__=new WeakMap,v_=new WeakMap,y_=new WeakMap,v(R,4,`input`,zg,z,Vg),v(R,4,`hasFocus`,Rg,z,Hg),v(R,4,`title`,Lg,z,Ug),v(R,4,`type`,Ig,z,Wg),v(R,4,`name`,Fg,z,Gg),v(R,4,`value`,Pg,z,Kg),v(R,4,`size`,Mg,z,qg),v(R,4,`filled`,jg,z,Jg),v(R,4,`pill`,Ag,z,Yg),v(R,4,`label`,kg,z,Xg),v(R,4,`helpText`,Og,z,Zg),v(R,4,`clearable`,Dg,z,Qg),v(R,4,`disabled`,Eg,z,$g),v(R,4,`placeholder`,Tg,z,e_),v(R,4,`readonly`,wg,z,t_),v(R,4,`passwordToggle`,Cg,z,n_),v(R,4,`passwordVisible`,Sg,z,r_),v(R,4,`noSpinButtons`,xg,z,i_),v(R,4,`form`,bg,z,a_),v(R,4,`required`,yg,z,o_),v(R,4,`pattern`,vg,z,s_),v(R,4,`minlength`,_g,z,c_),v(R,4,`maxlength`,gg,z,l_),v(R,4,`min`,hg,z,u_),v(R,4,`max`,mg,z,d_),v(R,4,`step`,pg,z,f_),v(R,4,`autocapitalize`,fg,z,p_),v(R,4,`autocorrect`,dg,z,m_),v(R,4,`autocomplete`,ug,z,h_),v(R,4,`autofocus`,lg,z,g_),v(R,4,`enterkeyhint`,cg,z,__),v(R,4,`spellcheck`,sg,z,v_),v(R,4,`inputmode`,og,z,y_),v(R,1,`handleDisabledChange`,ag,z),v(R,1,`handleStepChange`,ig,z),v(R,1,`handleValueChange`,rg,z),v(R,5,`defaultValue`,Ng,z),g(R,z),y(z,`styles`,[Al,lm,ng]),y(z,`dependencies`,{"kk-icon":Bu}),y(z,`formAssociated`,!0);var b_=c`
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
    background-color: var(--kk-tema-bg);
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
`,x_={dias:new Set,faixas:[]};function S_(e){let t=Array.isArray(e)?e:String(e??``).split(/[\s,]+/),n=new Set,r=[];for(let e of t){let[t=``,i]=e.trim().split(`:`);i===void 0?Us(t)&&n.add(t):Us(t)&&Us(i)&&r.push(t<=i?[t,i]:[i,t])}return{dias:n,faixas:r}}function C_(e,t){return e.dias.has(t)||e.faixas.some(([e,n])=>t>=e&&t<=n)}function w_(e){return e.dias.size===0&&e.faixas.length===0}function T_(e){let t=Array.isArray(e)?e:String(e??``).split(/[\s,]+/);return[...new Set(t.map(Number).filter(e=>Number.isInteger(e)&&e>=0&&e<=6))]}function E_(e){return e-(e%12+12)%12}function D_(e,t){return t.min!==void 0&&t.min!==``&&e<t.min||t.max!==void 0&&t.max!==``&&e>t.max||t.passadoDesabilitado&&e<t.hoje||t.hojeDesabilitado&&e===t.hoje||t.diasDesabilitados.includes(ec(e))||!w_(t.permitidas)&&!C_(t.permitidas,e)?!0:C_(t.desabilitadas,e)}function O_(e,t,n=366){let r=e;for(let i=1;i<=n;i++){let n=Gs(e,-i);if(D_(n,t))break;r=n}let i=e;for(let r=1;r<=n;r++){let n=Gs(e,r);if(D_(n,t))break;i=n}return[r,i]}function k_(e){let t=String(e??``).split(/\s+/).map(e=>e.slice(0,10)).filter(Us);return[...new Set(t)].sort()}function A_(e){return/T(\d{2}:\d{2})/.exec(String(e??``))?.[1]??``}var j_={fromAttribute:e=>(e??``).split(/[\s,]+/).filter(Boolean)},M_={fromAttribute:e=>T_(e)};function N_(e){return[Number(e.slice(0,4)),Number(e.slice(5,7))]}var P_,F_,I_,L_,R_,z_,B_,V_,H_,U_,W_,G_,K_,q_,J_,Y_,X_,Z_,Q_,$_,e1,t1,n1,r1,i1,a1,o1,s1,c1,l1,u1,d1,f1,p1,m1,h1,g1,_1,v1,y1,b1,x1,B,S1,C1,w1,T1,E1,D1,O1,k1,A1,j1,M1,N1,P1,F1,I1,L1,R1,z1,B1,V1,H1,U1,W1,G1,K1,q1,J1,Y1,X1,Z1,Q1,$1,e0,t0,n0,r0,i0,a0,o0,s0,V=class extends (x1=k,b1=[O()],y1=[O()],v1=[O()],_1=[O()],g1=[O()],h1=[D()],m1=[D()],p1=[Il()],f1=[D({reflect:!0})],d1=[D({reflect:!0})],u1=[D({type:Number})],l1=[D({type:Number})],c1=[D()],s1=[D()],o1=[D()],a1=[D({attribute:`first-day-of-week`,type:Number})],i1=[D({attribute:`disabled-dates`,converter:j_})],r1=[D({attribute:`enabled-dates`,converter:j_})],n1=[D({attribute:`disabled-weekdays`,converter:M_})],t1=[D({attribute:`disable-past`,type:Boolean})],e1=[D({attribute:`disable-today`,type:Boolean})],$_=[D({attribute:`contiguous-range`,type:Boolean})],Q_=[D({attribute:`hide-outside-days`,type:Boolean})],Z_=[D({attribute:`week-numbers`,type:Boolean})],X_=[D({converter:M_})],Y_=[D({converter:j_})],J_=[D({attribute:!1})],q_=[D({attribute:!1})],K_=[D({attribute:`no-deselect`,type:Boolean})],G_=[D({type:Boolean,reflect:!0})],W_=[D({type:Boolean})],U_=[D({type:Number})],H_=[D({attribute:`with-time`,type:Boolean})],V_=[D({attribute:`time-min`})],B_=[D({attribute:`time-max`})],z_=[D({attribute:`time-step`,type:Number})],R_=[D()],L_=[D({type:Boolean,reflect:!0})],I_=[D({type:Boolean,reflect:!0})],F_=[D({type:Boolean,reflect:!0})],P_=[D({reflect:!0,converter:Dd})],x1){constructor(){super(...arguments),y(this,`localize`,new wl(this)),y(this,`validade`,new Wf(this,{interacaoEm:[`kk-change`]})),b(this,S1,_(B,8,this,``)),_(B,11,this),b(this,C1,_(B,12,this,`dias`)),_(B,15,this),b(this,w1,_(B,16,this,``)),_(B,19,this),b(this,T1,_(B,20,this,``)),_(B,23,this),b(this,E1,_(B,24,this,``)),_(B,27,this),y(this,`focarDepois`,!1),y(this,`direcao`,0),y(this,`trocouDeVista`,!1),y(this,`ultimoValor`,``),y(this,`toque`,null),y(this,`ignorarClique`,!1),b(this,D1,_(B,28,this,``)),_(B,31,this),b(this,O1,_(B,32,this,``)),_(B,35,this),y(this,`defaultValue`,_(B,168,this,``)),_(B,171,this),b(this,k1,_(B,36,this,`day`)),_(B,39,this),b(this,A1,_(B,40,this,`single`)),_(B,43,this),b(this,j1,_(B,44,this,1)),_(B,47,this),b(this,M1,_(B,48,this,1)),_(B,51,this),b(this,N1,_(B,52,this,``)),_(B,55,this),b(this,P1,_(B,56,this,``)),_(B,59,this),b(this,F1,_(B,60,this,``)),_(B,63,this),b(this,I1,_(B,64,this)),_(B,67,this),b(this,L1,_(B,68,this,[])),_(B,71,this),b(this,R1,_(B,72,this,[])),_(B,75,this),b(this,z1,_(B,76,this,[])),_(B,79,this),b(this,B1,_(B,80,this,!1)),_(B,83,this),b(this,V1,_(B,84,this,!1)),_(B,87,this),b(this,H1,_(B,88,this,!1)),_(B,91,this),b(this,U1,_(B,92,this,!1)),_(B,95,this),b(this,W1,_(B,96,this,!1)),_(B,99,this),b(this,G1,_(B,100,this)),_(B,103,this),b(this,K1,_(B,104,this,[])),_(B,107,this),b(this,q1,_(B,108,this,{})),_(B,111,this),b(this,J1,_(B,112,this)),_(B,115,this),b(this,Y1,_(B,116,this,!1)),_(B,119,this),b(this,X1,_(B,120,this,!1)),_(B,123,this),b(this,Z1,_(B,124,this,!1)),_(B,127,this),b(this,Q1,_(B,128,this,200)),_(B,131,this),b(this,$1,_(B,132,this,!1)),_(B,135,this),b(this,e0,_(B,136,this,``)),_(B,139,this),b(this,t0,_(B,140,this,``)),_(B,143,this),b(this,n0,_(B,144,this,1)),_(B,147,this),b(this,r0,_(B,148,this,``)),_(B,151,this),b(this,i0,_(B,152,this,!1)),_(B,155,this),b(this,a0,_(B,156,this,!1)),_(B,159,this),b(this,o0,_(B,160,this,!1)),_(B,163,this),b(this,s0,_(B,164,this,``)),_(B,167,this),y(this,`conjuntoDesabilitado`,x_),y(this,`conjuntoPermitido`,x_),y(this,`conjuntoDeFeriados`,x_),y(this,`regrasDoDesenho`,null),y(this,`mensagemPropria`,``),y(this,`recolhendo`,!1),y(this,`focoVisivel`,``)}get selectedDates(){return this.type===`month`||this.type===`year`?this.value.split(/\s+/).filter(Boolean).sort():k_(this.value)}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get hoje(){return this.today||Bs()}get primeiroDia(){let e=this.firstDayOfWeek;return e!==void 0&&Number.isInteger(e)&&e>=0&&e<=6?e:gc(this.localize.lang()).primeiro}get fimDeSemana(){return this.weekends??[...gc(this.localize.lang()).fimDeSemana]}get regras(){let e={min:this.min,max:this.max,hoje:this.hoje,desabilitadas:this.conjuntoDesabilitado,permitidas:this.conjuntoPermitido,diasDesabilitados:this.disabledWeekdays,passadoDesabilitado:this.disablePast,hojeDesabilitado:this.disableToday},[t,n]=this.selectedDates;if(this.selection===`range`&&this.contiguousRange&&t!==void 0&&n===void 0){let[n,r]=O_(t,e);return{...e,min:n,max:r}}return e}desabilitado(e){return this.regrasDoDesenho??=this.regras,D_(e,this.regrasDoDesenho)}willUpdate(e){super.willUpdate(e),this.regrasDoDesenho=null,e.has(`disabledDates`)&&(this.conjuntoDesabilitado=S_(this.disabledDates)),e.has(`enabledDates`)&&(this.conjuntoPermitido=S_(this.enabledDates)),e.has(`holidays`)&&(this.conjuntoDeFeriados=S_(this.holidays)),e.has(`type`)&&(this.vista=this.type===`month`?`meses`:this.type===`year`?`anos`:`dias`);let t=e.has(`value`)&&this.value!==this.ultimoValor,n=e.has(`type`)&&!this.recolhendo;this.recolhendo=!1,(this.ancora===``||n||t)&&(this.ultimoValor=this.value,this.mostrarData(this.selectedDates[0]??this.hoje,this.ancora!==``&&!e.has(`type`)))}firstUpdated(){this.atualizarFormulario()}updated(e){super.updated(e),e.has(`disabled`)&&this.toggleState(`--disabled`,this.disabled),(e.has(`value`)||e.has(`required`)||e.has(`selection`))&&this.atualizarFormulario(),this.focarDepois&&(this.focarDepois=!1,this.shadowRoot?.querySelector(`[data-foco]`)?.focus()),(this.direcao!==0||this.trocouDeVista)&&(this.animarCorpo(),this.direcao=0,this.trocouDeVista=!1)}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this.horaPendente=``}atualizarFormulario(){let e=this.selectedDates;if(this.name!==``&&e.length>1){let t=new FormData;for(let n of e)t.append(this.name,n);this._internals.setFormValue(t)}else this._internals.setFormValue(this.value===``?null:this.value);this.updateValidity()}updateValidity(){let e=this.selectedDates,t={},n=``;this.mensagemPropria===``?this.required&&e.length===0?(t={valueMissing:!0},n=this.localize.term(`valueMissing`)):this.selection===`range`&&e.length===1&&(t={tooShort:!0},n=this.localize.term(`calendarRangeIncomplete`)):(t={customError:!0},n=this.mensagemPropria),this.validade.aplicar(n===``,(e,t)=>this.toggleState(e,t));let r=this.shadowRoot?.querySelector(`[data-foco]`)??void 0;this._internals.setValidity(t,n,r)}setCustomValidity(e){this.mensagemPropria=e,this.updateValidity()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}getForm(){return this._internals.form}showDate(e){/^\d{4}(-\d{2}(-\d{2})?)?/.test(e)&&this.mostrarData(e,!0)}focus(e){let t=this.shadowRoot?.querySelector(`[data-foco]`);t?t.focus(e):(this.focarDepois=!0,this.requestUpdate())}mostrarData(e,t){let n=/^\d{4}$/.test(e)?`${e}-01-01`:/^\d{4}-\d{2}$/.test(e)?`${e}-01`:e,r=this.limitar(n.slice(0,10));if(this.type===`week`){let e=tc(r,this.primeiroDia);t&&nc(this.ancora||e,this.primeiroDia).includes(r)||(this.ancora=e)}else if(this.vista===`anos`)this.ancora=String(E_(Number(r.slice(0,4))));else if(this.vista===`meses`)this.ancora=r.slice(0,4);else{let e=r.slice(0,7),n=Array.from({length:this.quantosMeses},(t,n)=>Ys(this.ancora||e,n));t&&n.includes(e)||(this.ancora=e)}this.foco=this.type===`month`?r.slice(0,7):this.type===`year`?r.slice(0,4):r}limitar(e){return this.min!==``&&e<this.min?this.min:this.max!==``&&e>this.max?this.max:e}get quantosMeses(){return this.type===`day`?Math.max(1,Math.min(12,Math.trunc(this.months)||1)):1}navegar(e){let t=this.ancoraVizinha(e);t!==null&&(this.direcao=e,this.ancora=t,this.foco=this.focoNaAncora(),this.anunciarNavegacao())}ancoraVizinha(e){if(this.vista===`anos`){let t=Number(this.ancora)+e*12;return this.min!==``&&t+11<Number(this.min.slice(0,4))||this.max!==``&&t>Number(this.max.slice(0,4))?null:String(t)}if(this.vista===`meses`){let t=Number(this.ancora)+e;return this.min!==``&&t<Number(this.min.slice(0,4))||this.max!==``&&t>Number(this.max.slice(0,4))?null:String(t)}if(this.type===`week`){let t=Gs(this.ancora,e*7);return this.min!==``&&Gs(t,6)<this.min||this.max!==``&&t>this.max?null:t}let t=Math.max(1,Math.trunc(this.step)||1),n=Ys(this.ancora,e*t),r=Ys(n,this.quantosMeses-1);return this.min!==``&&Js(r,31)<this.min||this.max!==``&&`${n}-01`>this.max?null:n}focoNaAncora(){if(this.vista===`anos`)return this.ancora;if(this.vista===`meses`)return`${this.ancora}-${(this.foco.slice(5,7)||`01`).padEnd(2,`0`)}`;if(this.type===`week`){let e=(ec(this.foco||this.ancora)-this.primeiroDia+7)%7;return this.limitar(Gs(this.ancora,e))}let e=Number(this.foco.slice(8,10))||1,t=this.ancora;return this.limitar(Js(t,e))}anunciarNavegacao(){let[e=0,t=1]=(this.type===`week`?ac(nc(this.ancora,this.primeiroDia)):this.ancora).split(`-`).map(Number);this.emit(`kk-calendar-navigate`,{detail:{year:e,month:t,type:this.type}})}abrirVista(e){if(this.disabled)return;let t=this.type===`week`?ac(nc(this.ancora,this.primeiroDia)):this.ancora;this.vista=e,this.trocouDeVista=!0,e===`meses`?(this.ancora=t.slice(0,4),this.foco=t.slice(0,7)):e===`anos`&&(this.ancora=String(E_(Number(t.slice(0,4)))),this.foco=t.slice(0,4)),this.focarDepois=!0}voltarAosDias(e){this.vista=`dias`,this.trocouDeVista=!0;let t=this.limitar(`${e}-01`);this.ancora=this.type===`week`?tc(t,this.primeiroDia):e,this.foco=t,this.focarDepois=!0,this.anunciarNavegacao()}alternarRecolhido(){if(this.recolhendo=!0,this.type===`day`){let e=this.selectedDates.filter(e=>e.startsWith(this.ancora)),t=this.hoje.startsWith(this.ancora)?this.hoje:void 0,n=e[0]??t??`${this.ancora}-01`;this.type=`week`,this.ancora=tc(n,this.primeiroDia),this.foco=n}else{let e=ac(nc(this.ancora,this.primeiroDia));this.type=`day`,this.ancora=e}this.trocouDeVista=!0,this.anunciarNavegacao()}animarCorpo(){if(this.animation<=0||ff())return;let e=this.shadowRoot?.querySelector(`.calendario__corpo`);if(!e||typeof e.animate!=`function`)return;let t=this.localize.dir()===`rtl`?-1:1,n=this.direcao*t*16;e.animate([{opacity:0,transform:`translateX(${n}px)`},{opacity:1,transform:`none`}],{duration:this.animation,easing:`cubic-bezier(0.4, 0, 0.2, 1)`})}gravar(e,t){let n=[...new Set(e)].sort().join(` `),r=this.horaPendente||A_(this.value);this.withTime&&this.selection===`single`&&n!==``&&r!==``&&(n=`${n}T${r}`),n!==this.value&&(this.value=n,this.ultimoValor=n,this.emit(`kk-input`),t&&this.emit(`kk-change`))}escolherDia(e){if(this.disabled||this.readonly||this.desabilitado(e))return;let t=this.selectedDates,n=t.includes(e);switch(this.selection){case`single`:n&&!this.noDeselect?this.gravar([],!0):this.gravar([e],!0);break;case`multiple`:n&&!this.noDeselect?this.gravar(t.filter(t=>t!==e),!0):n||this.gravar([...t,e],!0);break;case`range`:{let[n,r]=t;n===void 0||r!==void 0?this.gravar([e],!1):e===n?this.noDeselect||this.gravar([],!0):this.gravar([n,e],!0),this.pairando=``;break}}if(this.type===`day`&&this.vista===`dias`){let t=e.slice(0,7);Array.from({length:this.quantosMeses},(e,t)=>Ys(this.ancora,t)).includes(t)||(this.direcao=t<this.ancora?-1:1,this.ancora=t<this.ancora?t:Ys(t,-(this.quantosMeses-1)),this.anunciarNavegacao())}this.foco=e}escolherMes(e){if(!(this.disabled||this.mesForaDoAlcance(e))){if(this.type===`month`){if(this.readonly||this.selection===`none`)return;let t=this.value===e;this.gravarSimples(t&&!this.noDeselect?``:e),this.foco=e;return}this.voltarAosDias(e)}}escolherAno(e){if(this.disabled||this.anoForaDoAlcance(e))return;if(this.type===`year`){if(this.readonly||this.selection===`none`)return;let t=this.value===e;this.gravarSimples(t&&!this.noDeselect?``:e),this.foco=e;return}let t=`${e}-${(this.foco.slice(5,7)||`01`).padEnd(2,`0`)}`;this.type===`month`?(this.vista=`meses`,this.ancora=e,this.foco=t,this.trocouDeVista=!0,this.focarDepois=!0):this.voltarAosDias(this.mesForaDoAlcance(t)?this.limitar(`${t}-01`).slice(0,7):t)}gravarSimples(e){e!==this.value&&(this.value=e,this.ultimoValor=e,this.emit(`kk-input`),this.emit(`kk-change`))}mesForaDoAlcance(e){return this.min!==``&&e<this.min.slice(0,7)||this.max!==``&&e>this.max.slice(0,7)}anoForaDoAlcance(e){return this.min!==``&&e<this.min.slice(0,4)||this.max!==``&&e>this.max.slice(0,4)}aoEscolherHora(e){let t=e.target.value;this.horaPendente=t;let[n]=this.selectedDates;if(n===void 0||this.readonly||this.disabled)return;let r=t===``?n:`${n}T${t}`;r!==this.value&&this.gravarSimples(r)}clicarNaSemana(e){if(this.disabled)return;let{ano:t,semana:n}=ic(e),r=new CustomEvent(`kk-calendar-week`,{bubbles:!0,composed:!0,cancelable:!0,detail:{year:t,week:n,dates:e}});if(!this.dispatchEvent(r)||this.readonly)return;let i=e.filter(e=>!this.desabilitado(e));i.length!==0&&(this.selection===`range`?this.gravar([i[0]??``,i.at(-1)??``],!0):this.selection===`multiple`&&this.gravar([...this.selectedDates,...i],!0))}clicarNoDiaDaSemana(e,t){let n=oc(t).filter(t=>ec(t)===e);this.emit(`kk-calendar-weekday`,{detail:{weekday:e,dates:n}})}aoTeclarNosDias(e){let t=this.localize.dir()===`rtl`?-1:1,n=this.foco,r=null;switch(e.key){case`ArrowLeft`:r=Gs(n,-t);break;case`ArrowRight`:r=Gs(n,t);break;case`ArrowUp`:r=Gs(n,-7);break;case`ArrowDown`:r=Gs(n,7);break;case`Home`:r=tc(n,this.primeiroDia);break;case`End`:r=Gs(tc(n,this.primeiroDia),6);break;case`PageUp`:r=Ks(n,e.shiftKey?-12:-1);break;case`PageDown`:r=Ks(n,e.shiftKey?12:1);break;case`Enter`:case` `:e.preventDefault(),this.escolherDia(n);return;default:return}e.preventDefault(),this.moverFoco(this.limitar(r))}moverFoco(e){if(this.type===`week`)nc(this.ancora,this.primeiroDia).includes(e)||(this.direcao=e<this.ancora?-1:1,this.ancora=tc(e,this.primeiroDia),this.anunciarNavegacao());else{let t=e.slice(0,7);Array.from({length:this.quantosMeses},(e,t)=>Ys(this.ancora,t)).includes(t)||(this.direcao=t<this.ancora?-1:1,this.ancora=t<this.ancora?t:Ys(t,-(this.quantosMeses-1)),this.anunciarNavegacao())}this.foco=e,this.selection===`range`&&(this.pairando=e),this.focarDepois=!0}aoTeclarNaEscolha(e,t){let n=this.vista===`anos`,r=this.localize.dir()===`rtl`?-1:1,i=Number(n?this.foco:this.foco.slice(5,7)),a=0;switch(e.key){case`ArrowLeft`:a=-r;break;case`ArrowRight`:a=r;break;case`ArrowUp`:a=-t;break;case`ArrowDown`:a=t;break;case`Enter`:case` `:e.preventDefault(),n?this.escolherAno(this.foco):this.escolherMes(this.foco);return;case`Escape`:if(this.type!==`day`&&this.type!==`week`)return;e.preventDefault(),this.voltarAosDias((this.type===`week`?ac(nc(this.ancora,this.primeiroDia)):this.ancora).slice(0,7));return;default:return}if(e.preventDefault(),n){let e=i+a;if(this.anoForaDoAlcance(String(e)))return;let t=E_(e);String(t)!==this.ancora&&(this.direcao=a<0?-1:1,this.ancora=String(t)),this.foco=String(e)}else{let e=Ys(this.foco.slice(0,7),a);if(this.mesForaDoAlcance(e))return;e.slice(0,4)!==this.ancora&&(this.direcao=a<0?-1:1,this.ancora=e.slice(0,4)),this.foco=e}this.focarDepois=!0}aoApertar(e){!this.swipe||e.button!==0||(this.toque={x:e.clientX,y:e.clientY,id:e.pointerId})}aoSoltar(e){let t=this.toque;if(this.toque=null,!this.swipe||t===null||t.id!==e.pointerId)return;let n=e.clientX-t.x,r=e.clientY-t.y,i=e.currentTarget.clientWidth||1;if(Math.abs(n)<Math.max(40,i/4)||Math.abs(n)<Math.abs(r))return;this.ignorarClique=!0,window.setTimeout(()=>{this.ignorarClique=!1});let a=this.localize.dir()===`rtl`?-1:1;this.navegar(n*a<0?1:-1)}aoClicarNoDia(e){this.ignorarClique||this.escolherDia(e)}desenharCabecalho(e,t,n,r){let i=this.localize.dir()===`rtl`,a=this.ancoraVizinha(-1)===null,o=this.ancoraVizinha(1)===null,[s,c]=this.vista===`anos`?[`calendarPreviousYears`,`calendarNextYears`]:this.vista===`meses`?[`calendarPreviousYear`,`calendarNextYear`]:this.type===`week`?[`calendarPreviousWeek`,`calendarNextWeek`]:[`calendarPreviousMonth`,`calendarNextMonth`];return m`
      <div part="header" class="calendario__cabecalho">
        ${n?m`<kk-icon-button
              part="nav-button"
              class="calendario__seta"
              name=${i?`chevron-right`:`chevron-left`}
              library="system"
              label=${this.localize.term(s)}
              ?disabled=${a||this.disabled}
              @click=${()=>this.navegar(-1)}
            ></kk-icon-button>`:m`<span class="calendario__seta-vazia"></span>`}
        <div class="calendario__titulo" aria-live="polite">${this.desenharTitulo(e,t)}</div>
        ${r?m`<kk-icon-button
              part="nav-button"
              class="calendario__seta"
              name=${i?`chevron-left`:`chevron-right`}
              library="system"
              label=${this.localize.term(c)}
              ?disabled=${o||this.disabled}
              @click=${()=>this.navegar(1)}
            ></kk-icon-button>`:m`<span class="calendario__seta-vazia"></span>`}
      </div>
    `}desenharTitulo(e,t){if(this.vista===`anos`){let e=Number(this.ancora);return m`<span part="title" class="calendario__rotulo">${e} – ${e+11}</span>`}let n=t.slice(0,4),r=m`<button
      part="title"
      type="button"
      class="calendario__botao-titulo"
      aria-label=${`${this.localize.term(`calendarChooseYear`)}: ${n}`}
      ?disabled=${this.disabled}
      @click=${()=>this.abrirVista(`anos`)}
    >
      ${n}
    </button>`;return this.vista===`meses`?r:m`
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
    `}desenharDiasDaSemana(e){let t=nc(`${e}-01`,this.primeiroDia);return m`
      <div class="calendario__fileira calendario__fileira--cabecalho" role="row">
        ${this.weekNumbers?m`<span
              class="calendario__semana-rotulo"
              role="columnheader"
              aria-label=${this.localize.term(`calendarWeek`)}
            >#</span>`:h}
        ${t.map(t=>m`<span class="calendario__cabeca" role="columnheader">
            <button
              part="weekday"
              type="button"
              class="calendario__dia-da-semana"
              tabindex="-1"
              aria-label=${this.localize.escrita().diaDaSemanaDe(t)}
              @click=${()=>this.clicarNoDiaDaSemana(ec(t),e)}
            >
              ${this.localize.escrita().inicialDe(t)}
            </button>
          </span>`)}
      </div>
    `}desenharSemana(e,t){let{semana:n}=ic(e);return m`
      <div class="calendario__fileira" role="row">
        ${this.weekNumbers?m`<span class="calendario__cabeca" role="rowheader">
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
            </span>`:h}
        ${e.map(e=>this.desenharDia(e,t))}
      </div>
    `}desenharDia(e,t){let n=t!==null&&!e.startsWith(t);if(n&&this.hideOutsideDays)return m`<span class="calendario__dia calendario__dia--vazio" role="gridcell"></span>`;let r=this.selectedDates,[i,a]=r,o=this.selection===`range`,s=r.includes(e),c=o&&(e===i||e===a),l=o&&i!==void 0&&a===void 0&&this.pairando!==``?this.pairando:``,[u,d]=l!==``&&i!==void 0?[i,l].sort():[i,a],f=o&&u!==void 0&&d!==void 0&&e>u&&e<d,p=f&&a===void 0,ee=this.desabilitado(e),te=this.annotations[e],ne=this.fimDeSemana.includes(ec(e)),re=C_(this.conjuntoDeFeriados,e),ie=e===this.focoVisivel&&!n,ae=this.dayContent?.(e),oe=this.localize.escrita().dataLonga(e,{comAno:!0}),se=o&&e===l&&i!==void 0?this.localize.term(`calendarRangeDays`,Math.abs(Xs(i,e))+1):``;return m`<div
      part="day"
      class=${E({calendario__dia:!0,"calendario__dia--fora":n,"calendario__dia--hoje":e===this.hoje,"calendario__dia--escolhido":s&&(!o||c),"calendario__dia--inicio":o&&e===(u??i),"calendario__dia--fim":o&&d!==void 0&&e===d,"calendario__dia--na-faixa":f,"calendario__dia--previa":p,"calendario__dia--desabilitado":ee,"calendario__dia--fim-de-semana":ne,"calendario__dia--feriado":re})}
      role="gridcell"
      tabindex=${ie?`0`:`-1`}
      ?data-foco=${ie}
      data-data=${e}
      data-dica=${se||h}
      title=${te?.label??h}
      aria-label=${te?.label?`${oe}, ${te.label}`:oe}
      aria-selected=${this.selection===`none`?h:s||f?`true`:`false`}
      aria-disabled=${ee?`true`:`false`}
      aria-current=${e===this.hoje?`date`:h}
      @click=${()=>this.aoClicarNoDia(e)}
      @pointerenter=${()=>{o&&i!==void 0&&a===void 0&&(this.pairando=e)}}
      @focus=${()=>{this.foco=e}}
    >
      <span class="calendario__numero">${Number(e.slice(8,10))}</span>
      ${te?m`<span class="calendario__marca tema--${Ol(te.tema,te.variant)??`primary`}" aria-hidden="true"></span>`:h}
      ${ae==null||ae===``?h:m`<span class="calendario__extra">${ae}</span>`}
    </div>`}desenharMes(e,t){let n=this.localize.escrita().mes(N_(e)[1]),r=rc(e,this.primeiroDia);return m`
      <div part="month" class="calendario__mes">
        ${this.desenharCabecalho(n,e,t===0,t===this.quantosMeses-1)}
        <div
          class="calendario__grade"
          role="grid"
          aria-label=${this.localize.escrita().mesEAno(...N_(e))}
          aria-multiselectable=${this.selection===`multiple`||this.selection===`range`?`true`:h}
          aria-readonly=${this.readonly||this.selection===`none`?`true`:h}
          @keydown=${this.aoTeclarNosDias}
          @pointerleave=${()=>{this.pairando=``}}
        >
          ${this.desenharDiasDaSemana(e)}
          ${r.map(t=>this.desenharSemana(t,e))}
        </div>
      </div>
    `}desenharSemanaSo(){let e=nc(this.ancora,this.primeiroDia),t=ac(e),n=this.localize.escrita().mes(N_(t)[1]);return m`
      <div part="month" class="calendario__mes">
        ${this.desenharCabecalho(n,t,!0,!0)}
        <div
          class="calendario__grade"
          role="grid"
          aria-label=${this.localize.escrita().mesEAno(...N_(t))}
          aria-multiselectable=${this.selection===`multiple`||this.selection===`range`?`true`:h}
          @keydown=${this.aoTeclarNosDias}
          @pointerleave=${()=>{this.pairando=``}}
        >
          ${this.desenharDiasDaSemana(t)} ${this.desenharSemana(e,null)}
        </div>
      </div>
    `}desenharMeses(){let e=this.ancora,t=this.type===`month`?this.selectedDates:[];return m`
      <div part="month" class="calendario__mes">
        ${this.desenharCabecalho(``,`${e}-01`,!0,!0)}
        <div class="calendario__escolha" role="grid" aria-label=${e} @keydown=${e=>this.aoTeclarNaEscolha(e,3)}>
          ${[0,1,2,3].map(n=>m`<div class="calendario__fileira-de-escolha" role="row">
              ${[0,1,2].map(r=>{let i=`${e}-${String(n*3+r+1).padStart(2,`0`)}`,a=this.mesForaDoAlcance(i),o=t.includes(i),s=i===this.foco;return m`<div
                  part="picker-cell"
                  class=${E({calendario__celula:!0,"calendario__celula--escolhida":o,"calendario__celula--atual":this.hoje.startsWith(i),"calendario__celula--desabilitada":a})}
                  role="gridcell"
                  tabindex=${s?`0`:`-1`}
                  ?data-foco=${s}
                  aria-selected=${o?`true`:`false`}
                  aria-disabled=${a?`true`:`false`}
                  aria-label=${this.localize.escrita().mesEAno(...N_(i))}
                  @click=${()=>this.escolherMes(i)}
                  @focus=${()=>{this.foco=i}}
                >
                  ${this.localize.escrita().mesCurto(N_(i)[1])}
                </div>`})}
            </div>`)}
        </div>
      </div>
    `}desenharAnos(){let e=Number(this.ancora),t=this.type===`year`?this.selectedDates:[];return m`
      <div part="month" class="calendario__mes">
        ${this.desenharCabecalho(``,`${e}-01`,!0,!0)}
        <div
          class="calendario__escolha"
          role="grid"
          aria-label=${`${e} \u2013 ${e+11}`}
          @keydown=${e=>this.aoTeclarNaEscolha(e,3)}
        >
          ${[0,1,2,3].map(n=>m`<div class="calendario__fileira-de-escolha" role="row">
              ${[0,1,2].map(r=>{let i=String(e+n*3+r),a=this.anoForaDoAlcance(i),o=t.includes(i),s=i===this.foco;return m`<div
                  part="picker-cell"
                  class=${E({calendario__celula:!0,"calendario__celula--escolhida":o,"calendario__celula--atual":this.hoje.startsWith(i),"calendario__celula--desabilitada":a})}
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
    `}desenharRodape(){let e=this.withTime&&this.selection===`single`&&(this.type===`day`||this.type===`week`),t=this.collapsible&&this.quantosMeses===1&&(this.type===`day`||this.type===`week`);if(!e&&!t)return h;let[n]=this.selectedDates,r=A_(this.value)||this.horaPendente;return m`
      <div part="footer" class="calendario__rodape">
        ${e?m`<kk-input
              part="time"
              class="calendario__hora"
              type="time"
              size="small"
              label=${this.localize.term(`calendarTime`)}
              .value=${r}
              min=${this.timeMin||h}
              max=${this.timeMax||h}
              step=${Math.max(1,Math.trunc(this.timeStep)||1)*60}
              ?disabled=${this.disabled||this.readonly||n===void 0}
              @kk-change=${this.aoEscolherHora}
            ></kk-input>`:h}
        ${t?m`<kk-icon-button
              class=${E({calendario__recolher:!0,"calendario__recolher--aberto":this.type===`day`})}
              name="chevron-down"
              library="system"
              label=${this.localize.term(this.type===`day`?`calendarCollapse`:`calendarExpand`)}
              ?disabled=${this.disabled}
              @click=${this.alternarRecolhido}
            ></kk-icon-button>`:h}
      </div>
    `}calcularFocoVisivel(){if(this.vista!==`dias`){this.focoVisivel=this.foco;return}let e=this.type===`week`?nc(this.ancora,this.primeiroDia):Array.from({length:this.quantosMeses},(e,t)=>Ys(this.ancora,t)).flatMap(oc);this.focoVisivel=e.includes(this.foco)?this.foco:e[0]??this.foco}render(){this.calcularFocoVisivel();let e;return e=this.vista===`anos`?this.desenharAnos():this.vista===`meses`?this.desenharMeses():this.type===`week`?this.desenharSemanaSo():Array.from({length:this.quantosMeses},(e,t)=>this.desenharMes(Ys(this.ancora,t),t)),m`
      <div
        part="base"
        class=${E({calendario:!0,"calendario--desabilitado":this.disabled,"calendario--varios":this.quantosMeses>1&&this.vista===`dias`,"calendario--com-semanas":this.weekNumbers,"calendario--deslizavel":this.swipe})}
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
    `}};B=it(x1),S1=new WeakMap,C1=new WeakMap,w1=new WeakMap,T1=new WeakMap,E1=new WeakMap,D1=new WeakMap,O1=new WeakMap,k1=new WeakMap,A1=new WeakMap,j1=new WeakMap,M1=new WeakMap,N1=new WeakMap,P1=new WeakMap,F1=new WeakMap,I1=new WeakMap,L1=new WeakMap,R1=new WeakMap,z1=new WeakMap,B1=new WeakMap,V1=new WeakMap,H1=new WeakMap,U1=new WeakMap,W1=new WeakMap,G1=new WeakMap,K1=new WeakMap,q1=new WeakMap,J1=new WeakMap,Y1=new WeakMap,X1=new WeakMap,Z1=new WeakMap,Q1=new WeakMap,$1=new WeakMap,e0=new WeakMap,t0=new WeakMap,n0=new WeakMap,r0=new WeakMap,i0=new WeakMap,a0=new WeakMap,o0=new WeakMap,s0=new WeakMap,v(B,4,`ancora`,b1,V,S1),v(B,4,`vista`,y1,V,C1),v(B,4,`foco`,v1,V,w1),v(B,4,`pairando`,_1,V,T1),v(B,4,`horaPendente`,g1,V,E1),v(B,4,`name`,h1,V,D1),v(B,4,`value`,m1,V,O1),v(B,4,`type`,f1,V,k1),v(B,4,`selection`,d1,V,A1),v(B,4,`months`,u1,V,j1),v(B,4,`step`,l1,V,M1),v(B,4,`min`,c1,V,N1),v(B,4,`max`,s1,V,P1),v(B,4,`today`,o1,V,F1),v(B,4,`firstDayOfWeek`,a1,V,I1),v(B,4,`disabledDates`,i1,V,L1),v(B,4,`enabledDates`,r1,V,R1),v(B,4,`disabledWeekdays`,n1,V,z1),v(B,4,`disablePast`,t1,V,B1),v(B,4,`disableToday`,e1,V,V1),v(B,4,`contiguousRange`,$_,V,H1),v(B,4,`hideOutsideDays`,Q_,V,U1),v(B,4,`weekNumbers`,Z_,V,W1),v(B,4,`weekends`,X_,V,G1),v(B,4,`holidays`,Y_,V,K1),v(B,4,`annotations`,J_,V,q1),v(B,4,`dayContent`,q_,V,J1),v(B,4,`noDeselect`,K_,V,Y1),v(B,4,`collapsible`,G_,V,X1),v(B,4,`swipe`,W_,V,Z1),v(B,4,`animation`,U_,V,Q1),v(B,4,`withTime`,H_,V,$1),v(B,4,`timeMin`,V_,V,e0),v(B,4,`timeMax`,B_,V,t0),v(B,4,`timeStep`,z_,V,n0),v(B,4,`label`,R_,V,r0),v(B,4,`disabled`,L_,V,i0),v(B,4,`readonly`,I_,V,a0),v(B,4,`required`,F_,V,o0),v(B,4,`form`,P_,V,s0),v(B,5,`defaultValue`,p1,V),g(B,V),y(V,`styles`,[Al,kl,b_]),y(V,`formAssociated`,!0),y(V,`dependencies`,{"kk-icon":Bu,"kk-icon-button":uf,"kk-input":z});var c0=100,l0=4,u0,d0,f0,p0,m0,h0,g0,_0,v0,y0,b0,x0,S0,C0,w0,T0,E0,D0,O0,k0,A0,j0,M0,N0,P0,F0,H,I0,L0,R0,z0,B0,V0,H0,U0,W0,G0,K0,q0,J0,Y0,X0,Z0,Q0,$0,ev,tv,nv,rv,iv,av,U=class extends (F0=k,P0=[Pl(`.campo`)],N0=[Pl(`.input__control`)],M0=[Pl(`.campo__painel`)],j0=[Pl(`[part~="base"]`)],A0=[O()],k0=[O()],O0=[O()],D0=[D()],E0=[D()],T0=[Il()],w0=[D()],C0=[D({attribute:`help-text`})],S0=[D()],x0=[D({reflect:!0})],b0=[D({type:Boolean,reflect:!0})],y0=[D({type:Boolean,reflect:!0})],v0=[D({type:Boolean})],_0=[D({type:Boolean,reflect:!0})],g0=[D({reflect:!0})],h0=[D({type:Boolean,reflect:!0})],m0=[D({type:Boolean,reflect:!0})],p0=[D({type:Boolean,reflect:!0})],f0=[D({reflect:!0,converter:Dd})],d0=[D()],u0=[D({attribute:!1})],F0){constructor(){super(...arguments),y(this,`validade`,new Wf(this,{interacaoEm:[`kk-blur`,`kk-change`]})),y(this,`hasSlotController`,new uu(this,`help-text`,`label`)),y(this,`localize`,new wl(this)),y(this,`closeWatcher`,null),y(this,`temporizador`,0),y(this,`abertoAntes`,!1),y(this,`mensagemPropria`,``),b(this,I0,_(H,8,this)),_(H,11,this),b(this,L0,_(H,12,this)),_(H,15,this),b(this,R0,_(H,16,this)),_(H,19,this),b(this,z0,_(H,20,this)),_(H,23,this),b(this,B0,_(H,24,this,!1)),_(H,27,this),b(this,V0,_(H,28,this,null)),_(H,31,this),b(this,H0,_(H,32,this,!1)),_(H,35,this),b(this,U0,_(H,36,this,``)),_(H,39,this),b(this,W0,_(H,40,this,``)),_(H,43,this),y(this,`defaultValue`,_(H,104,this,``)),_(H,107,this),b(this,G0,_(H,44,this,``)),_(H,47,this),b(this,K0,_(H,48,this,``)),_(H,51,this),b(this,q0,_(H,52,this,``)),_(H,55,this),b(this,J0,_(H,56,this,`medium`)),_(H,59,this),b(this,Y0,_(H,60,this,!1)),_(H,63,this),b(this,X0,_(H,64,this,!1)),_(H,67,this),b(this,Z0,_(H,68,this,!1)),_(H,71,this),b(this,Q0,_(H,72,this,!1)),_(H,75,this),b(this,$0,_(H,76,this,`bottom-start`)),_(H,79,this),b(this,ev,_(H,80,this,!1)),_(H,83,this),b(this,tv,_(H,84,this,!1)),_(H,87,this),b(this,nv,_(H,88,this,!1)),_(H,91,this),b(this,rv,_(H,92,this,``)),_(H,95,this),b(this,iv,_(H,96,this,`short`)),_(H,99,this),b(this,av,_(H,100,this)),_(H,103,this),y(this,`aoMudarNoCalendario`,e=>{let t=e.target;!(t instanceof V)||t!==this.calendar||(e.stopImmediatePropagation(),this.value=t.value,this.emit(e.type),e.type===`kk-change`&&this.fechaSozinho(t)&&(window.clearTimeout(this.temporizador),this.temporizador=window.setTimeout(()=>{this.hide(),this.input?.focus({preventScroll:!0})},c0)))}),y(this,`aoFocarFora`,e=>{e.composedPath().includes(this)||this.hide()}),y(this,`aoApertarFora`,e=>{e.composedPath().includes(this)||this.hide()}),y(this,`aoTeclarNoDocumento`,e=>{e.key!==`Escape`||!this.open||this.closeWatcher||e.defaultPrevented||(e.preventDefault(),e.stopPropagation(),this.hide(),this.input.focus({preventScroll:!0}))})}get calendar(){return this.calendarioDoSlot??this.shadowRoot?.querySelector(`.calendario-interno`)??null}get selectedDates(){let e=this.calendar?.type??`day`;return e===`month`||e===`year`?this.value.split(/\s+/).filter(Boolean).sort():k_(this.value)}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}connectedCallback(){super.connectedCallback(),this.addEventListener(`kk-input`,this.aoMudarNoCalendario),this.addEventListener(`kk-change`,this.aoMudarNoCalendario)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`kk-input`,this.aoMudarNoCalendario),this.removeEventListener(`kk-change`,this.aoMudarNoCalendario),this.removerOuvintes(),window.clearTimeout(this.temporizador)}firstUpdated(){this.aoTrocarOSlot(),this.atualizarFormulario()}updated(e){if(super.updated(e),e.has(`disabled`)&&(this.toggleState(`--disabled`,this.disabled),this.disabled&&(this.open=!1)),e.has(`value`)){let e=this.calendar;e&&e.value!==this.value&&(e.value=this.value)}(e.has(`value`)||e.has(`required`))&&this.atualizarFormulario(),this.open!==this.abertoAntes&&(this.abertoAntes=this.open,this.aoAbrirOuFechar())}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue}atualizarFormulario(){let e=this.selectedDates;if(this.name!==``&&e.length>1){let t=new FormData;for(let n of e)t.append(this.name,n);this._internals.setFormValue(t)}else this._internals.setFormValue(this.value===``?null:this.value);this.updateValidity()}updateValidity(){let e=this.selectedDates,t={},n=``;this.mensagemPropria===``?this.required&&e.length===0?(t={valueMissing:!0},n=this.localize.term(`valueMissing`)):this.calendar?.selection===`range`&&e.length===1&&(t={tooShort:!0},n=this.localize.term(`calendarRangeIncomplete`)):(t={customError:!0},n=this.mensagemPropria),this.toggleState(`--empty`,e.length===0),this.validade.aplicar(n===``,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(t,n,this.input??void 0)}setCustomValidity(e){this.mensagemPropria=e,this.updateValidity()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}getForm(){return this._internals.form}async show(){if(!(this.open||this.disabled||this.readonly))return this.open=!0,bd(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,bd(this,`kk-after-hide`)}focus(e){this.input.focus(e)}blur(){this.input.blur()}aoTrocarOSlot(){let e=this.querySelector(`:scope > kk-calendar`);this.calendarioDoSlot=e,e&&(this.value===``&&e.value!==``?this.value=e.value:e.value=this.value)}fechaSozinho(e){return e.selection===`multiple`||e.withTime&&e.selection===`single`?!1:e.value!==``}async aoAbrirOuFechar(){if(this.open&&!this.disabled){this.emit(`kk-show`),this.adicionarOuvintes(),this.noCentro=!1,this.popup.active=!0,await this.updateComplete;let e=this.calendar;if(e){let[t]=this.selectedDates;t!==void 0&&e.showDate(t),await e.updateComplete,this.noCentro=!this.cabeJuntoDoCampo(),await this.updateComplete,e.focus({preventScroll:!0})}await pf(this,this.popup.popup),this.emit(`kk-after-show`)}else this.emit(`kk-hide`),this.removerOuvintes(),await pf(this,this.popup.popup),this.open||(this.popup.active=!1),this.emit(`kk-after-hide`)}cabeJuntoDoCampo(){let{offsetWidth:e,offsetHeight:t}=this.painel,n=this.caixa.getBoundingClientRect(),r=window.innerHeight-n.bottom;return e<=window.innerWidth&&Math.max(r,n.top)>=t+l0}aoApertarNoPainel(e){this.noCentro&&e.target===this.painel&&this.hide()}adicionarOuvintes(){document.addEventListener(`focusin`,this.aoFocarFora),document.addEventListener(`keydown`,this.aoTeclarNoDocumento),document.addEventListener(`mousedown`,this.aoApertarFora),this.getRootNode()!==document&&this.getRootNode().addEventListener(`focusin`,this.aoFocarFora),`CloseWatcher`in window&&(this.closeWatcher?.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.open&&(this.hide(),this.input.focus({preventScroll:!0}))})}removerOuvintes(){document.removeEventListener(`focusin`,this.aoFocarFora),document.removeEventListener(`keydown`,this.aoTeclarNoDocumento),document.removeEventListener(`mousedown`,this.aoApertarFora),this.getRootNode()!==document&&this.getRootNode().removeEventListener(`focusin`,this.aoFocarFora),this.closeWatcher?.destroy(),this.closeWatcher=null}aoTeclarNoCampo(e){this.disabled||this.readonly||((e.key===`Enter`||e.key===` `||e.key===`ArrowDown`)&&!this.open?(e.preventDefault(),this.open=!0):(e.key===`Backspace`||e.key===`Delete`)&&this.clearable&&this.value!==``&&(e.preventDefault(),this.limpar()))}aoApertarNoCampo(e){this.disabled||this.readonly||e.composedPath().some(e=>e instanceof HTMLElement&&e.classList.contains(`input__clear`))||(e.preventDefault(),this.input.focus({preventScroll:!0}),this.open=!this.open)}limpar(){this.value=``,this.emit(`kk-clear`),this.emit(`kk-input`),this.emit(`kk-change`),this.input.focus({preventScroll:!0})}aoFocar(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}aoDesfocar(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}texto(){let e=this.selectedDates;if(e.length===0)return``;if(this.valueFormatter)return this.valueFormatter(e);let t=this.calendar,n=t?.type??`day`;if(n===`year`)return e.join(`, `);let r=this.localize.escrita();if(n===`month`)return e.map(e=>r.mesEAno(Number(e.slice(0,4)),Number(e.slice(5,7)))).join(`, `);let i=A_(this.value),a=e=>{let t=r.dataNoEstilo(e,this.format);return i===``?t:r.comHora(t,i)};return t?.selection===`range`?e.map(a).join(` – `):e.map(a).join(`, `)}render(){let e=this.label!==``||this.hasSlotController.test(`label`),t=this.helpText!==``||this.hasSlotController.test(`help-text`),n=this.texto(),r=this.clearable&&!this.disabled&&!this.readonly&&this.value!==``;return m`
      <div
        part="form-control"
        class=${E({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":e,"form-control--has-help-text":t})}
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
            class=${E({campo:!0,"campo--aberto":this.open,"campo--no-centro":this.noCentro})}
            placement=${this.placement}
            flip
            shift
            distance=${l0}
          >
            <div
              part="base"
              slot="anchor"
              class=${E({input:!0,"input--small":this.size===`small`,"input--medium":this.size===`medium`,"input--large":this.size===`large`,"input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":n===``})}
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
                .value=${cm(n)}
                placeholder=${this.placeholder||h}
                ?disabled=${this.disabled}
                @keydown=${this.aoTeclarNoCampo}
                @focus=${this.aoFocar}
                @blur=${this.aoDesfocar}
              />

              ${r?m`<button
                    part="clear-button"
                    class="input__clear"
                    type="button"
                    tabindex="-1"
                    aria-label=${this.localize.term(`clearEntry`)}
                    @click=${this.limpar}
                  >
                    <kk-icon name="circle-x" library="system"></kk-icon>
                  </button>`:h}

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
              aria-labelledby=${e?`label`:h}
              aria-label=${e?h:this.localize.term(`calendar`)}
            >
              <slot @slotchange=${this.aoTrocarOSlot}></slot>
              ${this.calendarioDoSlot===null?m`<kk-calendar
                    class="calendario-interno"
                    .value=${this.value}
                    @kk-input=${this.aoMudarNoCalendario}
                    @kk-change=${this.aoMudarNoCalendario}
                  ></kk-calendar>`:h}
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
    `}};H=it(F0),I0=new WeakMap,L0=new WeakMap,R0=new WeakMap,z0=new WeakMap,B0=new WeakMap,V0=new WeakMap,H0=new WeakMap,U0=new WeakMap,W0=new WeakMap,G0=new WeakMap,K0=new WeakMap,q0=new WeakMap,J0=new WeakMap,Y0=new WeakMap,X0=new WeakMap,Z0=new WeakMap,Q0=new WeakMap,$0=new WeakMap,ev=new WeakMap,tv=new WeakMap,nv=new WeakMap,rv=new WeakMap,iv=new WeakMap,av=new WeakMap,v(H,4,`popup`,P0,U,I0),v(H,4,`input`,N0,U,L0),v(H,4,`painel`,M0,U,R0),v(H,4,`caixa`,j0,U,z0),v(H,4,`hasFocus`,A0,U,B0),v(H,4,`calendarioDoSlot`,k0,U,V0),v(H,4,`noCentro`,O0,U,H0),v(H,4,`name`,D0,U,U0),v(H,4,`value`,E0,U,W0),v(H,4,`label`,w0,U,G0),v(H,4,`helpText`,C0,U,K0),v(H,4,`placeholder`,S0,U,q0),v(H,4,`size`,x0,U,J0),v(H,4,`filled`,b0,U,Y0),v(H,4,`pill`,y0,U,X0),v(H,4,`clearable`,v0,U,Z0),v(H,4,`open`,_0,U,Q0),v(H,4,`placement`,g0,U,$0),v(H,4,`disabled`,h0,U,ev),v(H,4,`readonly`,m0,U,tv),v(H,4,`required`,p0,U,nv),v(H,4,`form`,f0,U,rv),v(H,4,`format`,d0,U,iv),v(H,4,`valueFormatter`,u0,U,av),v(H,5,`defaultValue`,T0,U),g(H,U),y(U,`styles`,[Al,lm,ng,zm]),y(U,`formAssociated`,!0),y(U,`dependencies`,{"kk-calendar":V,"kk-icon":Bu,"kk-popup":L}),U.define(`kk-date-picker`);var ov=c`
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
`,sv,cv,lv,uv,dv,fv,pv,mv,hv,gv,_v,vv,yv,bv=class extends (pv=k,fv=[Pl(`.dialog`)],dv=[D({type:Boolean,reflect:!0})],uv=[D({reflect:!0})],lv=[D({attribute:`no-header`,type:Boolean,reflect:!0})],cv=[D({attribute:`has-form`,type:Boolean,reflect:!0})],sv=[zl(`open`,{waitUntilFirstUpdate:!0})],pv){constructor(){super(...arguments),_(mv,5,this),y(this,`hasSlotController`,new uu(this,`footer`)),y(this,`localize`,new wl(this)),b(this,hv,_(mv,8,this)),_(mv,11,this),b(this,gv,_(mv,12,this,!1)),_(mv,15,this),b(this,_v,_(mv,16,this,``)),_(mv,19,this),b(this,vv,_(mv,20,this,!1)),_(mv,23,this),b(this,yv,_(mv,24,this,!1)),_(mv,27,this),y(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return m`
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
          aria-label=${w(this.noHeader?this.label:void 0)}
          aria-labelledby=${w(this.noHeader?void 0:`title`)}
        >
          ${this.noHeader?``:m`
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

          ${this.hasSlotController.test(`footer`)?m`
                <footer part="footer" class="dialog__footer">
                  <slot name="footer"></slot>
                </footer>
              `:``}
        </div>
      </dialog>
    `}};mv=it(pv),hv=new WeakMap,gv=new WeakMap,_v=new WeakMap,vv=new WeakMap,yv=new WeakMap,v(mv,4,`dialog`,fv,bv,hv),v(mv,4,`open`,dv,bv,gv),v(mv,4,`label`,uv,bv,_v),v(mv,4,`noHeader`,lv,bv,vv),v(mv,4,`hasForm`,cv,bv,yv),v(mv,1,`handleOpenChange`,sv,bv),g(mv,bv),y(bv,`styles`,[Al,ov]),y(bv,`dependencies`,{"kk-icon-button":uf}),bv.define(`kk-dialog`);var xv=c`
  :host {
    --kk-empty-state-icon-size: var(--kk-font-size-2x-large);
    --kk-empty-state-max-width: 30rem;

    display: block;
    color: var(--kk-color-text-muted);
    font-family: var(--kk-font-sans);
  }

  [hidden] {
    display: none !important;
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--kk-spacing-small);
    padding: var(--kk-spacing-2x-large) var(--kk-spacing-medium);
    text-align: center;
  }

  .empty-state__icon {
    display: flex;
    font-size: var(--kk-empty-state-icon-size);
    line-height: 1;
    opacity: 0.6;
  }

  .empty-state__text {
    display: flex;
    flex-direction: column;
    gap: var(--kk-spacing-2x-small);
    max-inline-size: var(--kk-empty-state-max-width);
  }

  .empty-state__heading {
    color: var(--kk-fg-1);
    font-weight: var(--kk-font-weight-semibold);
  }

  /* Sem título, a frase é o recado inteiro, e o padrão "Nada por aqui." fica na cor apagada. */
  .empty-state:not(.empty-state--has-heading) .empty-state__heading {
    color: inherit;
    font-weight: inherit;
  }

  .empty-state__body {
    line-height: var(--kk-line-height-dense);
  }

  .empty-state__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--kk-spacing-x-small);
    margin-block-start: var(--kk-spacing-x-small);
  }

  /* A linha apagada no meio da ficha: à esquerda, sem respiro, no tamanho do texto em volta. */
  .empty-state--small {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--kk-spacing-x-small);
    padding: 0;
    text-align: start;
  }

  .empty-state--small .empty-state__icon {
    align-self: center;
    font-size: inherit;
  }

  .empty-state--small .empty-state__text {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 0 var(--kk-spacing-x-small);
    max-inline-size: none;
  }

  .empty-state--small .empty-state__actions {
    margin-block-start: 0;
  }

  .empty-state--large {
    gap: var(--kk-spacing-medium);
    padding-block: var(--kk-spacing-3x-large);
  }

  .empty-state--large .empty-state__icon {
    font-size: var(--kk-font-size-4x-large);
  }

  .empty-state--large .empty-state__heading {
    font-size: var(--kk-font-size-large);
  }
`,Sv,Cv,wv,Tv,Ev,Dv,Ov,kv,Av,jv,Mv=class extends (Ev=k,Tv=[D()],wv=[D()],Cv=[D()],Sv=[D({reflect:!0})],Ev){constructor(){super(...arguments),y(this,`hasSlotController`,new uu(this,`[default]`,`heading`,`icon`,`action`)),y(this,`localize`,new wl(this)),b(this,Ov,_(Dv,8,this,``)),_(Dv,11,this),b(this,kv,_(Dv,12,this,``)),_(Dv,15,this),b(this,Av,_(Dv,16,this,`default`)),_(Dv,19,this),b(this,jv,_(Dv,20,this,`medium`)),_(Dv,23,this)}render(){let e=this.heading!==``||this.hasSlotController.test(`heading`),t=this.hasSlotController.test(`[default]`),n=this.icon!==``||this.hasSlotController.test(`icon`),r=this.hasSlotController.test(`action`),i=!e&&!t;return m`
      <div
        part="base"
        class=${E({"empty-state":!0,[`empty-state--${this.size}`]:!0,"empty-state--has-heading":e})}
      >
        <div part="icon" class="empty-state__icon" aria-hidden="true" ?hidden=${!n}>
          <slot name="icon">
            ${this.icon===``?h:m`<kk-icon name=${this.icon} library=${this.library}></kk-icon>`}
          </slot>
        </div>

        <div class="empty-state__text">
          <div part="heading" class="empty-state__heading" ?hidden=${!e&&!i}>
            <slot name="heading">${i?this.localize.term(`nothingHere`):this.heading}</slot>
          </div>
          <div part="body" class="empty-state__body" ?hidden=${!t}><slot></slot></div>
        </div>

        <div part="actions" class="empty-state__actions" ?hidden=${!r}>
          <slot name="action"></slot>
        </div>
      </div>
    `}};Dv=it(Ev),Ov=new WeakMap,kv=new WeakMap,Av=new WeakMap,jv=new WeakMap,v(Dv,4,`heading`,Tv,Mv,Ov),v(Dv,4,`icon`,wv,Mv,kv),v(Dv,4,`library`,Cv,Mv,Av),v(Dv,4,`size`,Sv,Mv,jv),g(Dv,Mv),y(Mv,`styles`,[Al,xv]),y(Mv,`dependencies`,{"kk-icon":Bu}),Mv.define(`kk-empty-state`),Bu.define(`kk-icon`),uf.define(`kk-icon-button`),z.define(`kk-input`);var Nv=c`
  :host {
    display: block;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([hidden]) {
    display: none;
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
`,Pv,Fv,Iv,Lv,Rv,zv,Bv,Vv,Hv,Uv,Wv,W,Gv,Kv,qv,Jv,Yv,Xv,Zv,Qv=class extends (Wv=k,Uv=[Pl(`.option__label`)],Hv=[O()],Vv=[O()],Bv=[O()],zv=[D({reflect:!0})],Rv=[D({attribute:!1})],Lv=[D({type:Boolean,reflect:!0})],Iv=[zl(`disabled`)],Fv=[zl(`selected`)],Pv=[zl(`value`)],Wv){constructor(){super(...arguments),_(W,5,this),y(this,`isInitialized`,!1),b(this,Gv,_(W,8,this)),_(W,11,this),b(this,Kv,_(W,12,this,!1)),_(W,15,this),b(this,qv,_(W,16,this,!1)),_(W,19,this),b(this,Jv,_(W,20,this,!1)),_(W,23,this),b(this,Yv,_(W,24,this,``)),_(W,27,this),b(this,Xv,_(W,28,this,!1)),_(W,31,this),b(this,Zv,_(W,32,this,!1)),_(W,35,this)}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`option`),this.setAttribute(`aria-selected`,`false`)}handleDefaultSlotChange(){this.isInitialized?customElements.whenDefined(`kk-select`).then(()=>{let e=this.closest(`kk-select`);e&&e.handleDefaultSlotChange()}):this.isInitialized=!0}handleMouseEnter(){this.hasHover=!0}handleMouseLeave(){this.hasHover=!1}handleDisabledChange(){this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`)}handleSelectedChange(){this.setAttribute(`aria-selected`,this.selected?`true`:`false`)}handleValueChange(){typeof this.value!=`string`&&(this.value=String(this.value)),this.value.includes(` `)&&!this.custom&&(console.error(`Option values cannot include a space. All spaces have been replaced with underscores.`,this),this.value=this.value.replaceAll(` `,`_`))}getTextLabel(){let e=this.childNodes,t=``;return[...e].forEach(e=>{e.nodeType===Node.ELEMENT_NODE&&(e.hasAttribute(`slot`)||(t+=e.textContent)),e.nodeType===Node.TEXT_NODE&&(t+=e.textContent)}),t.trim()}render(){return m`
      <div
        part="base"
        class=${E({option:!0,"option--current":this.current,"option--disabled":this.disabled,"option--selected":this.selected,"option--hover":this.hasHover})}
        @mouseenter=${this.handleMouseEnter}
        @mouseleave=${this.handleMouseLeave}
      >
        <kk-icon part="checked-icon" class="option__check" name="check" library="system" aria-hidden="true"></kk-icon>
        <slot part="prefix" name="prefix" class="option__prefix"></slot>
        <slot part="label" class="option__label" @slotchange=${this.handleDefaultSlotChange}></slot>
        <slot part="suffix" name="suffix" class="option__suffix"></slot>
      </div>
    `}};W=it(Wv),Gv=new WeakMap,Kv=new WeakMap,qv=new WeakMap,Jv=new WeakMap,Yv=new WeakMap,Xv=new WeakMap,Zv=new WeakMap,v(W,4,`defaultSlot`,Uv,Qv,Gv),v(W,4,`current`,Hv,Qv,Kv),v(W,4,`selected`,Vv,Qv,qv),v(W,4,`hasHover`,Bv,Qv,Jv),v(W,4,`value`,zv,Qv,Yv),v(W,4,`custom`,Rv,Qv,Xv),v(W,4,`disabled`,Lv,Qv,Zv),v(W,1,`handleDisabledChange`,Iv,Qv),v(W,1,`handleSelectedChange`,Fv,Qv),v(W,1,`handleValueChange`,Pv,Qv),g(W,Qv),y(Qv,`styles`,[Al,Nv]),y(Qv,`dependencies`,{"kk-icon":Bu}),Qv.define(`kk-option`);var $v=c`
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
`,ey=[`weak`,`fair`,`good`,`strong`],ty={minLength:1,extraLength:1,longPassword:1,lowercase:1,uppercase:1,numbers:1,special:1,multipleSpecial:1};function ny(e,t=8,n={}){if(e===``)return 0;let r={...ty,...n},i=e.match(/[^\dA-Za-z]/g)?.length??0;return[[e.length>=t,r.minLength],[e.length>=t+4,r.extraLength],[e.length>=16,r.longPassword],[/[a-z]/.test(e),r.lowercase],[/[A-Z]/.test(e),r.uppercase],[/\d/.test(e),r.numbers],[i>0,r.special],[i>1,r.multipleSpecial]].reduce((e,[t,n])=>e+(t?n:0),0)}function ry(e,t=[2,4,6]){if(e<=0)return null;let n=t.findIndex(t=>e<=t);return ey[n===-1?ey.length-1:n]??null}var iy,ay,oy,sy,cy,ly,uy,dy,fy,py,my,G,hy,gy,_y,vy,yy,by,xy,Sy,Cy,wy,Ty=class extends (my=k,py=[O()],fy=[D({attribute:`for`})],dy=[D({attribute:!1})],uy=[D({attribute:`min-length`,type:Number})],ly=[D({type:Number})],cy=[D({converter:{fromAttribute:e=>(e??``).split(`,`).map(e=>Number(e.trim())).filter(Number.isFinite)}})],sy=[D({attribute:!1})],oy=[D({attribute:!1})],ay=[D({attribute:!1})],iy=[D()],my){constructor(){super(...arguments),y(this,`localize`,new wl(this)),y(this,`hasSlotController`,new uu(this,`[default]`)),y(this,`campo`,null),b(this,hy,_(G,8,this,``)),_(G,11,this),b(this,gy,_(G,12,this,``)),_(G,15,this),b(this,_y,_(G,16,this,``)),_(G,19,this),b(this,vy,_(G,20,this,8)),_(G,23,this),b(this,yy,_(G,24,this,4)),_(G,27,this),b(this,by,_(G,28,this,[2,4,6])),_(G,31,this),b(this,xy,_(G,32,this,{})),_(G,35,this),b(this,Sy,_(G,36,this)),_(G,39,this),b(this,Cy,_(G,40,this,{})),_(G,43,this),b(this,wy,_(G,44,this,``)),_(G,47,this),y(this,`nivelAnterior`,null),y(this,`aoDigitar`,()=>{this.senhaDoCampo=String(this.campo?.value??``)})}get level(){return ry(this.score,this.thresholds)}get score(){let e=this.htmlFor?this.senhaDoCampo:this.value;return e===``?0:this.scorer?this.scorer(e):ny(e,this.minLength,this.weights)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.ligarCampo()}disconnectedCallback(){super.disconnectedCallback(),this.desligarCampo()}firstUpdated(){this.ligarCampo()}updated(e){super.updated(e),e.has(`htmlFor`)&&this.hasUpdated&&e.get(`htmlFor`)!==void 0&&this.ligarCampo();let t=this.level;t!==this.nivelAnterior&&(this.nivelAnterior=t,this.emit(`kk-strength-change`,{detail:{level:t,score:this.score}}))}ligarCampo(){if(this.desligarCampo(),!this.htmlFor)return;let e=this.getRootNode();this.campo=e.getElementById?.(this.htmlFor)??null,this.campo!==null&&(this.campo.addEventListener(`input`,this.aoDigitar),this.campo.addEventListener(`kk-input`,this.aoDigitar),this.aoDigitar())}desligarCampo(){this.campo?.removeEventListener(`input`,this.aoDigitar),this.campo?.removeEventListener(`kk-input`,this.aoDigitar),this.campo=null}textoDoNivel(e){return this.messages[e]??this.localize.term({weak:`passwordWeak`,fair:`passwordFair`,good:`passwordGood`,strong:`passwordStrong`}[e])}render(){let e=this.level,t=e===null?0:ey.indexOf(e)+1,n=Math.max(1,Math.round(this.segments)),r=Math.ceil(t/ey.length*n);return m`
      <div part="base" class=${E({forca:!0,[`forca--${e}`]:e!==null})}>
        <div
          part="meter"
          class="forca__medidor"
          role="meter"
          aria-label=${this.label||this.localize.term(`passwordStrength`)}
          aria-valuemin="0"
          aria-valuemax=${ey.length}
          aria-valuenow=${t}
          aria-valuetext=${e===null?h:this.textoDoNivel(e)}
        >
          ${Array.from({length:n},(e,t)=>m`<span
              part="segment"
              class=${E({forca__segmento:!0,"forca__segmento--aceso":t<r})}
            ></span>`)}
        </div>
        <div
          part="text"
          class=${E({forca__texto:!0,"forca__texto--vazio":e===null&&!this.hasSlotController.test(`[default]`)})}
          aria-live="polite"
        >
          ${e===null?m`<slot></slot>`:this.textoDoNivel(e)}
        </div>
      </div>
    `}};G=it(my),hy=new WeakMap,gy=new WeakMap,_y=new WeakMap,vy=new WeakMap,yy=new WeakMap,by=new WeakMap,xy=new WeakMap,Sy=new WeakMap,Cy=new WeakMap,wy=new WeakMap,v(G,4,`senhaDoCampo`,py,Ty,hy),v(G,4,`htmlFor`,fy,Ty,gy),v(G,4,`value`,dy,Ty,_y),v(G,4,`minLength`,uy,Ty,vy),v(G,4,`segments`,ly,Ty,yy),v(G,4,`thresholds`,cy,Ty,by),v(G,4,`weights`,sy,Ty,xy),v(G,4,`scorer`,oy,Ty,Sy),v(G,4,`messages`,ay,Ty,Cy),v(G,4,`label`,iy,Ty,wy),g(G,Ty),y(Ty,`styles`,[Al,$v]),Ty.define(`kk-password-strength`);var Ey=c`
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
`,Dy=`important`,Oy=` !`+Dy,ky=Ht(class extends Ut{constructor(e){if(super(e),e.type!==Vt.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(Oy);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?Dy:``):n[e]=r}}return Ne}}),Ay,jy,My,Ny,Py,Fy,Iy,Ly,Ry=class extends (Ny=k,My=[D({type:Number,reflect:!0})],jy=[D({type:Boolean,reflect:!0})],Ay=[D()],Ny){constructor(){super(...arguments),y(this,`localize`,new wl(this)),b(this,Fy,_(Py,8,this,0)),_(Py,11,this),b(this,Iy,_(Py,12,this,!1)),_(Py,15,this),b(this,Ly,_(Py,16,this,``)),_(Py,19,this)}render(){return m`
      <div
        part="base"
        class=${E({"progress-bar":!0,"progress-bar--indeterminate":this.indeterminate,"progress-bar--rtl":this.localize.dir()===`rtl`})}
        role="progressbar"
        title=${w(this.title)}
        aria-label=${this.label.length>0?this.label:this.localize.term(`progress`)}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate?0:this.value}
      >
        <div part="indicator" class="progress-bar__indicator" style=${ky({width:`${this.value}%`})}>
          ${this.indeterminate?``:m` <slot part="label" class="progress-bar__label"></slot> `}
        </div>
      </div>
    `}};Py=it(Ny),Fy=new WeakMap,Iy=new WeakMap,Ly=new WeakMap,v(Py,4,`value`,My,Ry,Fy),v(Py,4,`indeterminate`,jy,Ry,Iy),v(Py,4,`label`,Ay,Ry,Ly),g(Py,Ry),y(Ry,`styles`,[Al,Ey]),Ry.define(`kk-progress-bar`);var zy=c`
  :host {
    display: block;
    font-family: var(--kk-font-sans);
  }

  :host([variant='pills']) {
    position: sticky;
    inset-block-start: var(--kk-scrollspy-top, 0px);
    z-index: 1;
    background-color: var(--kk-scrollspy-background, var(--kk-page-background-color));
  }

  .scrollspy__titulo {
    display: block;
    margin-block-end: var(--kk-spacing-2x-small);
    font-size: var(--kk-font-size-small);
  }

  .scrollspy__itens {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .scrollspy__item {
    border: 0;
    background: none;
    color: var(--kk-color-neutral-700);
    font: inherit;
    font-size: var(--kk-font-size-small);
    cursor: pointer;
  }

  .scrollspy__item:hover,
  .scrollspy__item[aria-current] {
    color: var(--kk-scrollspy-color, var(--kk-primary-fg));
  }

  .scrollspy__item[aria-current] {
    font-weight: var(--kk-font-weight-semibold);
  }

  .scrollspy__item:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: calc(-1 * var(--kk-focus-ring-width));
  }

  /* O sumário: em pé, com o fio do lado, mais forte na seção atual. */
  .scrollspy--list .scrollspy__item {
    inline-size: 100%;
    padding: var(--kk-spacing-2x-small) var(--kk-spacing-small);
    border-inline-start: 2px solid var(--kk-color-neutral-200);
    line-height: var(--kk-line-height-dense);
    text-align: start;
  }

  .scrollspy--list .scrollspy__item[aria-current] {
    border-inline-start-color: var(--kk-scrollspy-color, var(--kk-primary-fg));
  }

  /* A fileira: uma linha só, que rola de lado. Grudada, duas linhas tomariam o lugar do texto no celular. */
  .scrollspy--pills .scrollspy__itens {
    position: relative;
    display: flex;
    gap: var(--kk-spacing-x-small);
    padding-block: var(--kk-spacing-x-small);
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
  }

  .scrollspy--pills .scrollspy__itens::-webkit-scrollbar {
    display: none;
  }

  .scrollspy--pills .scrollspy__item {
    padding: var(--kk-spacing-2x-small) var(--kk-spacing-small);
    border: 1px solid var(--kk-color-neutral-200);
    border-radius: var(--kk-border-radius-pill);
    white-space: nowrap;
  }

  .scrollspy--pills .scrollspy__item:hover,
  .scrollspy--pills .scrollspy__item[aria-current] {
    border-color: var(--kk-scrollspy-color, var(--kk-primary-fg));
  }
`;function By(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function Vy(e,t,n=`vertical`,r=`smooth`){let i=By(e,t),a=i.top+t.scrollTop,o=i.left+t.scrollLeft,s=t.scrollLeft,c=t.scrollLeft+t.offsetWidth,l=t.scrollTop,u=t.scrollTop+t.offsetHeight;(n===`horizontal`||n===`both`)&&(o<s?t.scrollTo({left:o,behavior:r}):o+e.clientWidth>c&&t.scrollTo({left:o-t.offsetWidth+e.clientWidth,behavior:r})),(n===`vertical`||n===`both`)&&(a<l?t.scrollTo({top:a,behavior:r}):a+e.clientHeight>u&&t.scrollTo({top:a-t.offsetHeight+e.clientHeight,behavior:r}))}var Hy=.3,Uy=3,Wy=0;function Gy(e){if(e.assignedSlot!==null)return e.assignedSlot;if(e.parentElement!==null)return e.parentElement;let t=e.getRootNode();return t instanceof ShadowRoot?t.host:null}var Ky=12,qy,Jy,Yy,Xy,Zy,Qy,$y,e2,t2,n2,r2,i2,a2,o2,s2,c2,l2=class extends (e2=k,$y=[Pl(`.scrollspy__itens`)],Qy=[D({type:Array})],Zy=[D()],Xy=[D()],Yy=[D({reflect:!0})],Jy=[D()],qy=[D({reflect:!0})],e2){constructor(){super(...arguments),y(this,`quadro`,0),y(this,`alvos`,[]),y(this,`rolagem`,null),y(this,`medidor`,null),y(this,`vigia`,null),y(this,`tamanho`,null),y(this,`escolhida`,!1),b(this,n2,_(t2,8,this)),_(t2,11,this),b(this,r2,_(t2,12,this,[])),_(t2,15,this),b(this,i2,_(t2,16,this,``)),_(t2,19,this),b(this,a2,_(t2,20,this,``)),_(t2,23,this),b(this,o2,_(t2,24,this,`list`)),_(t2,27,this),b(this,s2,_(t2,28,this,``)),_(t2,31,this),b(this,c2,_(t2,32,this,``)),_(t2,35,this),y(this,`agendar`,()=>{this.quadro===0&&(this.quadro=requestAnimationFrame(()=>{this.quadro=0,this.conferir()}))}),y(this,`soltar`,()=>{this.escolhida=!1})}connectedCallback(){super.connectedCallback(),document.addEventListener(`scroll`,this.agendar,{capture:!0,passive:!0}),window.addEventListener(`resize`,this.agendar);for(let e of[`wheel`,`touchmove`,`keydown`,`pointerdown`])window.addEventListener(e,this.soltar,{capture:!0,passive:!0});this.hasUpdated&&(this.medirABarra(),this.vigiar())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`scroll`,this.agendar,{capture:!0}),window.removeEventListener(`resize`,this.agendar);for(let e of[`wheel`,`touchmove`,`keydown`,`pointerdown`])window.removeEventListener(e,this.soltar,{capture:!0});cancelAnimationFrame(this.quadro),this.quadro=0,this.medidor?.disconnect(),this.medidor=null,this.vigia?.disconnect(),this.vigia=null,this.tamanho?.disconnect(),this.tamanho=null,this.alvos=[]}updated(e){super.updated(e),e.has(`below`)&&this.medirABarra(),e.has(`titles`)&&this.vigiar(),e.has(`items`)&&(this.alvos=[],this.escolhida=!1,this.agendar()),e.has(`active`)&&this.mostrarAAtual()}medirABarra(){if(this.medidor?.disconnect(),this.medidor=null,this.below===``)return;let e=document.querySelector(this.below);e!==null&&(this.medidor=new ResizeObserver(()=>this.style.setProperty(`--kk-scrollspy-top`,`${e.offsetHeight}px`)),this.medidor.observe(e))}vigiar(){this.vigia?.disconnect(),this.tamanho?.disconnect(),this.vigia=null,this.tamanho=null,this.titles!==``&&this.parentElement!==null&&(this.vigia=new MutationObserver(this.agendar),this.vigia.observe(this.parentElement,{childList:!0,characterData:!0,subtree:!0}),this.tamanho=new ResizeObserver(this.agendar),this.tamanho.observe(this),this.agendar())}acharOsTitulos(){let e=[...this.parentElement?.querySelectorAll(this.titles)??[]].filter(e=>e.getClientRects().length>0),t=e.map(e=>(e.id===``&&(Wy+=1,e.id=`kk-secao-${Wy}`),{id:e.id,label:e.textContent.trim()}));this.alvos=e,this.acharARolagem();let{caixa:n,altura:r}=this.medidas(),i=n.scrollHeight-this.offsetHeight<=r||t.length<Uy?[]:t;return i.length===this.items.length&&i.every((e,t)=>e.id===this.items[t].id&&e.label===this.items[t].label)?!0:(this.items=i,i.length===0&&(this.active=``),!1)}medidas(){return this.rolagem===null?{caixa:document.documentElement,alto:0,altura:window.innerHeight}:{caixa:this.rolagem,alto:this.rolagem.getBoundingClientRect().top,altura:this.rolagem.clientHeight}}procurar(e){let t=`#${CSS.escape(e)}`;for(let e=this.parentElement;e!==null;e=e.parentElement){let n=e.querySelector(t);if(n!==null)return n}return this.getRootNode().querySelector(t)}acharOsAlvos(){this.alvos.length===this.items.length&&this.alvos.every(e=>e.isConnected)||(this.alvos=this.items.map(e=>this.procurar(e.id)).filter(e=>e!==null),this.acharARolagem())}acharARolagem(){if(this.rolagem=null,this.alvos.length!==0){for(let e=Gy(this.alvos[0]);e!==null&&e!==document.body&&e!==document.documentElement;e=Gy(e))if(e instanceof HTMLElement&&/auto|scroll/.test(getComputedStyle(e).overflowY)){this.rolagem=e;break}}}conferir(){if(this.titles===``)this.acharOsAlvos();else if(!this.acharOsTitulos()||this.items.length===0)return;if(this.escolhida||this.alvos.length===0)return;let{caixa:e,alto:t,altura:n}=this.medidas(),r=e.scrollHeight-n-e.scrollTop,i=e.scrollTop>0?Math.max(n*Hy,n-r):n*Hy,a=e=>e.getBoundingClientRect().top-t<=i;if(this.titles!==``&&!a(this.alvos[0])){this.active=``;return}let o=this.alvos[0];for(let e of this.alvos)a(e)&&(o=e);this.active=e.scrollTop>0?o.id:this.alvos[0].id}mostrarAAtual(){if(this.variant!==`pills`)return;let e=this.fileira?.querySelector(`[aria-current]`)??null;this.fileira!==null&&e!==null&&Vy(e,this.fileira,`horizontal`,ff()?`auto`:`smooth`)}irPara(e){this.titles===``&&this.acharOsAlvos();let t=this.alvos.find(t=>t.id===e);if(t===void 0)return;this.escolhida=!0,this.active=e;let n=this.variant===`pills`?(Number.parseFloat(getComputedStyle(this).top)||0)+this.offsetHeight+Ky:Number.parseFloat(getComputedStyle(t).scrollMarginTop)||0,{alto:r}=this.medidas();(this.rolagem??window).scrollBy({top:t.getBoundingClientRect().top-r-n,behavior:ff()?`auto`:`smooth`}),t.hasAttribute(`tabindex`)||t.setAttribute(`tabindex`,`-1`),t.focus({preventScroll:!0})}render(){return this.titles!==``&&this.items.length===0?h:m`
      <nav part="base" class="scrollspy scrollspy--${this.variant}" aria-label=${this.label||h}>
        ${this.variant===`list`&&this.label!==``?m`<strong part="heading" class="scrollspy__titulo" aria-hidden="true">${this.label}</strong>`:h}
        <ul class="scrollspy__itens">
          ${this.items.map(e=>m`
              <li>
                <button
                  part="item"
                  type="button"
                  class="scrollspy__item"
                  aria-current=${e.id===this.active?`location`:h}
                  @click=${()=>this.irPara(e.id)}
                >
                  ${e.label}
                </button>
              </li>
            `)}
        </ul>
      </nav>
    `}};t2=it(e2),n2=new WeakMap,r2=new WeakMap,i2=new WeakMap,a2=new WeakMap,o2=new WeakMap,s2=new WeakMap,c2=new WeakMap,v(t2,4,`fileira`,$y,l2,n2),v(t2,4,`items`,Qy,l2,r2),v(t2,4,`titles`,Zy,l2,i2),v(t2,4,`label`,Xy,l2,a2),v(t2,4,`variant`,Yy,l2,o2),v(t2,4,`below`,Jy,l2,s2),v(t2,4,`active`,qy,l2,c2),g(t2,l2),y(l2,`styles`,[Al,zy]),l2.define(`kk-scrollspy`);var u2=c`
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
`,d2,f2,p2,m2,h2,g2,_2,v2,y2,b2,x2,S2,C2=class extends (g2=k,h2=[D({reflect:!0})],m2=[D({reflect:!0})],p2=[D({reflect:!0})],f2=[D({type:Boolean,reflect:!0})],d2=[D({type:Boolean})],g2){constructor(){super(...arguments),y(this,`localize`,new wl(this)),b(this,v2,_(_2,8,this,``)),_(_2,11,this),b(this,y2,_(_2,12,this,`neutral`)),_(_2,15,this),b(this,b2,_(_2,16,this,`medium`)),_(_2,19,this),b(this,x2,_(_2,20,this,!1)),_(_2,23,this),b(this,S2,_(_2,24,this,!1)),_(_2,27,this)}handleRemoveClick(){this.emit(`kk-remove`)}render(){let e=Ol(this.tema,this.variant),t=!e&&this.variant===`text`;return m`
      <span
        part="base"
        class=${E({tag:!0,[`tema--${e??`neutral`}`]:!t,"tag--text":t,"tag--small":this.size===`small`,"tag--medium":this.size===`medium`,"tag--large":this.size===`large`,"tag--pill":this.pill,"tag--removable":this.removable})}
      >
        <slot part="content" class="tag__content"></slot>

        ${this.removable?m`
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
    `}};_2=it(g2),v2=new WeakMap,y2=new WeakMap,b2=new WeakMap,x2=new WeakMap,S2=new WeakMap,v(_2,4,`tema`,h2,C2,v2),v(_2,4,`variant`,m2,C2,y2),v(_2,4,`size`,p2,C2,b2),v(_2,4,`pill`,f2,C2,x2),v(_2,4,`removable`,d2,C2,S2),g(_2,C2),y(C2,`styles`,[Al,kl,u2]),y(C2,`dependencies`,{"kk-icon-button":uf});var w2=c`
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
  .select--multiple:not(.select--placeholder-visible, .select--searchable) .select__display-input {
    position: absolute;
    z-index: -1;
    inset-block-start: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  /* Com a procura, o cursor de texto; com multiple, o campo vem depois das etiquetas e divide a linha com elas. */
  .select--searchable:not(.select--disabled) .select__display-input {
    cursor: text;
  }

  .select--searchable.select--multiple .select__tags {
    flex: 0 1 auto;
    min-width: 0;
  }

  .select--searchable.select--multiple .select__display-input {
    order: 1;
    flex: 1 1 4rem;
    width: auto;
    min-width: 4rem;
  }

  .select--searchable.select--multiple:not(.select--placeholder-visible) .select__display-input {
    margin-inline-start: var(--kk-spacing-x-small);
  }

  .select--searchable.select--multiple :is(.select__clear, .select__suffix, .select__expand-icon) {
    order: 2;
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

  .select__mensagem,
  .select__digitado {
    padding-block: var(--kk-spacing-x-small);
    padding-inline: var(--kk-spacing-medium);
    line-height: var(--kk-line-height-dense);
  }

  .select__mensagem {
    color: var(--kk-color-text-muted);
  }

  .select__digitado {
    color: var(--kk-color-neutral-700);
    cursor: pointer;
    overflow-wrap: anywhere;
  }

  .select__digitado:hover {
    background-color: var(--kk-color-neutral-100);
    color: var(--kk-color-neutral-1000);
  }

  /* Só para o leitor de tela. */
  .select__aviso {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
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
`,T2=class extends Ut{constructor(e){if(super(e),this.it=h,e.type!==Vt.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===h||e==null)return this._t=void 0,this.it=e;if(e===Ne)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};T2.directiveName=`unsafeHTML`,T2.resultType=1;var E2=Ht(T2),D2=`,`,O2,k2,A2,j2,M2,N2,P2,F2,I2,L2,R2,z2,B2,V2,H2,U2,W2,G2,K2,q2,J2,Y2,X2,Z2,Q2,$2,e4,t4,n4,r4,i4,a4,o4,s4,c4,l4,u4,d4,f4,K,p4,m4,h4,g4,_4,v4,y4,b4,x4,S4,C4,w4,T4,E4,D4,O4,k4,A4,j4,M4,N4,P4,F4,I4,L4,R4,z4,B4,V4,H4,U4,W4,G4,K4,q=class extends (f4=k,d4=[Pl(`.select`)],u4=[Pl(`.select__combobox`)],l4=[Pl(`.select__display-input`)],c4=[Pl(`.select__value-input`)],s4=[Pl(`.select__listbox`)],o4=[O()],a4=[O()],i4=[O()],r4=[O()],n4=[O()],t4=[O()],e4=[O()],$2=[O()],Q2=[O()],Z2=[D()],X2=[O()],Y2=[D({attribute:`value`})],J2=[D({reflect:!0})],q2=[D()],K2=[D({type:Boolean,reflect:!0})],G2=[D({attribute:`max-options-visible`,type:Number})],W2=[D({type:Boolean,reflect:!0})],U2=[D({attribute:`allow-custom`,type:Boolean,reflect:!0})],H2=[D({type:Number})],V2=[D({type:Boolean,reflect:!0})],B2=[D({type:Boolean})],z2=[D({type:Boolean,reflect:!0})],R2=[D({type:Boolean,reflect:!0})],L2=[D({type:Boolean,reflect:!0})],I2=[D()],F2=[D({reflect:!0})],P2=[D({attribute:`help-text`})],N2=[D({reflect:!0,converter:Dd})],M2=[D({type:Boolean,reflect:!0})],j2=[D()],A2=[zl(`disabled`,{waitUntilFirstUpdate:!0})],k2=[zl([`defaultValue`,`value`],{waitUntilFirstUpdate:!0})],O2=[zl(`open`,{waitUntilFirstUpdate:!0})],f4){constructor(){super(...arguments),_(K,5,this),y(this,`validade`,new Wf(this,{interacaoEm:[`kk-blur`,`kk-input`]})),y(this,`hasSlotController`,new uu(this,`help-text`,`label`)),y(this,`localize`,new wl(this)),y(this,`typeToSelectString`,``),y(this,`typeToSelectTimeout`),y(this,`closeWatcher`),b(this,p4,_(K,8,this)),_(K,11,this),b(this,m4,_(K,12,this)),_(K,15,this),b(this,h4,_(K,16,this)),_(K,19,this),b(this,g4,_(K,20,this)),_(K,23,this),b(this,_4,_(K,24,this)),_(K,27,this),y(this,`vigiaDosRotulos`,new MutationObserver(()=>{this.multiple?this.requestUpdate():this.displayLabel=this.selectedOptions[0]?.getTextLabel()??``})),b(this,v4,_(K,28,this,!1)),_(K,31,this),b(this,y4,_(K,32,this,``)),_(K,35,this),b(this,b4,_(K,36,this)),_(K,39,this),b(this,x4,_(K,40,this,[])),_(K,43,this),b(this,S4,_(K,44,this,!1)),_(K,47,this),b(this,C4,_(K,48,this,``)),_(K,51,this),b(this,w4,_(K,52,this,!1)),_(K,55,this),b(this,T4,_(K,56,this,!1)),_(K,59,this),b(this,E4,_(K,60,this,[])),_(K,63,this),b(this,D4,_(K,64,this,``)),_(K,67,this),y(this,`_value`,``),b(this,O4,_(K,68,this,``)),_(K,71,this),b(this,k4,_(K,72,this,`medium`)),_(K,75,this),b(this,A4,_(K,76,this,``)),_(K,79,this),b(this,j4,_(K,80,this,!1)),_(K,83,this),b(this,M4,_(K,84,this,3)),_(K,87,this),b(this,N4,_(K,88,this,!1)),_(K,91,this),b(this,P4,_(K,92,this,!1)),_(K,95,this),b(this,F4,_(K,96,this)),_(K,99,this),b(this,I4,_(K,100,this,!1)),_(K,103,this),b(this,L4,_(K,104,this,!1)),_(K,107,this),b(this,R4,_(K,108,this,!1)),_(K,111,this),b(this,z4,_(K,112,this,!1)),_(K,115,this),b(this,B4,_(K,116,this,!1)),_(K,119,this),b(this,V4,_(K,120,this,``)),_(K,123,this),b(this,H4,_(K,124,this,`bottom`)),_(K,127,this),b(this,U4,_(K,128,this,``)),_(K,131,this),b(this,W4,_(K,132,this,``)),_(K,135,this),b(this,G4,_(K,136,this,!1)),_(K,139,this),b(this,K4,_(K,140,this,e=>m`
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
    `)),_(K,143,this),y(this,`handleDocumentFocusIn`,e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}),y(this,`handleDocumentKeyDown`,e=>{let t=e.target,n=t.closest(`.select__clear`)!==null,r=t.closest(`kk-icon-button`)!==null;if(!(n||r)){if(e.key===`Escape`&&this.open&&!this.closeWatcher&&(e.preventDefault(),e.stopPropagation(),this.procura=``,this.hide(),this.displayInput.focus({preventScroll:!0})),this.comProcura){this.teclarNaProcura(e);return}if(e.key===`Enter`||e.key===` `&&this.typeToSelectString===``){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if([`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key)){let t=this.getAllOptions(),n=t.indexOf(this.currentOption),r=Math.max(0,n);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key===`ArrowDown`?(r=n+1,r>t.length-1&&(r=0)):e.key===`ArrowUp`?(r=n-1,r<0&&(r=t.length-1)):e.key===`Home`?r=0:e.key===`End`&&(r=t.length-1),this.setCurrentOption(t[r])}if(e.key&&e.key.length===1||e.key===`Backspace`){let t=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key===`Backspace`)return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString=``,1e3),e.key===`Backspace`?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();let n=$s(this.typeToSelectString);for(let e of t)if($s(e.getTextLabel()).startsWith(n)){this.setCurrentOption(e);break}}}}),y(this,`handleDocumentMouseDown`,e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}),y(this,`antesDeDigitar`,()=>{this.comProcura&&!this.open&&(this.displayInput.value=``)}),y(this,`aoDigitar`,()=>{if(this.comProcura){if(this.procura=this.displayInput.value,this.allowCustom&&this.multiple&&this.procura.includes(D2)){let e=this.procura.split(D2),t=e.pop()??``;for(let t of e)this.procura=t,this.confirmarODigitado();this.procura=t}this.open?this.filtrar():this.open=!0}}),y(this,`apertarNaLista`,e=>{this.comProcura&&e.preventDefault()})}get value(){return this._value}set value(e){e=this.multiple?Array.isArray(e)?e:e.split(` `):Array.isArray(e)?e.join(` `):e,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get validity(){return this.valueInput.validity}get validationMessage(){return this.valueInput.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this.updateValidity()}connectedCallback(){super.connectedCallback(),setTimeout(()=>{this.handleDefaultSlotChange()}),this.vigiaDosRotulos.observe(this,{characterData:!0,subtree:!0}),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.vigiaDosRotulos.disconnect()}addOpenListeners(){document.addEventListener(`focusin`,this.handleDocumentFocusIn),document.addEventListener(`keydown`,this.handleDocumentKeyDown),document.addEventListener(`mousedown`,this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().addEventListener(`focusin`,this.handleDocumentFocusIn),`CloseWatcher`in window&&(this.closeWatcher?.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.open&&(this.procura=``,this.hide(),this.displayInput.focus({preventScroll:!0}))})}removeOpenListeners(){document.removeEventListener(`focusin`,this.handleDocumentFocusIn),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`mousedown`,this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().removeEventListener(`focusin`,this.handleDocumentFocusIn),this.closeWatcher?.destroy()}handleFocus(){this.hasFocus=!0,this.comProcura||this.displayInput.setSelectionRange(0,0),this.emit(`kk-focus`)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}get comProcura(){return this.searchable||this.allowCustom}get cheio(){return this.multiple&&this.max!==void 0&&this.selectedOptions.length>=this.max}teclarNaProcura(e){if(!(e.isComposing||e.composedPath().some(e=>e instanceof C2))){if(e.key===`Enter`){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}let t=this.getAllOptions().find(e=>e.current&&!e.hidden);t?this.escolherNaProcura(t):this.confirmarODigitado();return}if(e.key===`ArrowDown`||e.key===`ArrowUp`){if(e.preventDefault(),!this.open){this.show();return}let t=this.getAllOptions().filter(e=>!e.hidden);if(t.length===0)return;let n=t.findIndex(e=>e.current),r=e.key===`ArrowDown`?n+1:(n===-1?t.length:n)-1;this.setCurrentOption(t[(r+t.length)%t.length]);return}if(e.key===`Backspace`&&this.multiple&&this.displayInput.value===``){let t=this.selectedOptions.at(-1);t&&!t.disabled&&(e.preventDefault(),this.escolherNaProcura(t))}}}filtrar(){if(!this.comProcura)return;let e=$s(this.procura.trim()),t=this.getAllOptions();for(let n of t)n.hidden=e!==``&&!$s(n.getTextLabel()).includes(e);let n=t.filter(e=>!e.hidden),r=e===``?void 0:this.opcaoDeTexto(e);if(this.semOpcaoAVista=n.length===0,this.digitadoExiste=r!==void 0,!this.open)return;let i;e===``?(i=n.find(e=>e.current),!i&&!this.allowCustom&&(i=this.selectedOptions[0]??n[0])):i=r??(this.allowCustom?void 0:n.find(e=>!e.disabled)),this.setCurrentOption(i??null)}opcaoDeTexto(e){return this.getAllOptions().find(t=>$s(t.getTextLabel())===e)}escolherNaProcura(e){e.disabled||this.cheio&&!e.selected||(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(e):this.setSelectedOptions(e),this.depoisDeEscolher())}confirmarODigitado(){let e=this.procura.trim();if(!this.allowCustom||e===``||this.cheio)return;let t=this.opcaoDeTexto($s(e));if(t?.selected&&this.multiple){this.procura=``,this.filtrar();return}if(t){this.escolherNaProcura(t);return}let n=this.criarLivre(e);this.livres=this.multiple?[...this.livres,n]:[n],this.escolherNaProcura(n)}depoisDeEscolher(){this.procura=``,this.allowCustom&&this.setCurrentOption(null),this.multiple?this.filtrar():this.open&&this.hide(),this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)})}criarLivre(e){let t=document.createElement(`kk-option`);return t.custom=!0,t.value=e,t.textContent=e,t}conferirOsLivres(e){if(!this.allowCustom)return;let t=new Set(this.opcoesDaLista().map(e=>e.value)),n=e.filter((n,r)=>n!==``&&!t.has(n)&&e.indexOf(n)===r).map(e=>this.livres.find(t=>t.value===e)??this.criarLivre(e));n.length===this.livres.length&&n.every((e,t)=>e===this.livres[t])||(this.livres=n)}handleLabelClick(){this.displayInput.focus()}handleComboboxMouseDown(e){let t=e.composedPath(),n=t.some(e=>e instanceof Element&&e.tagName.toLowerCase()===`kk-icon-button`);this.disabled||n||this.comProcura&&this.open&&t.includes(this.displayInput)||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.key!==`Tab`&&(e.stopPropagation(),this.handleDocumentKeyDown(e))}handleClearClick(e){e.stopPropagation(),this.valueHasChanged=!0,this.value!==``&&(this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.emit(`kk-clear`),this.emit(`kk-input`),this.emit(`kk-change`)}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let t=e.target.closest(`kk-option`),n=this.value;t&&!t.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(t):this.setSelectedOptions(t),this.procura=``,this.multiple&&this.filtrar(),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.value!==n&&this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){customElements.get(`kk-option`)||customElements.whenDefined(`kk-option`).then(()=>this.handleDefaultSlotChange());let e=this.valueHasChanged?this.value:this.defaultValue,t=Array.isArray(e)?e:this.multiple?e.split(` `):[e];this.conferirOsLivres(t);let n=this.getAllOptions();this.setSelectedOptions(n.filter(e=>t.includes(e.value))),this.open&&this.filtrar()}handleTagRemove(e,t){e.stopPropagation(),this.valueHasChanged=!0,this.disabled||(this.toggleOptionSelection(t,!1),this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)}))}opcoesDaLista(){return[...this.querySelectorAll(`kk-option`)]}getAllOptions(){return[...this.opcoesDaLista(),...this.livres]}getFirstOption(){return this.querySelector(`kk-option`)}setCurrentOption(e){this.getAllOptions().forEach(e=>{e.current=!1,e.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,this.comProcura?Vy(e,this.listbox,`vertical`,`auto`):(e.tabIndex=0,e.focus())),this.comProcura&&(this.displayInput.ariaActiveDescendantElement=e)}setSelectedOptions(e){let t=this.getAllOptions(),n=Array.isArray(e)?e:[e];t.forEach(e=>{e.selected=!1}),n.length&&n.forEach(e=>{e.selected=!0}),this.selectionChanged()}toggleOptionSelection(e,t){this.cheio&&!e.selected&&t!==!1||(e.selected=t===!0||t===!1?t:!e.selected,this.selectionChanged())}selectionChanged(){let e=this.getAllOptions();this.selectedOptions=e.filter(e=>e.selected);let t=this.valueHasChanged;if(this.multiple){let e=this.selectedOptions.map(e=>e.value);this.value=e,this.displayLabel=this.placeholder&&this.value.length===0?``:this.localize.term(`numOptionsSelected`,this.selectedOptions.length);let t=new FormData;e.forEach(e=>{t.append(this.name,e)}),this._internals.setFormValue(t)}else{let e=this.selectedOptions[0],t=e?.value??``;this.value=t,this.displayLabel=e?.getTextLabel?.()??``,this._internals.setFormValue(t)}this.valueHasChanged=t,this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let n=this.getTag(e,t);return m`<div @kk-remove=${t=>this.handleTagRemove(t,e)}>
          ${typeof n==`string`?E2(n):n}
        </div>`}return t===this.maxOptionsVisible?m`<kk-tag size=${this.size}>+${this.selectedOptions.length-t}</kk-tag>`:m``})}handleDisabledChange(){this.disabled&&(this.open=!1,this.handleOpenChange())}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===`value`){let e=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=e}}handleValueChange(){if(!this.valueHasChanged){let e=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=e}let e=Array.isArray(this.value)?this.value:[this.value];this.conferirOsLivres(e);let t=this.getAllOptions();this.setSelectedOptions(t.filter(t=>e.includes(t.value)))}async handleOpenChange(){this.open&&!this.disabled?(this.comProcura?(this.setCurrentOption(null),this.filtrar()):this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption()),this.emit(`kk-show`),this.addOpenListeners(),this.popup.active=!0,requestAnimationFrame(()=>{this.comProcura||this.setCurrentOption(this.currentOption)}),await pf(this,this.popup.popup),this.currentOption&&Vy(this.currentOption,this.listbox,`vertical`,`auto`),this.emit(`kk-after-show`)):(this.confirmarODigitado(),this.procura=``,this.emit(`kk-hide`),this.removeOpenListeners(),await pf(this,this.popup.popup),this.open||(this.popup.active=!1,this.filtrar()),this.emit(`kk-after-hide`))}async show(){if(this.open||this.disabled)this.open=!1;else return this.open=!0,bd(this,`kk-after-show`)}async hide(){if(!this.open||this.disabled)this.open=!1;else return this.open=!1,bd(this,`kk-after-hide`)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.valueInput.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.valueInput,(e,t)=>this.toggleState(e,t))}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=this.clearable&&!this.disabled&&this.value.length>0,a=this.placeholder&&this.value&&this.value.length<=0,{comProcura:o}=this,s=o&&this.open?this.procura:o&&this.multiple?``:this.displayLabel,c=o&&this.multiple&&this.value.length>0?``:o&&this.open&&this.displayLabel||this.placeholder,l=this.procura.trim(),u=this.allowCustom&&l!==``&&!this.digitadoExiste&&!this.cheio,d=!o||!this.semOpcaoAVista||u?``:l===``&&this.allowCustom?this.localize.term(`typeAndEnter`):this.localize.term(`noResults`);return m`
      <div
        part="form-control"
        class=${E({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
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
            class=${E({select:!0,"select--standard":!0,"select--filled":this.filled,"select--pill":this.pill,"select--open":this.open,"select--disabled":this.disabled,"select--multiple":this.multiple,"select--searchable":o,"select--focused":this.hasFocus,"select--placeholder-visible":a,"select--top":this.placement===`top`,"select--bottom":this.placement===`bottom`,"select--small":this.size===`small`,"select--medium":this.size===`medium`,"select--large":this.size===`large`})}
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
                placeholder=${c}
                .disabled=${this.disabled}
                .value=${cm(s)}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                ?readonly=${!o}
                aria-autocomplete=${o?`list`:`none`}
                aria-controls="listbox"
                aria-expanded=${this.open?`true`:`false`}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled?`true`:`false`}
                aria-describedby="help-text"
                role="combobox"
                tabindex="0"
                @beforeinput=${this.antesDeDigitar}
                @input=${this.aoDigitar}
                @focus=${this.handleFocus}
                @blur=${this.handleBlur}
              />

              ${this.multiple?m`<div part="tags" class="select__tags">${this.tags}</div>`:``}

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

              ${i?m`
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
              @mousedown=${this.apertarNaLista}
              @mouseup=${this.handleOptionClick}
              @slotchange=${this.handleDefaultSlotChange}
            >
              <slot></slot>
              ${this.livres}
              ${u?m`<div
                      part="custom-option"
                      class="select__digitado"
                      role="option"
                      aria-selected="false"
                      @mouseup=${()=>this.confirmarODigitado()}
                    >
                      ${this.localize.term(`useTyped`,l)}
                    </div>`:``}
              ${d===``?``:m`<div
                      part="message"
                      class="select__mensagem"
                      role="option"
                      aria-disabled="true"
                      aria-selected="false"
                    >
                      ${d}
                    </div>`}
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
        <span class="select__aviso" aria-live="polite">${this.open?d:``}</span>
      </div>
    `}};K=it(f4),p4=new WeakMap,m4=new WeakMap,h4=new WeakMap,g4=new WeakMap,_4=new WeakMap,v4=new WeakMap,y4=new WeakMap,b4=new WeakMap,x4=new WeakMap,S4=new WeakMap,C4=new WeakMap,w4=new WeakMap,T4=new WeakMap,E4=new WeakMap,D4=new WeakMap,O4=new WeakMap,k4=new WeakMap,A4=new WeakMap,j4=new WeakMap,M4=new WeakMap,N4=new WeakMap,P4=new WeakMap,F4=new WeakMap,I4=new WeakMap,L4=new WeakMap,R4=new WeakMap,z4=new WeakMap,B4=new WeakMap,V4=new WeakMap,H4=new WeakMap,U4=new WeakMap,W4=new WeakMap,G4=new WeakMap,K4=new WeakMap,v(K,4,`popup`,d4,q,p4),v(K,4,`combobox`,u4,q,m4),v(K,4,`displayInput`,l4,q,h4),v(K,4,`valueInput`,c4,q,g4),v(K,4,`listbox`,s4,q,_4),v(K,4,`hasFocus`,o4,q,v4),v(K,4,`displayLabel`,a4,q,y4),v(K,4,`currentOption`,i4,q,b4),v(K,4,`selectedOptions`,r4,q,x4),v(K,4,`valueHasChanged`,n4,q,S4),v(K,4,`procura`,t4,q,C4),v(K,4,`semOpcaoAVista`,e4,q,w4),v(K,4,`digitadoExiste`,$2,q,T4),v(K,4,`livres`,Q2,q,E4),v(K,4,`name`,Z2,q,D4),v(K,3,`value`,X2,q),v(K,4,`defaultValue`,Y2,q,O4),v(K,4,`size`,J2,q,k4),v(K,4,`placeholder`,q2,q,A4),v(K,4,`multiple`,K2,q,j4),v(K,4,`maxOptionsVisible`,G2,q,M4),v(K,4,`searchable`,W2,q,N4),v(K,4,`allowCustom`,U2,q,P4),v(K,4,`max`,H2,q,F4),v(K,4,`disabled`,V2,q,I4),v(K,4,`clearable`,B2,q,L4),v(K,4,`open`,z2,q,R4),v(K,4,`filled`,R2,q,z4),v(K,4,`pill`,L2,q,B4),v(K,4,`label`,I2,q,V4),v(K,4,`placement`,F2,q,H4),v(K,4,`helpText`,P2,q,U4),v(K,4,`form`,N2,q,W4),v(K,4,`required`,M2,q,G4),v(K,4,`getTag`,j2,q,K4),v(K,1,`handleDisabledChange`,A2,q),v(K,1,`handleValueChange`,k2,q),v(K,1,`handleOpenChange`,O2,q),g(K,q),y(q,`styles`,[Al,lm,w2]),y(q,`dependencies`,{"kk-icon":Bu,"kk-option":Qv,"kk-popup":L,"kk-tag":C2}),y(q,`formAssociated`,!0),q.define(`kk-select`),Vf.define(`kk-spinner`);var q4=c`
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
    /* O calmo, e não o suave: o quadro fica sobre o véu do cartão, que tem a força do suave. */
    background-color: var(--kk-tema-bg-muted);
    color: var(--kk-tema-fg-emphasis);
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
`,J4,Y4,X4,Z4,Q4,$4,e3,t3,n3,r3,J,i3,a3,o3,s3,c3,l3,u3,d3,f3,p3=class extends (r3=k,n3=[D()],t3=[D()],e3=[D()],$4=[D()],Q4=[D()],Z4=[D({reflect:!0})],X4=[D({reflect:!0})],Y4=[D({type:Number})],J4=[D({attribute:`trend-label`})],r3){constructor(){super(...arguments),y(this,`localize`,new wl(this)),y(this,`hasSlotController`,new uu(this,`description`,`footer`,`icon`,`label`,`value`)),b(this,i3,_(J,8,this,``)),_(J,11,this),b(this,a3,_(J,12,this,``)),_(J,15,this),b(this,o3,_(J,16,this,``)),_(J,19,this),b(this,s3,_(J,20,this,``)),_(J,23,this),b(this,c3,_(J,24,this,`default`)),_(J,27,this),b(this,l3,_(J,28,this,``)),_(J,31,this),b(this,u3,_(J,32,this,`primary`)),_(J,35,this),b(this,d3,_(J,36,this)),_(J,39,this),b(this,f3,_(J,40,this,``)),_(J,43,this)}renderTendencia(){if(this.trend===void 0||this.trend===0)return h;let e=this.trend>0;return m`
      <span
        part="trend"
        class=${E({stat__trend:!0,"stat__trend--up":e,"stat__trend--down":!e})}
      >
        <kk-icon name=${e?`trending-up`:`trending-down`}></kk-icon>
        ${this.localizarPercentual(this.trend)}
        ${this.trendLabel?m`<span class="stat__trend-label">${this.trendLabel}</span>`:h}
      </span>
    `}localizarPercentual(e){let t=this.localize.escrita(),n=Math.round(Math.abs(e)*10)/10,r=n===0?``:e<0?`-`:`+`;return t.comPorcento(`${r}${t.numeroCom(n,{maximoDeCasas:1})}`)}render(){let e=Ol(this.tema,this.variant)??`primary`;return m`
      <kk-card part="base" class="stat" tema=${e} exportparts="base:card, body:card-body">
        <div class="stat__layout">
          ${this.icon!==``||this.hasSlotController.test(`icon`)?m`
                <div part="icon" class="stat__icon tema--${e}">
                  <slot name="icon">
                    ${this.icon?m`<kk-icon name=${this.icon} library=${this.library}></kk-icon>`:h}
                  </slot>
                </div>
              `:h}

          <div class="stat__info">
            <span part="label" class="stat__label"><slot name="label">${this.label}</slot></span>
            ${this.description||this.hasSlotController.test(`description`)?m`
                  <span part="description" class="stat__description">
                    <slot name="description">${this.description}</slot>
                  </span>
                `:h}
            <span part="value" class="stat__value"><slot name="value">${this.value}</slot></span>
            ${this.renderTendencia()}
          </div>
        </div>

        <slot name="footer"></slot>
      </kk-card>
    `}};J=it(r3),i3=new WeakMap,a3=new WeakMap,o3=new WeakMap,s3=new WeakMap,c3=new WeakMap,l3=new WeakMap,u3=new WeakMap,d3=new WeakMap,f3=new WeakMap,v(J,4,`label`,n3,p3,i3),v(J,4,`value`,t3,p3,a3),v(J,4,`description`,e3,p3,o3),v(J,4,`icon`,$4,p3,s3),v(J,4,`library`,Q4,p3,c3),v(J,4,`tema`,Z4,p3,l3),v(J,4,`variant`,X4,p3,u3),v(J,4,`trend`,Y4,p3,d3),v(J,4,`trendLabel`,J4,p3,f3),g(J,p3),y(p3,`styles`,[Al,kl,q4]),y(p3,`dependencies`,{"kk-card":om,"kk-icon":Bu}),p3.define(`kk-stat`);var m3=e=>c`
  ${e} .stepper__steps {
    flex-direction: column;
  }

  ${e} .stepper__step {
    flex: 0 0 auto;
    flex-direction: row;
    align-items: flex-start;
    text-align: start;
  }

  ${e} .stepper__step:not(:last-child) {
    padding-block-end: var(--kk-spacing-x-large);
  }

  ${e} .stepper__labels {
    align-items: flex-start;
    padding-block-start: var(--kk-spacing-2x-small);
  }

  ${e} .stepper__step:not(:last-child)::after {
    inset-block-start: calc(var(--kk-stepper-marker-size) + var(--kk-spacing-2x-small));
    inset-inline-start: calc(var(--kk-stepper-marker-size) / 2 - 1px);
    inline-size: 2px;
    block-size: calc(100% - var(--kk-stepper-marker-size) - var(--kk-spacing-x-small));
  }
`,h3=c`
  :host {
    --kk-stepper-marker-size: 2.5rem;
    --kk-stepper-track-color: var(--kk-color-neutral-200);
    --kk-stepper-track-color-active: var(--kk-color-primary-600);

    display: block;
    font-family: var(--kk-font-sans);
  }

  /*
   * Quem decide o desenho é a largura do LUGAR, e não a da tela: a ficha estreita numa tela larga também vira. A
   * vertical fica de fora, porque ela mede o próprio conteúdo, e o contêiner de largura não deixa.
   */
  .stepper:not(.stepper--vertical) {
    container-type: inline-size;
  }

  .stepper__steps {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .stepper__step {
    position: relative;
    display: flex;
    flex: 1 1 0;
    flex-direction: column;
    align-items: center;
    gap: var(--kk-spacing-x-small);
    min-inline-size: 0;
    text-align: center;
  }

  /*
   * O trecho entre duas etapas é um pseudoelemento da PRÓPRIA etapa, não um elemento
   * à parte: assim a régua não depende de nós intercalados no HTML e a última etapa
   * simplesmente não desenha o seu.
   */
  .stepper__step:not(:last-child)::after {
    content: '';
    position: absolute;
    inset-block-start: calc(var(--kk-stepper-marker-size) / 2);
    inset-inline-start: calc(50% + var(--kk-stepper-marker-size) / 2 + var(--kk-spacing-x-small));
    inline-size: calc(100% - var(--kk-stepper-marker-size) - var(--kk-spacing-large));
    block-size: 2px;
    background-color: var(--kk-stepper-track-color);
    transition: var(--kk-transition-medium) background-color;
  }

  .stepper__step--complete:not(:last-child)::after {
    background-color: var(--kk-stepper-track-color-active);
  }

  .stepper__marker {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    inline-size: var(--kk-stepper-marker-size);
    block-size: var(--kk-stepper-marker-size);
    padding: 0;
    border: solid 2px var(--kk-stepper-track-color);
    border-radius: var(--kk-border-radius-circle);
    background-color: var(--kk-panel-background-color);
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-semibold);
    color: var(--kk-color-neutral-600);
    transition:
      var(--kk-transition-fast) background-color,
      var(--kk-transition-fast) border-color,
      var(--kk-transition-fast) color;
  }

  button.stepper__marker {
    cursor: pointer;
  }

  button.stepper__marker:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  button.stepper__marker:disabled {
    cursor: default;
  }

  .stepper__step--active .stepper__marker {
    border-color: var(--kk-stepper-track-color-active);
    color: var(--kk-stepper-track-color-active);
  }

  .stepper__step--complete .stepper__marker {
    background-color: var(--kk-stepper-track-color-active);
    border-color: var(--kk-stepper-track-color-active);
    color: var(--kk-color-neutral-0);
  }

  .stepper__step--error .stepper__marker {
    background-color: var(--kk-color-danger-600);
    border-color: var(--kk-color-danger-600);
    color: var(--kk-color-neutral-0);
  }

  .stepper__step--disabled .stepper__marker {
    opacity: 0.5;
  }

  .stepper__labels {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--kk-spacing-3x-small);
    min-inline-size: 0;
  }

  .stepper__label {
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-semibold);
    color: var(--kk-color-neutral-600);
  }

  .stepper__step--active .stepper__label {
    color: var(--kk-primary-fg);
  }

  .stepper__step--error .stepper__label {
    color: var(--kk-danger-fg);
  }

  .stepper__description {
    font-size: var(--kk-font-size-x-small);
    color: var(--kk-color-text-muted);
  }

  /* O estado que o desenho diz pela cor e pelo símbolo, para quem ouve a tela. */
  .stepper__state {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  ${m3(c`.stepper--vertical`)}

  @container (max-width: 30rem) {
    ${m3(c`.stepper--auto`)}

    /* Presa na horizontal, no estreito os rótulos se sobreporiam: ficam os círculos, e o texto, para quem ouve. */
    .stepper--horizontal .stepper__labels {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .stepper__marker,
    .stepper__step::after {
      transition: none;
    }
  }
`,g3,_3,v3,y3,b3,x3,S3,C3,w3,T3,E3,D3,O3=class extends (x3=k,b3=[D({type:Array})],y3=[D({type:Number,reflect:!0})],v3=[D({reflect:!0})],_3=[D({type:Boolean,reflect:!0})],g3=[D()],x3){constructor(){super(...arguments),y(this,`localize`,new wl(this)),b(this,C3,_(S3,8,this,[])),_(S3,11,this),b(this,w3,_(S3,12,this,0)),_(S3,15,this),b(this,T3,_(S3,16,this,`auto`)),_(S3,19,this),b(this,E3,_(S3,20,this,!1)),_(S3,23,this),b(this,D3,_(S3,24,this,``)),_(S3,27,this)}estaConcluida(e,t){return!e.error&&(e.completed??t<this.current)}renderSimbolo(e,t){return e.error?m`<kk-icon name="x" library="system"></kk-icon>`:e.icon?m`<kk-icon name=${e.icon} library=${e.library??`default`}></kk-icon>`:this.estaConcluida(e,t)?m`<kk-icon name="check"></kk-icon>`:m`${t+1}`}renderEtapa(e,t){let n=t===this.current,r=this.estaConcluida(e,t),i=e.label||this.localize.term(`stepNum`,t+1,this.steps.length),a=e.error?this.localize.term(`stepWithError`):r?this.localize.term(`stepCompleted`):``,o=this.renderSimbolo(e,t);return m`
      <li
        part="step"
        class=${E({stepper__step:!0,"stepper__step--active":n,"stepper__step--complete":r,"stepper__step--error":e.error===!0,"stepper__step--disabled":e.disabled===!0})}
        aria-current=${n&&!this.selectable?`step`:h}
      >
        ${this.selectable?m`
              <button
                part="marker"
                type="button"
                class="stepper__marker"
                aria-current=${n?`step`:`false`}
                aria-label=${a===``?i:`${i}: ${a}`}
                ?disabled=${e.disabled===!0}
                @click=${()=>this.emit(`kk-step-select`,{detail:{index:t}})}
              >
                ${o}
              </button>
            `:m`<span part="marker" class="stepper__marker" aria-hidden="true">${o}</span>`}

        <span class="stepper__labels">
          <span class="stepper__label">${this.selectable?e.label:i}</span>
          ${e.description?m`<span class="stepper__description">${e.description}</span>`:h}
          ${a===``||this.selectable?h:m`<span class="stepper__state">${a}</span>`}
        </span>
      </li>
    `}render(){return m`
      <div part="base" class="stepper stepper--${this.orientation}">
        <ol part="steps" class="stepper__steps" aria-label=${this.label||this.localize.term(`progress`)}>
          ${this.steps.map((e,t)=>this.renderEtapa(e,t))}
        </ol>
      </div>
    `}};S3=it(x3),C3=new WeakMap,w3=new WeakMap,T3=new WeakMap,E3=new WeakMap,D3=new WeakMap,v(S3,4,`steps`,b3,O3,C3),v(S3,4,`current`,y3,O3,w3),v(S3,4,`orientation`,v3,O3,T3),v(S3,4,`selectable`,_3,O3,E3),v(S3,4,`label`,g3,O3,D3),g(S3,O3),y(O3,`styles`,[Al,h3]),y(O3,`dependencies`,{"kk-icon":Bu}),O3.define(`kk-stepper`);var k3=c`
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
    display: flex; /* esticado pela grade, a linha inteira responde ao toque (como o kk-checkbox) */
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
`,A3,j3,M3,N3,P3,F3,I3,L3,R3,z3,B3,V3,H3,U3,W3,Y,G3,K3,q3,J3,Y3,X3,Z3,Q3,$3,e6,t6,n6=class extends (W3=k,U3=[Pl(`input[type="checkbox"]`)],H3=[O()],V3=[D()],B3=[D()],z3=[D()],R3=[D({reflect:!0})],L3=[D({type:Boolean,reflect:!0})],I3=[D({type:Boolean,reflect:!0})],F3=[Il(`checked`)],P3=[D({reflect:!0,converter:Dd})],N3=[D({type:Boolean,reflect:!0})],M3=[D({attribute:`help-text`})],j3=[zl([`checked`,`value`],{waitUntilFirstUpdate:!0})],A3=[zl(`disabled`,{waitUntilFirstUpdate:!0})],W3){constructor(){super(...arguments),_(Y,5,this),y(this,`validade`,new Wf(this,{interacaoEm:[`kk-input`]})),y(this,`hasSlotController`,new uu(this,`help-text`)),b(this,G3,_(Y,8,this)),_(Y,11,this),b(this,K3,_(Y,12,this,!1)),_(Y,15,this),b(this,q3,_(Y,16,this,``)),_(Y,19,this),b(this,J3,_(Y,20,this,``)),_(Y,23,this),b(this,Y3,_(Y,24,this)),_(Y,27,this),b(this,X3,_(Y,28,this,`medium`)),_(Y,31,this),b(this,Z3,_(Y,32,this,!1)),_(Y,35,this),b(this,Q3,_(Y,36,this,!1)),_(Y,39,this),y(this,`defaultChecked`,_(Y,52,this,!1)),_(Y,55,this),b(this,$3,_(Y,40,this,``)),_(Y,43,this),b(this,e6,_(Y,44,this,!1)),_(Y,47,this),b(this,t6,_(Y,48,this,``)),_(Y,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return m`
      <div
        class=${E({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${E({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${w(this.value)}
            .checked=${cm(this.checked)}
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
    `}};Y=it(W3),G3=new WeakMap,K3=new WeakMap,q3=new WeakMap,J3=new WeakMap,Y3=new WeakMap,X3=new WeakMap,Z3=new WeakMap,Q3=new WeakMap,$3=new WeakMap,e6=new WeakMap,t6=new WeakMap,v(Y,4,`input`,U3,n6,G3),v(Y,4,`hasFocus`,H3,n6,K3),v(Y,4,`title`,V3,n6,q3),v(Y,4,`name`,B3,n6,J3),v(Y,4,`value`,z3,n6,Y3),v(Y,4,`size`,R3,n6,X3),v(Y,4,`disabled`,L3,n6,Z3),v(Y,4,`checked`,I3,n6,Q3),v(Y,4,`form`,P3,n6,$3),v(Y,4,`required`,N3,n6,e6),v(Y,4,`helpText`,M3,n6,t6),v(Y,1,`handleStateChange`,j3,n6),v(Y,1,`handleDisabledChange`,A3,n6),v(Y,5,`defaultChecked`,F3,n6),g(Y,n6),y(n6,`styles`,[Al,lm,k3]),y(n6,`formAssociated`,!0),n6.define(`kk-switch`);var r6=c`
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
`,i6,a6,o6,s6,c6,l6,u6,d6,f6,p6,m6,h6,g6,_6,v6,y6,b6,x6,S6,C6,w6,T6,E6,D6,O6,k6,A6,j6,M6,X,N6,P6,F6,I6,L6,R6,z6,B6,V6,H6,U6,W6,G6,K6,q6,J6,Y6,X6,Z6,Q6,$6,eb,tb,nb,rb,Z=class extends (M6=k,j6=[Pl(`.textarea__control`)],A6=[O()],k6=[D()],O6=[D()],D6=[D()],E6=[D({reflect:!0})],T6=[D({type:Boolean,reflect:!0})],w6=[D()],C6=[D({attribute:`help-text`})],S6=[D()],x6=[D({type:Number})],b6=[D()],y6=[D({type:Boolean,reflect:!0})],v6=[D({type:Boolean,reflect:!0})],_6=[D({reflect:!0,converter:Dd})],g6=[D({type:Boolean,reflect:!0})],h6=[D({type:Number})],m6=[D({type:Number})],p6=[D()],f6=[D({converter:{fromAttribute:e=>e!==`off`,toAttribute:e=>e?`on`:`off`}})],d6=[D()],u6=[D({type:Boolean})],l6=[D()],c6=[D({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],s6=[D()],o6=[Il()],a6=[zl(`disabled`,{waitUntilFirstUpdate:!0})],i6=[zl(`value`,{waitUntilFirstUpdate:!0})],M6){constructor(){super(...arguments),_(X,5,this),y(this,`validade`,new Wf(this,{interacaoEm:[`kk-blur`,`kk-input`]})),y(this,`hasSlotController`,new uu(this,`help-text`,`label`)),b(this,N6,_(X,8,this)),_(X,11,this),b(this,P6,_(X,12,this,!1)),_(X,15,this),b(this,F6,_(X,16,this,``)),_(X,19,this),b(this,I6,_(X,20,this,``)),_(X,23,this),b(this,L6,_(X,24,this,``)),_(X,27,this),b(this,R6,_(X,28,this,`medium`)),_(X,31,this),b(this,z6,_(X,32,this,!1)),_(X,35,this),b(this,B6,_(X,36,this,``)),_(X,39,this),b(this,V6,_(X,40,this,``)),_(X,43,this),b(this,H6,_(X,44,this,``)),_(X,47,this),b(this,U6,_(X,48,this,4)),_(X,51,this),b(this,W6,_(X,52,this,`vertical`)),_(X,55,this),b(this,G6,_(X,56,this,!1)),_(X,59,this),b(this,K6,_(X,60,this,!1)),_(X,63,this),b(this,q6,_(X,64,this,``)),_(X,67,this),b(this,J6,_(X,68,this,!1)),_(X,71,this),b(this,Y6,_(X,72,this)),_(X,75,this),b(this,X6,_(X,76,this)),_(X,79,this),b(this,Z6,_(X,80,this)),_(X,83,this),b(this,Q6,_(X,84,this,!0)),_(X,87,this),b(this,$6,_(X,88,this)),_(X,91,this),b(this,eb,_(X,92,this)),_(X,95,this),b(this,tb,_(X,96,this)),_(X,99,this),b(this,nb,_(X,100,this,!0)),_(X,103,this),b(this,rb,_(X,104,this)),_(X,107,this),y(this,`defaultValue`,_(X,108,this,``)),_(X,111,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this._internals.setFormValue(this.value),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.value),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleChange(){this.value=this.input.value,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleInput(){this.value=this.input.value,this.emit(`kk-input`)}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}handleValueChange(){this._internals.setFormValue(this.value)}updated(e){super.updated(e),e.has(`value`)&&this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}scrollPosition(e){if(e)typeof e.top==`number`&&(this.input.scrollTop=e.top),typeof e.left==`number`&&(this.input.scrollLeft=e.left);else return{top:this.input.scrollTop,left:this.input.scrollTop}}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.toggleState(`--empty`,!this.value),this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t;return m`
      <div
        part="form-control"
        class=${E({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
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
            class=${E({textarea:!0,"textarea--small":this.size===`small`,"textarea--medium":this.size===`medium`,"textarea--large":this.size===`large`,"textarea--standard":!this.filled,"textarea--filled":this.filled,"textarea--disabled":this.disabled,"textarea--focused":this.hasFocus,"textarea--empty":!this.value,"textarea--resize-none":this.resize===`none`,"textarea--resize-vertical":this.resize===`vertical`,"textarea--resize-auto":this.resize===`auto`})}
          >
            <textarea
              part="textarea"
              id="input"
              class="textarea__control"
              title=${this.title}
              name=${w(this.name)}
              .value=${cm(this.value)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${w(this.placeholder)}
              rows=${w(this.rows)}
              style=${ky({"--rows":String(this.rows)})}
              minlength=${w(this.minlength)}
              maxlength=${w(this.maxlength)}
              autocapitalize=${w(this.autocapitalize)}
              autocorrect=${this.autocorrect?`on`:`off`}
              ?autofocus=${this.autofocus}
              spellcheck=${w(this.spellcheck)}
              enterkeyhint=${w(this.enterkeyhint)}
              inputmode=${w(this.inputmode)}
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
    `}};X=it(M6),N6=new WeakMap,P6=new WeakMap,F6=new WeakMap,I6=new WeakMap,L6=new WeakMap,R6=new WeakMap,z6=new WeakMap,B6=new WeakMap,V6=new WeakMap,H6=new WeakMap,U6=new WeakMap,W6=new WeakMap,G6=new WeakMap,K6=new WeakMap,q6=new WeakMap,J6=new WeakMap,Y6=new WeakMap,X6=new WeakMap,Z6=new WeakMap,Q6=new WeakMap,$6=new WeakMap,eb=new WeakMap,tb=new WeakMap,nb=new WeakMap,rb=new WeakMap,v(X,4,`input`,j6,Z,N6),v(X,4,`hasFocus`,A6,Z,P6),v(X,4,`title`,k6,Z,F6),v(X,4,`name`,O6,Z,I6),v(X,4,`value`,D6,Z,L6),v(X,4,`size`,E6,Z,R6),v(X,4,`filled`,T6,Z,z6),v(X,4,`label`,w6,Z,B6),v(X,4,`helpText`,C6,Z,V6),v(X,4,`placeholder`,S6,Z,H6),v(X,4,`rows`,x6,Z,U6),v(X,4,`resize`,b6,Z,W6),v(X,4,`disabled`,y6,Z,G6),v(X,4,`readonly`,v6,Z,K6),v(X,4,`form`,_6,Z,q6),v(X,4,`required`,g6,Z,J6),v(X,4,`minlength`,h6,Z,Y6),v(X,4,`maxlength`,m6,Z,X6),v(X,4,`autocapitalize`,p6,Z,Z6),v(X,4,`autocorrect`,f6,Z,Q6),v(X,4,`autocomplete`,d6,Z,$6),v(X,4,`autofocus`,u6,Z,eb),v(X,4,`enterkeyhint`,l6,Z,tb),v(X,4,`spellcheck`,c6,Z,nb),v(X,4,`inputmode`,s6,Z,rb),v(X,1,`handleDisabledChange`,a6,Z),v(X,1,`handleValueChange`,i6,Z),v(X,5,`defaultValue`,o6,Z),g(X,Z),y(Z,`styles`,[Al,lm,r6]),y(Z,`formAssociated`,!0),Z.define(`kk-textarea`);var ib=new URL(`NotoSans-Bold-8sYD9-az.ttf`,import.meta.url).href,ab=new URL(`NotoSans-Regular-BBzrYbzD.ttf`,import.meta.url).href;function ob(e){return e.replace(/\D/g,``)}function sb(e){return e.toUpperCase().replace(/[^0-9A-Z]/g,``)}function cb(e){let t=ob(e);return/^\d{11}$/.test(t)?`${t.slice(0,3)}.${t.slice(3,6)}.${t.slice(6,9)}-${t.slice(9)}`:e}function lb(e){let t=sb(e);return/^[0-9A-Z]{12}\d{2}$/.test(t)?`${t.slice(0,2)}.${t.slice(2,5)}.${t.slice(5,8)}/${t.slice(8,12)}-${t.slice(12)}`:e}function ub(e){let t=sb(e);return t.length===11?cb(e):t.length===14?lb(e):e}function db(e,t,n=`application/json`){let r=t instanceof Blob?t:typeof t==`string`?new Blob([t],{type:`${n};charset=utf-8`}):new Blob([t.slice()],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function fb(e){return e instanceof DOMException&&e.name===`AbortError`}async function pb(e,t,n,r){let i=new File([e.slice()],t,{type:n});if(typeof navigator.share==`function`&&typeof navigator.canShare==`function`&&navigator.canShare({files:[i]}))try{return await navigator.share({files:[i],title:r}),`compartilhado`}catch(e){if(fb(e))return`cancelado`}return db(t,e,n),`baixado`}async function mb(e,t){if(typeof navigator.share==`function`)try{return await navigator.share(t===void 0?{text:e}:{title:t,text:e}),`compartilhado`}catch(e){if(fb(e))return`cancelado`}try{return await navigator.clipboard.writeText(e),`copiado`}catch{return`falhou`}}function hb({fontes:e,avisar:t}){return async({titulo:n,arquivo:r,texto:i,gerar:a,frases:o})=>{let s=e.fontesProntas(i)??await e.baixarFontes(i);if(s===void 0)return`falhou`;try{let e=await pb(a(s),r,`application/pdf`,n);return e===`compartilhado`&&t(o.compartilhado),e===`baixado`&&t(o.baixado),e}catch(e){return console.error(`${n}: a entrega do PDF falhou.`,e),t(o.naoCompartilhado,`danger`),`falhou`}}}var gb=[`cvt `,`fpgm`,`glyf`,`head`,`hhea`,`hmtx`,`loca`,`maxp`,`prep`],_b=class e{constructor(e){this.bytes=e,this.dados=new DataView(e.buffer,e.byteOffset,e.byteLength);let t=this.dados.getUint32(0);if(t!==65536&&t!==0x74727565)throw Error(`fonte: só TrueType com contorno glyf (a assinatura não é de TrueType)`);let n=new Map,r=this.dados.getUint16(4);for(let t=0;t<r;t+=1){let r=12+t*16,i=String.fromCharCode(...e.subarray(r,r+4));n.set(i,{deslocamento:this.dados.getUint32(r+8),tamanho:this.dados.getUint32(r+12)})}this.tabelas=n;for(let e of[`head`,`hhea`,`maxp`,`hmtx`,`loca`,`glyf`])if(!n.has(e))throw Error(`fonte: falta a tabela ${e}`);let i=this.tabela(`head`).deslocamento;this.unidadesPorEm=this.dados.getUint16(i+18),this.caixa=[this.dados.getInt16(i+36),this.dados.getInt16(i+38),this.dados.getInt16(i+40),this.dados.getInt16(i+42)],this.locaLonga=this.dados.getInt16(i+50)===1;let a=this.tabela(`hhea`).deslocamento,o=this.dados.getInt16(a+4),s=this.dados.getInt16(a+6),c=Math.round(o*.7),l=n.get(`OS/2`);l!==void 0&&(o=this.dados.getInt16(l.deslocamento+68),s=this.dados.getInt16(l.deslocamento+70),this.dados.getUint16(l.deslocamento)>=2&&l.tamanho>=90&&(c=this.dados.getInt16(l.deslocamento+88))),this.ascendente=o,this.descendente=s,this.alturaDaMaiuscula=c;let u=n.get(`post`);this.anguloItalico=u===void 0?0:this.dados.getInt32(u.deslocamento+4)/65536,this.quantosGlifos=this.dados.getUint16(this.tabela(`maxp`).deslocamento+4);let d=this.dados.getUint16(a+34),f=this.tabela(`hmtx`).deslocamento;this.avancos=new Uint16Array(this.quantosGlifos),this.laterais=new Int16Array(this.quantosGlifos);let p=0;for(let e=0;e<this.quantosGlifos;e+=1)e<d?(p=this.dados.getUint16(f+e*4),this.avancos[e]=p,this.laterais[e]=this.dados.getInt16(f+e*4+2)):(this.avancos[e]=p,this.laterais[e]=this.dados.getInt16(f+d*4+(e-d)*2));this.nome=this.lerNome()??`KobiFonte`}bytes;nome;unidadesPorEm;ascendente;descendente;alturaDaMaiuscula;caixa;anguloItalico;quantosGlifos;dados;tabelas;avancos;laterais;locaLonga;grupos;static ler(t){return new e(t)}tabela(e){let t=this.tabelas.get(e);if(t===void 0)throw Error(`fonte: falta a tabela ${e}`);return t}lerNome(){let e=this.tabelas.get(`name`);if(e===void 0)return;let t=e.deslocamento,n=this.dados.getUint16(t+2),r=t+this.dados.getUint16(t+4),i;for(let e=0;e<n;e+=1){let n=t+6+e*12,a=this.dados.getUint16(n);if(this.dados.getUint16(n+6)!==6)continue;let o=this.dados.getUint16(n+8),s=r+this.dados.getUint16(n+10);if(a===3||a===0){let e=``;for(let t=0;t+1<o;t+=2)e+=String.fromCharCode(this.dados.getUint16(s+t));return e}a===1&&(i=String.fromCharCode(...this.bytes.subarray(s,s+o)))}return i}lerCmap(){let e=this.tabela(`cmap`).deslocamento,t=this.dados.getUint16(e+2),n,r;for(let i=0;i<t;i+=1){let t=e+4+i*8,a=this.dados.getUint16(t),o=this.dados.getUint16(t+2),s=e+this.dados.getUint32(t+4),c=this.dados.getUint16(s);(a===0||a===3&&(o===1||o===10))&&(c===12&&n===void 0&&(n=s),c===4&&r===void 0&&(r=s))}if(n!==void 0){let e=this.dados.getUint32(n+12),t=[];for(let r=0;r<e;r+=1){let e=n+16+r*12;t.push({inicio:this.dados.getUint32(e),fim:this.dados.getUint32(e+4),glifo:this.dados.getUint32(e+8)})}return t}if(r===void 0)throw Error(`fonte: sem cmap Unicode (formato 4 ou 12)`);let i=this.dados.getUint16(r+6)/2,a=r+14,o=a+i*2+2,s=o+i*2,c=s+i*2,l=[];for(let e=0;e<i;e+=1){let t=this.dados.getUint16(a+e*2),n=this.dados.getUint16(o+e*2),r=this.dados.getInt16(s+e*2),i=c+e*2,u=this.dados.getUint16(i);if(n!==65535){if(u===0){l.push({inicio:n,fim:t,glifo:n+r&65535});continue}for(let e=n;e<=t;e+=1){let t=i+u+(e-n)*2,a=this.dados.getUint16(t);a!==0&&l.push({inicio:e,fim:e,glifo:a+r&65535})}}}return l.sort((e,t)=>e.inicio-t.inicio)}glifo(e){this.grupos??=this.lerCmap();let t=this.grupos,n=0,r=t.length-1;for(;n<=r;){let i=n+r>>1,a=t[i];if(a===void 0)break;if(e<a.inicio)r=i-1;else if(e>a.fim)n=i+1;else return a.glifo+(e-a.inicio)}return 0}largura(e){return Math.round((this.avancos[e]??0)*1e3/this.unidadesPorEm)}glifoCru(e){let t=this.tabela(`loca`).deslocamento,n=this.tabela(`glyf`).deslocamento,r=this.locaLonga?this.dados.getUint32(t+e*4):this.dados.getUint16(t+e*2)*2,i=this.locaLonga?this.dados.getUint32(t+(e+1)*4):this.dados.getUint16(t+(e+1)*2)*2;return this.bytes.subarray(n+r,n+i)}componentes(e){if(e.length<10)return[];let t=new DataView(e.buffer,e.byteOffset,e.byteLength);if(t.getInt16(0)>=0)return[];let n=[],r=10,i=32;for(;i&32&&r+4<=e.length;)i=t.getUint16(r),n.push({posicao:r+2,glifo:t.getUint16(r+2)}),r+=4+(i&1?4:2),i&8?r+=2:i&64?r+=4:i&128&&(r+=8);return n}recortar(e){if(e[0]!==0)throw Error(`fonte: o recorte começa pelo glifo 0 (.notdef)`);let t=[...e],n=new Map(t.map((e,t)=>[e,t]));for(let e=0;e<t.length;e+=1)for(let r of this.componentes(this.glifoCru(t[e]??0)))n.has(r.glifo)||(n.set(r.glifo,t.length),t.push(r.glifo));let r=[],i=new DataView(new ArrayBuffer((t.length+1)*4)),a=0;for(let[e,o]of t.entries()){i.setUint32(e*4,a);let t=this.glifoCru(o),s=new Uint8Array(t.length+(4-t.length%4)%4);s.set(t);let c=new DataView(s.buffer);for(let e of this.componentes(t))c.setUint16(e.posicao,n.get(e.glifo)??0);r.push(s),a+=s.length}i.setUint32(t.length*4,a);let o=new Uint8Array(a),s=0;for(let e of r)o.set(e,s),s+=e.length;let c=new DataView(new ArrayBuffer(t.length*4));for(let[e,n]of t.entries())c.setUint16(e*4,this.avancos[n]??0),c.setInt16(e*4+2,this.laterais[n]??0);let l=e=>{let t=this.tabela(e);return this.bytes.slice(t.deslocamento,t.deslocamento+t.tamanho)},u=l(`head`);new DataView(u.buffer).setUint32(8,0),new DataView(u.buffer).setInt16(50,1);let d=l(`hhea`);new DataView(d.buffer).setUint16(34,t.length);let f=l(`maxp`);new DataView(f.buffer).setUint16(4,t.length);let p=new Map([[`glyf`,o],[`head`,u],[`hhea`,d],[`hmtx`,new Uint8Array(c.buffer)],[`loca`,new Uint8Array(i.buffer)],[`maxp`,f]]);for(let e of[`cvt `,`fpgm`,`prep`])this.tabelas.has(e)&&p.set(e,l(e));return yb(p)}};function vb(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=0;for(let r=0;r+3<e.length;r+=4)n=n+t.getUint32(r)>>>0;let r=e.length%4;if(r!==0){let t=0;for(let n=0;n<4;n+=1)t=t<<8|(n<r?e[e.length-r+n]??0:0);n=n+(t>>>0)>>>0}return n}function yb(e){let t=[...e.keys()].filter(e=>gb.includes(e)).sort(),n=t.length,r=1,i=0;for(;r*2<=n;)r*=2,i+=1;let a=12+n*16,o=a;for(let n of t)o+=Math.ceil((e.get(n)?.length??0)/4)*4;let s=new Uint8Array(o),c=new DataView(s.buffer);c.setUint32(0,65536),c.setUint16(4,n),c.setUint16(6,r*16),c.setUint16(8,i),c.setUint16(10,n*16-r*16);let l=a,u=0;for(let[n,r]of t.entries()){let t=e.get(r)??new Uint8Array,i=12+n*16;for(let e=0;e<4;e+=1)c.setUint8(i+e,r.charCodeAt(e));c.setUint32(i+4,vb(t)),c.setUint32(i+8,l),c.setUint32(i+12,t.length),s.set(t,l),r===`head`&&(u=l),l+=Math.ceil(t.length/4)*4}return c.setUint32(u+8,0xb1b0afba-vb(s)>>>0),s}var bb=/[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/u,xb=/[぀-ヿㇰ-ㇿｦ-ﾟ]/u,Sb=/[ᄀ-ᇿ㄰-㆏가-힯]/u,Cb=/[⺀-⿟　-〿㐀-䶿一-鿿豈-﫿＀-･\u{20000}-\u{3134f}]/u;function wb(e){let t=e.toLowerCase().split(`-`)[0];if(t===`ar`)return`arabe`;if(t===`ja`)return`japonesa`;if(t===`zh`)return`chinesa`;if(t===`ko`)return`coreana`}function Tb(e,t=`pt-BR`){let n=new Set([`latina`]),r=wb(t);return r!==void 0&&n.add(r),bb.test(e)&&n.add(`arabe`),xb.test(e)&&n.add(`japonesa`),Sb.test(e)&&n.add(`coreana`),Cb.test(e)&&r!==`japonesa`&&r!==`chinesa`&&r!==`coreana`&&!n.has(`japonesa`)&&n.add(`chinesa`),[...n]}function Eb(e,t=`pt-BR`,n=`ltr`){let r=wb(t),i=e=>e===`latina`?0:e===r?1:e===`arabe`?2:3,a=[...e].sort((e,t)=>i(e.escrita)-i(t.escrita));return{normal:a.map(e=>({fonte:e.normal})),negrito:a.map(e=>e.negrito===void 0?{fonte:e.normal,negritoSintetico:!0}:{fonte:e.negrito}),direcao:n}}function Db(e,t=Ob){let n=new Map,r=new Map,i=e=>{let i=r.get(e);if(i!==void 0)return Promise.resolve(i);let a=n.get(e);return a===void 0&&(a=t(e).then(t=>{let n=_b.ler(t);return r.set(e,n),n}),a.then(()=>n.delete(e),()=>n.delete(e)),n.set(e,a)),a},a=(t,n)=>Tb(t,n).filter(t=>e[t]!==void 0),o=(t,n=`pt-BR`,i=`ltr`)=>{let o=[];for(let i of a(t,n)){let t=e[i],n=r.get(t.normal),a=t.negrito===void 0?void 0:r.get(t.negrito);if(n===void 0||t.negrito!==void 0&&a===void 0)return;o.push(a===void 0?{escrita:i,normal:n}:{escrita:i,normal:n,negrito:a})}return Eb(o,n,i)},s=async(t,n=`pt-BR`,r=`ltr`)=>Eb(await Promise.all(a(t,n).map(async t=>{let n=e[t],[r,a]=await Promise.all([i(n.normal),n.negrito===void 0?void 0:i(n.negrito)]);return a===void 0?{escrita:t,normal:r}:{escrita:t,normal:r,negrito:a}})),n,r);return{prontas:o,carregar:s,aquecer:(e=`pt-BR`)=>{s(``,e).catch(()=>{})}}}async function Ob(e){let t=await fetch(e);if(!t.ok)throw Error(`pdf: a fonte ${e} n\xE3o veio (${t.status})`);return new Uint8Array(await t.arrayBuffer())}function kb(e){let t=Db(e.enderecos);return{fontesProntas(n){let r=e.idioma();return t.prontas(n,r,e.direcaoDe(r))},async baixarFontes(n){let r=e.idioma();try{return await t.carregar(n,r,e.direcaoDe(r))}catch(t){console.error(`PDF: a fonte não desceu.`,t),e.aoFalhar();return}},aquecerFontesDoPdf(){t.aquecer(e.idioma())}}}var Ab=[[1569,1],[1570,2],[1571,2],[1572,2],[1573,2],[1574,4],[1575,2],[1576,4],[1577,2],[1578,4],[1579,4],[1580,4],[1581,4],[1582,4],[1583,2],[1584,2],[1585,2],[1586,2],[1587,4],[1588,4],[1589,4],[1590,4],[1591,4],[1592,4],[1593,4],[1594,4],[1601,4],[1602,4],[1603,4],[1604,4],[1605,4],[1606,4],[1607,4],[1608,2],[1609,2],[1610,4]],jb=(()=>{let e=new Map,t=65152;for(let[n,r]of Ab)e.set(n,Array.from({length:r},(e,n)=>t+n)),t+=r;return e})(),Mb=new Map([[1570,65269],[1571,65271],[1573,65273],[1575,65275]]),Nb=1604,Pb=1600,Fb=8205;function Ib(e){return e>=1552&&e<=1562||e>=1611&&e<=1631||e===1648||e>=1750&&e<=1756||e>=1759&&e<=1764||e===1767||e===1768||e>=1770&&e<=1773}function Lb(e){return e===Pb||e===Fb||(jb.get(e)?.length??0)>=2}function Rb(e){return e===Pb||e===Fb||(jb.get(e)?.length??0)===4}function zb(e){return/[؀-ۿݐ-ݿࢠ-ࣿ]/u.test(e)}function Bb(e){let t=[...e].map(e=>e.codePointAt(0)??0),n=(e,n)=>{let r=e+n;for(;r>=0&&r<t.length&&Ib(t[r]??0);)r+=n;return r},r=e=>e>=0&&e<t.length?t[e]:void 0,i=[];for(let e=0;e<t.length;e+=1){let a=t[e]??0,o=jb.get(a);if(o===void 0){i.push({codigo:a,texto:String.fromCodePoint(a)});continue}let s=r(n(e,-1)),c=n(e,1),l=r(c),u=s!==void 0&&Rb(s)&&Lb(a);if(a===Nb&&l!==void 0&&Mb.has(l)){let n=Mb.get(l)??0;i.push({codigo:u?n+1:n,texto:String.fromCodePoint(a,l)});for(let n=e+1;n<c;n+=1)i.push({codigo:t[n]??0,texto:String.fromCodePoint(t[n]??0)});e=c;continue}let d=l!==void 0&&Rb(a)&&Lb(l),f=u&&d?3:u?1:d?2:0;i.push({codigo:o[f]??o[0]??a,texto:String.fromCodePoint(a)})}return i}function Vb(e){return e>=48&&e<=57?`EN`:e>=1632&&e<=1641||e===1643||e===1644?`AN`:e>=1776&&e<=1785?`EN`:e===43||e===45||e===8722?`ES`:e===35||e===36||e===37||e===176||e>=162&&e<=165||e===8240||e>=8352&&e<=8399||e===1642?`ET`:e===44||e===46||e===47||e===58||e===160||e===1548?`CS`:e===32||e===9||e===10||e===8232?`WS`:e===8206?`L`:e===8207?`R`:e===1564?`AL`:e>=768&&e<=879||e>=1552&&e<=1562||e>=1611&&e<=1631||e===1648||e>=1750&&e<=1773&&e!==1757&&e!==1758?`NSM`:e>=1424&&e<=1535?`R`:e>=1536&&e<=1791||e>=1872&&e<=1919||e>=2208&&e<=2303||e>=64336&&e<=65023||e>=65136&&e<=65278?`AL`:e<128?e>=65&&e<=90||e>=97&&e<=122?`L`:`ON`:e>=161&&e<=191||e===215||e===247||e>=8192&&e<=11263||e>=12288&&e<=12351||e>=65040&&e<=65135||e>=65281&&e<=65295||e>=65306&&e<=65312?`ON`:`L`}var Hb=new Map([[40,41],[60,62],[91,93],[123,125],[171,187],[8249,8250],[8261,8262],[8317,8318],[8804,8805]].flatMap(([e=0,t=0])=>[[e,t],[t,e]])),Ub=e=>e===`L`||e===`R`||e===`AL`;function Wb(e,t){if(e.length===0)return[];let n=e.map(e=>Vb(e.codigo));if(t===`ltr`&&!n.some(e=>e===`R`||e===`AL`||e===`AN`))return[...e];let r=t===`rtl`?`R`:`L`,i=n.length;for(let e=0;e<i;e+=1)n[e]===`NSM`&&(n[e]=e===0?r:n[e-1]??r);let a=r;for(let e=0;e<i;e+=1){let t=n[e];t===`EN`&&a===`AL`&&(n[e]=`AN`),t!==void 0&&Ub(t)&&(a=t)}for(let e=0;e<i;e+=1)n[e]===`AL`&&(n[e]=`R`);for(let e=1;e<i-1;e+=1){let t=n[e-1],r=n[e+1];n[e]===`ES`&&t===`EN`&&r===`EN`?n[e]=`EN`:n[e]===`CS`&&t===r&&(t===`EN`||t===`AN`)&&(n[e]=t)}for(let e=0;e<i;e+=1){if(n[e]!==`ET`)continue;let t=e;for(;t<i&&n[t]===`ET`;)t+=1;let r=n[e-1]===`EN`||n[t]===`EN`;for(let i=e;i<t;i+=1)n[i]=r?`EN`:`ON`;e=t-1}for(let e=0;e<i;e+=1){let t=n[e];(t===`ES`||t===`CS`||t===`ET`)&&(n[e]=`ON`)}a=r;for(let e=0;e<i;e+=1){let t=n[e];t===`EN`&&a===`L`&&(n[e]=`L`),(t===`L`||t===`R`)&&(a=t)}let o=e=>e===`L`?`L`:e===`R`||e===`EN`||e===`AN`?`R`:void 0;for(let e=0;e<i;e+=1){if(n[e]!==`ON`&&n[e]!==`WS`)continue;let t=e;for(;t<i&&(n[t]===`ON`||n[t]===`WS`);)t+=1;let a=e===0?r:o(n[e-1]),s=t===i?r:o(n[t]),c=a!==void 0&&a===s?a:r;for(let r=e;r<t;r+=1)n[r]=c;e=t-1}let s=+(t===`rtl`),c=n.map(e=>s===0?e===`R`?1:e===`EN`||e===`AN`?2:0:e===`L`||e===`EN`||e===`AN`?2:1),l=e.map((e,t)=>t),u=Math.max(...c);for(let e=u;e>=1;--e)for(let t=0;t<i;t+=1){if((c[l[t]??0]??0)<e)continue;let n=t;for(;n<i&&(c[l[n]??0]??0)>=e;)n+=1;let r=l.slice(t,n).reverse();l.splice(t,n-t,...r),t=n-1}return l.map(t=>{let n=e[t]??{codigo:32,texto:` `},r=(c[t]??0)%2==1?Hb.get(n.codigo):void 0;return r===void 0?n:{codigo:r,texto:n.texto}})}function Gb(e){return e<32||e>=127&&e<160||e===173||e===1564||e>=8203&&e<=8207||e>=8234&&e<=8238||e>=8288&&e<=8303||e===65279||e>=65024&&e<=65039||e>=917760&&e<=917999}function Kb(e){return e>=11904&&e<=12255||e>=12288&&e<=12543||e>=12784&&e<=12799||e>=13312&&e<=19903||e>=19968&&e<=40959||e>=63744&&e<=64255||e>=65280&&e<=65519||e>=131072&&e<=201551}var qb=new Set([...`、。，．・：；？！ー）」』】〕〉》〙〗〟’”ゝゞヽヾぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶ々〻゠〜`,...`)]},.:;!?%`].map(e=>e.codePointAt(0)??0)),Jb=new Set([...`（「『【〔〈《〘〖〝‘“([{`].map(e=>e.codePointAt(0)??0));function Yb(e){let t=[],n=``,r=!1,i=!1,a=()=>{n!==``&&t.push({texto:n,espacoAntes:r}),n=``};for(let o of e){let e=o.codePointAt(0)??0;/\s/u.test(o)?(a(),i=t.length>0):Kb(e)?(a(),t.push({texto:o,espacoAntes:i}),i=!1):(n===``&&(r=i,i=!1),n+=o)}a();let o=[];for(let e of t){let t=o.at(-1),n=e.texto.codePointAt(0)??0,r=t===void 0?0:[...t.texto].at(-1)?.codePointAt(0)??0;t!==void 0&&!e.espacoAntes&&(qb.has(n)||Jb.has(r))?t.texto+=e.texto:o.push({...e})}return o}var Xb=class{constructor(e){if(this.fontes=e,e.normal.length===0||e.negrito.length===0)throw Error(`pdf: a cadeia de fontes está vazia (ver carregadorDeFontes)`)}fontes;achados=new Map([[`normal`,new Map],[`negrito`,new Map]]);get direcao(){return this.fontes.direcao??`ltr`}unidades(e){return(zb(e)?Bb(e):[...e].map(e=>({codigo:e.codePointAt(0)??0,texto:e}))).map(e=>e.codigo!==32&&/^\s$/u.test(e.texto)?{codigo:32,texto:` `}:e)}achar(e,t){let n=this.achados.get(t)??new Map,r=n.get(e);if(r!==void 0)return r;let i=t===`negrito`?this.fontes.negrito:this.fontes.normal,a;for(let t of i){let n=t.fonte.glifo(e);if(n!==0){a={face:t,glifo:n};break}}let o=a??{face:i[0],glifo:0};return n.set(e,o),o}milesimos(e,t){let n=0;for(let r of this.unidades(e)){if(Gb(r.codigo))continue;let{face:e,glifo:i}=this.achar(r.codigo,t);n+=e.fonte.largura(i)}return n}largura(e,t,n=`normal`){return this.milesimos(e,n)*t/1e3}cortar(e,t,n,r=`normal`){if(this.largura(e,n,r)<=t)return e;let i=[...e],a=1,o=i.length;for(;o-a>1;){let e=a+o>>1,s=`${i.slice(0,e).join(``).trimEnd()}...`;this.largura(s,n,r)<=t?a=e:o=e}return`${i.slice(0,a).join(``).trimEnd()}...`}quebrar(e,t,n,r=`normal`){let i=[],a=``;for(let o of Yb(e)){let e=a===``?o.texto:`${a}${o.espacoAntes?` `:``}${o.texto}`;this.largura(e,n,r)<=t?a=e:(a!==``&&i.push(a),a=this.largura(o.texto,n,r)<=t?o.texto:this.cortar(o.texto,t,n,r))}return a!==``&&i.push(a),i.length===0?[``]:i}trechos(e,t=`normal`){let n=[];for(let r of Wb(this.unidades(e),this.direcao)){if(Gb(r.codigo))continue;let{face:e,glifo:i}=this.achar(r.codigo,t),a=e.fonte.largura(i),o=n.at(-1);o!==void 0&&o.face===e?(o.glifos.push(i),o.textos.push(r.texto),o.largura+=a):n.push({face:e,glifos:[i],textos:[r.texto],largura:a})}return n}},Zb=[0,0,0],Qb=[.42,.45,.5],$b=[.11,.64,.35],e8=[.79,.15,.15],t8=[.85,.87,.89],n8=.03;function Q(e){return(Math.round(e*1e3)/1e3).toString()}function r8(e,t){return`${Q(e[0])} ${Q(e[1])} ${Q(e[2])} ${t}
`}function i8(e){return e.toString(16).toUpperCase().padStart(4,`0`)}function a8(e){let t=``;for(let n=0;n<e.length;n+=1)t+=i8(e.charCodeAt(n));return t}var o8=class{usos=new Map;uso(e){let t=this.usos.get(e);return t===void 0&&(t={recurso:`F${this.usos.size+1}`,glifos:[0],novos:new Map([[0,0]]),textos:[``]},this.usos.set(e,t)),t}cid(e,t,n){let r=e.novos.get(t);return r===void 0?(r=e.glifos.length,e.glifos.push(t),e.novos.set(t,r),e.textos.push(n)):e.textos[r]===``&&n!==``&&(e.textos[r]=n),r}},s8=class{constructor(e,t,n,r){this.largura=e,this.altura=t,this.tipos=n,this.registro=r}largura;altura;tipos;registro;operadores=[];get espelhada(){return this.tipos.direcao===`rtl`}paraPdf(e){return this.altura-e}paraX(e){return this.espelhada?this.largura-e:e}texto(e,t,n,r={}){if(e===``)return;let i=r.tamanho??10,a=r.fonte??`normal`,o=r.cor??Zb,s=this.tipos.trechos(e,a);if(s.length===0)return;let c=s.reduce((e,t)=>e+t.largura,0)*i/1e3,l=r.alinhamento??`inicio`;this.espelhada&&l!==`centro`&&(l=l===`inicio`?`fim`:`inicio`);let u=this.paraX(t),d=l===`fim`?u-c:l===`centro`?u-c/2:u;this.operadores.push(`BT
`,r8(o,`rg`),`${Q(d)} ${Q(this.paraPdf(n))} Td
`);let f=!1;for(let e of s){let t=this.registro.uso(e.face.fonte),n=e.glifos.map((n,r)=>this.registro.cid(t,n,e.textos[r]??``));this.operadores.push(`/${t.recurso} ${Q(i)} Tf
`);let r=a===`negrito`&&e.face.negritoSintetico===!0;r&&!f?this.operadores.push(`2 Tr ${Q(i*n8)} w
`,r8(o,`RG`)):!r&&f&&this.operadores.push(`0 Tr
`),f=r,this.operadores.push(`<${n.map(i8).join(``)}> Tj
`)}f&&this.operadores.push(`0 Tr
`),this.operadores.push(`ET
`)}linha(e,t,n,r,i=.5,a=t8){this.operadores.push(r8(a,`RG`),`${Q(i)} w
`,`${Q(this.paraX(e))} ${Q(this.paraPdf(t))} m ${Q(this.paraX(n))} ${Q(this.paraPdf(r))} l S
`)}caminho(e,t={}){let[n,...r]=e;if(n===void 0)return;let i=([e,t])=>`${Q(this.paraX(e))} ${Q(this.paraPdf(t))}`,a=`${i(n)} m ${r.map(e=>`${i(e)} l`).join(` `)}`,o=[`q
`];if(t.preenchimento!==void 0&&o.push(r8(t.preenchimento,`rg`),`${a} h f
`),t.semTraco!==!0&&r.length>0){let[e,n]=t.tracejado??[0,0];o.push(r8(t.cor??Zb,`RG`),`${Q(t.espessura??1)} w 1 J 1 j
`,e>0?`[${Q(e)} ${Q(n)}] 0 d
`:``,`${a} S
`)}o.push(`Q
`),this.operadores.push(...o)}circulo(e,t,n,r){let i=n*.5523,a=this.paraX(e),o=this.paraPdf(t),s=(e,t)=>`${Q(e)} ${Q(t)}`;this.operadores.push(r8(r,`rg`),`${s(a+n,o)} m ${s(a+n,o+i)} ${s(a+i,o+n)} ${s(a,o+n)} c ${s(a-i,o+n)} ${s(a-n,o+i)} ${s(a-n,o)} c ${s(a-n,o-i)} ${s(a-i,o-n)} ${s(a,o-n)} c ${s(a+i,o-n)} ${s(a+n,o-i)} ${s(a+n,o)} c f
`)}retangulo(e,t,n,r,i){let a=this.espelhada?this.largura-e-n:e;this.operadores.push(r8(i,`rg`),`${Q(a)} ${Q(this.paraPdf(t+r))} ${Q(n)} ${Q(r)} re f
`)}imagem(e,t,n,r,i){let a=this.espelhada?this.largura-t-r:t;this.operadores.push(`q ${Q(r)} 0 0 ${Q(i)} ${Q(a)} ${Q(this.paraPdf(n+i))} cm /${e.recurso} Do Q
`)}conteudo(){return this.operadores.join(``)}};function c8(e){if(e[0]!==255||e[1]!==216)throw Error(`a imagem do PDF não é um JPEG`);let t=2;for(;t+9<e.length;){if(e[t]!==255){t+=1;continue}let n=e[t+1]??0,r=(e[t+2]??0)<<8|(e[t+3]??0);if(n>=192&&n<=207&&n!==196&&n!==200&&n!==204)return{altura:(e[t+5]??0)<<8|(e[t+6]??0),largura:(e[t+7]??0)<<8|(e[t+8]??0),componentes:e[t+9]??3};t+=2+r}throw Error(`o JPEG do PDF não diz o tamanho`)}var l8=class{constructor(e,t=595,n=842){this.largura=t,this.altura=n,this.tipos=e instanceof Xb?e:new Xb(e)}largura;altura;tipos;folhas=[];registro=new o8;imagens=[];imagemJpeg(e){let t={...c8(e),bytes:e,recurso:`Im${this.imagens.length}`};return this.imagens.push(t),t}novaPagina(){let e=new s8(this.largura,this.altura,this.tipos,this.registro);return this.folhas.push(e),e}get paginas(){return this.folhas}bytes(){this.folhas.length===0&&this.novaPagina();let e=[],t=0,n=n=>{e.push(n),t+=n.length},r=e=>{let t=new Uint8Array(e.length);for(let n=0;n<e.length;n+=1)t[n]=e.charCodeAt(n)&255;n(t)},i=new Map,a=(e,a,o)=>{i.set(e,t),r(`${e} 0 obj
${a}
`),o!==void 0&&(r(`stream
`),n(o),r(`
endstream
`)),r(`endobj
`)},o=e=>{let t=new Uint8Array(e.length);for(let n=0;n<e.length;n+=1)t[n]=e.charCodeAt(n);return t};r(`%PDF-1.7
%âãÏÓ
`);let s=[...this.registro.usos.entries()],c=3+s.length*5,l=this.folhas.map((e,t)=>c+t*2);a(1,`<< /Type /Catalog /Pages 2 0 R >>`),a(2,`<< /Type /Pages /Kids [${l.map(e=>`${e} 0 R`).join(` `)}] /Count ${this.folhas.length} >>`);let u=[];s.forEach(([e,t],n)=>{let r=3+n*5,i=`KOBI${String.fromCharCode(65+Math.floor(n/26),65+n%26)}+${e.nome}`,s=1e3/e.unidadesPorEm,c=e.recortar(t.glifos),l=t.glifos.map(t=>e.largura(t)).join(` `);a(r,`<< /Type /Font /Subtype /Type0 /BaseFont /${i} /Encoding /Identity-H /DescendantFonts [${r+1} 0 R] /ToUnicode ${r+4} 0 R >>`),a(r+1,`<< /Type /Font /Subtype /CIDFontType2 /BaseFont /${i} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor ${r+2} 0 R /W [0 [${l}]] /CIDToGIDMap /Identity >>`),a(r+2,`<< /Type /FontDescriptor /FontName /${i} /Flags 4 /FontBBox [${e.caixa.map(e=>Math.round(e*s)).join(` `)}] /ItalicAngle ${Q(e.anguloItalico)} /Ascent ${Math.round(e.ascendente*s)} /Descent ${Math.round(e.descendente*s)} /CapHeight ${Math.round(e.alturaDaMaiuscula*s)} /StemV 80 /FontFile2 ${r+3} 0 R >>`),a(r+3,`<< /Length ${c.length} /Length1 ${c.length} >>`,c);let d=o(u8(t.textos));a(r+4,`<< /Length ${d.length} >>`,d),u.push(`/${t.recurso} ${r} 0 R`)});let d=c+this.folhas.length*2,f=this.imagens.length===0?``:` /XObject << ${this.imagens.map((e,t)=>`/${e.recurso} ${d+t} 0 R`).join(` `)} >>`;this.folhas.forEach((e,t)=>{let n=c+t*2,r=n+1,i=o(e.conteudo());a(n,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${Q(this.largura)} ${Q(this.altura)}] /Resources << /Font << ${u.join(` `)} >>${f} >> /Contents ${r} 0 R >>`),a(r,`<< /Length ${i.length} >>`,i)}),this.imagens.forEach((e,t)=>{let n=e.componentes===1?`/DeviceGray`:e.componentes===4?`/DeviceCMYK`:`/DeviceRGB`;a(d+t,`<< /Type /XObject /Subtype /Image /Width ${e.largura} /Height ${e.altura} /ColorSpace ${n} /BitsPerComponent 8 /Filter /DCTDecode /Length ${e.bytes.length} >>`,e.bytes)});let p=d+this.imagens.length,ee=t;r(`xref
0 ${p}
`),r(`0000000000 65535 f 
`);for(let e=1;e<p;e+=1)r(`${String(i.get(e)??0).padStart(10,`0`)} 00000 n 
`);r(`trailer
<< /Size ${p} /Root 1 0 R >>
startxref
${ee}
%%EOF
`);let te=new Uint8Array(t),ne=0;for(let t of e)te.set(t,ne),ne+=t.length;return te}};function u8(e){let t=e.map((e,t)=>({cid:t,texto:e})).filter(e=>e.cid>0&&e.texto!==``),n=[];for(let e=0;e<t.length;e+=100){let r=t.slice(e,e+100);n.push(`${r.length} beginbfchar
`+r.map(e=>`<${i8(e.cid)}> <${a8(e.texto)}>`).join(`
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
`}var d8=24,f8=595-d8;d8+18,842-d8-18,(f8-d8-16)/2;var $=42,p8=595-$,m8=772,h8=p8-250,g8=p8-110,_8=p8,v8=h8-$-44,y8=15;function b8(e,t,n){e.retangulo($,t,p8-$,18,[.95,.96,.97]);let r=t+12.5;return e.texto(n.descricao,$+6,r,{tamanho:8.5,fonte:`negrito`,cor:Qb}),e.texto(n.qtd,h8,r,{tamanho:8.5,fonte:`negrito`,cor:Qb,alinhamento:`fim`}),e.texto(n.preco,g8,r,{tamanho:8.5,fonte:`negrito`,cor:Qb,alinhamento:`fim`}),e.texto(n.subtotal,_8-6,r,{tamanho:8.5,fonte:`negrito`,cor:Qb,alinhamento:`fim`}),t+18+4}function x8(e,t){let n=t.emitente;e.texto(n.nome,$,$+14,{tamanho:16,fonte:`negrito`});let r=$+30,i=[ub(n.documento??``),n.telefone,n.email,n.endereco].map(e=>(e??``).trim()).filter(e=>e!==``);for(let t of i)e.texto(e.tipos.cortar(t,300,9),$,r,{tamanho:9,cor:Qb}),r+=12;e.texto(t.titulo,p8,$+12,{tamanho:15,fonte:`negrito`,alinhamento:`fim`});let a=typeof t.numero==`number`?String(t.numero).padStart(4,`0`):t.numero;e.texto(`N\xBA ${a}`,p8,$+28,{tamanho:11,cor:Qb,alinhamento:`fim`});let o=Math.max(r,$+44)+8;return e.linha($,o,p8,o,1),o+20}function S8(e,t,n){let r=$+(p8-$)/2,i=t;return n.forEach(([t,n],a)=>{let o=a%2==0?$:r;e.texto(t.toUpperCase(),o,i,{tamanho:7.5,cor:Qb}),e.texto(e.tipos.cortar(n,r-$-12,10.5),o,i+13,{tamanho:10.5}),a%2==1&&(i+=30)}),(n.length%2==1?i+30:i)+6}function C8(e,t,n){let r=t+14;for(let t of n.totais){let i=t.forte===!0,a=i?12:10;i&&e.linha(h8,r-12,p8,r-12,.5),e.texto(t.rotulo,g8,r,{tamanho:a,fonte:i?`negrito`:`normal`,cor:i?Zb:Qb,alinhamento:`fim`}),e.texto(n.reaisDeCentavos(t.valor),p8,r,{tamanho:a,fonte:i?`negrito`:`normal`,...t.cor===void 0?{}:{cor:t.cor},alinhamento:`fim`}),r+=i?20:16}return r}function w8(e,t,n,r){let i=842-$;e.linha($,i-16,p8,i-16,.5,t8),e.texto(e.tipos.cortar(t,p8-$-60,8),$,i,{tamanho:8,cor:Qb}),r>1&&e.texto(`${n+1}/${r}`,p8,i,{tamanho:8,cor:Qb,alinhamento:`fim`})}function T8(e,t){let n=new l8(t),r=n.novaPagina(),i=x8(r,e);i=S8(r,i,e.cabecalho);for(let t of e.corpo??[]){for(let e of n.tipos.quebrar(t,p8-$,10))i+13>m8&&(r=n.novaPagina(),i=$),r.texto(e,$,i+10,{tamanho:10}),i+=13;i+=7}let a=(e.corpo??[]).length>0;(e.itens.length>0||!a)&&(a&&(i+=8),i=E8(n,r,i,e),r=n.paginas.at(-1)??r);let o=(e.observacao??``).trim();if(o!==``){i+=12;for(let e of n.tipos.quebrar(o,p8-$,9))i>m8&&(r=n.novaPagina(),i=$),r.texto(e,$,i,{tamanho:9,cor:Qb}),i+=12}return n.paginas.forEach((t,r)=>{w8(t,e.rodape,r,n.paginas.length)}),n.bytes()}function E8(e,t,n,r){let i=t,a=n;a+60>m8&&(i=e.novaPagina(),a=$),a=b8(i,a,r.colunas);for(let t of r.itens){let n=e.tipos.quebrar(t.descricao,v8,9.5),o=Math.max(y8,n.length*12+4);a+o>m8&&(i=e.novaPagina(),a=b8(i,$,r.colunas));let s=a+10;n.forEach((e,t)=>{i.texto(e,$+6,s+t*12,{tamanho:9.5})}),i.texto(String(t.qtd),h8,s,{tamanho:9.5,alinhamento:`fim`}),i.texto(r.reaisDeCentavos(t.preco),g8,s,{tamanho:9.5,alinhamento:`fim`}),i.texto(r.reaisDeCentavos(Math.round(t.qtd*t.preco)),_8-6,s,{tamanho:9.5,alinhamento:`fim`}),a+=o,i.linha($,a,p8,a,.4)}let o=r.totais.length*18+40;return a+o>m8&&(i=e.novaPagina(),a=$),C8(i,a,r)}var D8=kb({enderecos:{latina:{normal:ab,negrito:ib}},idioma:Ca,direcaoDe:Or,aoFalhar:()=>Ns(C.erro.fonteDoPdf,`danger`)}),{aquecerFontesDoPdf:O8}=D8,k8=hb({fontes:D8,avisar:Ns});yt(`./ui`);var A8=document.querySelector(`#app`),j8=zt({telas:{mapa:async()=>(await ua(async()=>{let{telaMapa:e}=await import(`./tela-C6ulaPK4.js`);return{telaMapa:e}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url)).telaMapa,temporada:async()=>(await ua(async()=>{let{telaTemporada:e}=await import(`./tela-CWGZFuyB.js`);return{telaTemporada:e}},__vite__mapDeps([8,1,2,9,7,4,5,6,3]),import.meta.url)).telaTemporada,locacao:async()=>(await ua(async()=>{let{telaLocacao:e}=await import(`./tela-C38Eg8NX.js`);return{telaLocacao:e}},__vite__mapDeps([10,1,2,7,5,9,4,6]),import.meta.url)).telaLocacao,vendas:async()=>(await ua(async()=>{let{telaVendas:e}=await import(`./tela-JIx0ClE0.js`);return{telaVendas:e}},__vite__mapDeps([11,1,2,9,7,4,5,6]),import.meta.url)).telaVendas,financeiro:async()=>(await ua(async()=>{let{telaFinanceiro:e}=await import(`./tela-CvL6BhJ6.js`);return{telaFinanceiro:e}},__vite__mapDeps([12,1,2,4,5,9,7,6]),import.meta.url)).telaFinanceiro,imoveis:async()=>(await ua(async()=>{let{telaImoveis:e}=await import(`./tela-DrfR3e5O.js`);return{telaImoveis:e}},__vite__mapDeps([13,1,2,4,5,9,7,6]),import.meta.url)).telaImoveis,clientes:async()=>(await ua(async()=>{let{telaClientes:e}=await import(`./tela-BGhXjyQA.js`);return{telaClientes:e}},__vite__mapDeps([14,1,2,9,7,4,5,6,15]),import.meta.url)).telaClientes,visitas:async()=>(await ua(async()=>{let{telaVisitas:e}=await import(`./tela-CXt7-cT6.js`);return{telaVisitas:e}},__vite__mapDeps([16,1,2,7,9,4,5,6,15]),import.meta.url)).telaVisitas,painel:async()=>(await ua(async()=>{let{telaPainel:e}=await import(`./tela-CIKDnLZF.js`);return{telaPainel:e}},__vite__mapDeps([17,1,2]),import.meta.url)).telaPainel,pessoas:async()=>(await ua(async()=>{let{telaPessoas:e}=await import(`./tela-BBuNyUFv.js`);return{telaPessoas:e}},__vite__mapDeps([18,4,5,1,2]),import.meta.url)).telaPessoas,ajustes:async()=>(await ua(async()=>{let{telaAjustes:e}=await import(`./tela-DhuKyJHI.js`);return{telaAjustes:e}},__vite__mapDeps([19,1,2,5]),import.meta.url)).telaAjustes,tutorial:async()=>(await ua(async()=>{let{telaTutorial:e}=await import(`./tela-C4S_kMaf.js`);return{telaTutorial:e}},__vite__mapDeps([20,2]),import.meta.url)).telaTutorial,sobre:async()=>(await ua(async()=>{let{telaSobre:e}=await import(`./tela-CRTCepfc.js`);return{telaSobre:e}},__vite__mapDeps([21,22,2,9,7]),import.meta.url)).telaSobre},modulo:Oa,pronto:Aa});function M8(e){return e.modulo===`home`?{cabecalho:{titulo:C.home.saudacao},conteudo:vs()}:j8.doModulo(e)}var N8={modulo:`home`,args:[],query:new URLSearchParams};function P8(){if(A8===null)return;let e=N8,{cabecalho:n,conteudo:r}=M8(e);document.title=e.modulo===`home`?t.displayName:`${n.titulo} — ${t.displayName}`,document.documentElement.dataset.modulo=e.modulo,br(ls(n,r,P8),A8)}function F8(e){A8!==null&&br(pt(C,e,bs),A8)}var I8;async function L8(){if(wa(),A8===null)return;let e;try{let t=!await $a.temSenha();t&&ps(),e=t?await Ps(A8):await Fs(A8)}catch(e){F8(String(e));return}an(),br(Pt(),A8),At(P8);try{I8=await ko(e),await Qo(),I8.persistente||Ns(mt(C.armazenamento,I8.motivo),`warning`),ht()}catch(e){F8(String(e));return}A8?.removeAttribute(`aria-busy`),gt(`Kobi Corretor`,()=>Ns(C.app.acaoFalhou,`danger`)),Eo(()=>Ns(C.licenca.recusada,`warning`)),pn(P8),Bt(e=>{N8=e,P8()},e=>{e.modulo===`home`&&fs()}),Ba(),N8.modulo===`home`&&fs(),O8()}window.__corretor={estado:()=>I8,repositorio:jo,apagarDados:Po,navegacao:{MODULOS:Ta,HOME:Ea},backup:()=>ua(()=>import(`./backup-BxMWiBni.js`).then(e=>e.t),[],import.meta.url)},location.hash===``&&St(`home`),L8().catch(e=>{console.error(`Kobi Corretor: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)});export{Vr as $,Oa as A,ki as B,es as C,No as D,jo as E,Qi as F,Oi as G,wi as H,na as I,Lr as J,qr as K,Ti as L,ya as M,va as N,Mo as O,ua as P,zr as Q,Di as R,as as S,$o as T,ji as U,Ai as V,Si as W,Kr as X,Wr as Y,Br as Z,Os as _,h as _t,mb as a,dn as at,bs as b,zc as c,Zt as ct,zs as d,Lt as dt,Gr as et,Rs as f,Rt as ft,js as g,m as gt,Ns as h,St as ht,$b as i,un as it,C as j,ka as k,Rc as l,Xt as lt,Ls as m,Tt as mt,T8 as n,ir as nt,db as o,Qt as ot,Is as p,jt as pt,Xr as q,e8 as r,fn as rt,ky as s,$t as st,k8 as t,or as tt,Bs as u,It as ut,xs as v,ts as w,os as x,ks as y,Ei as z};