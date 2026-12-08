import{A as e,N as t,O as n,ft as r,ht as i,k as a,o,pt as s}from"./index-BzhAS1Z3.js";import{t as c}from"./chunk.UPMWBJLC-D9ubzPg5.js";function l(e,t={}){return o(e===void 0?t:{"--kk-guia-cor":e,...t})}function u(e){let{progresso:t}=e,n=t===void 0||t.total===0?0:Math.min(t.lidos/t.total,1);return r`
    <header class="kk-guia-capa" style=${l(e.cor)}>
      <span class="kk-guia-capa__selo"><kk-icon name=${e.icone}></kk-icon></span>
      <div>
        <h2 class="kk-guia-capa__titulo">${e.titulo}</h2>
        <p class="kk-guia-capa__texto">${e.texto}</p>
      </div>
      ${t===void 0?s:r`
            <div class="kk-guia-capa__progresso">
              <span>${t.rotulo}</span>
              <span
                class="kk-guia-barra"
                role="progressbar"
                aria-label=${t.rotulo}
                aria-valuemin="0"
                aria-valuemax=${t.total}
                aria-valuenow=${t.lidos}
              >
                <span
                  class="kk-guia-barra__cheio"
                  style=${o({"--kk-guia-progresso":`${Math.round(n*100)}%`})}
                ></span>
              </span>
            </div>
          `}
    </header>
  `}function d(e){return r`<h2 class="kk-guia-secao">${e}</h2>`}function f(e){let t=e.lido!==void 0;return r`
    <button
      class="kk-guia-cartao"
      style=${l(e.cor)}
      data-topico=${e.id}
      ?data-lido=${t}
      @click=${()=>e.aoTocar()}
    >
      <span class="kk-guia-cartao__icone"><kk-icon name=${e.icone}></kk-icon></span>
      <span class="kk-guia-cartao__texto">
        ${e.sobre===void 0?s:r`<span class="kk-guia-cartao__sobre">${e.sobre}</span>`}
        <span class="kk-guia-cartao__titulo">${e.titulo}</span>
        ${e.resumo===void 0||e.resumo===``?s:r`<span class="kk-guia-cartao__resumo">${e.resumo}</span>`}
      </span>
      ${t?r`<kk-icon class="kk-guia-cartao__marca" name="circle-check" label=${e.lido??``}></kk-icon>`:r`<kk-icon class="kk-guia-cartao__marca" name="chevron-right"></kk-icon>`}
    </button>
  `}function p(e){return r`
    <header class="kk-guia-cabeca">
      <span class="kk-guia-cabeca__icone"><kk-icon name=${e.icone}></kk-icon></span>
      <div>
        <p class="kk-guia-cabeca__resumo">${e.resumo}</p>
        ${e.meta===void 0||e.meta.length===0?s:r`<div class="kk-guia-cabeca__meta">${e.meta.map(e=>r`<span>${e}</span>`)}</div>`}
      </div>
    </header>
  `}function m(e){return r`
    <aside class="kk-guia-dica">
      <kk-icon name="bulb"></kk-icon>
      <p>${e}</p>
    </aside>
  `}function h(e){return l(e)}function g(e){let t=e.trim();return t===``?1:Math.max(1,Math.ceil(t.split(/\s+/).length/200))}var _=class{constructor(e){this.chave=e}chave;ler(){try{let e=JSON.parse(localStorage.getItem(this.chave)??`[]`);return new Set(Array.isArray(e)?e.filter(e=>typeof e==`string`):[])}catch{return new Set}}tem(e){return this.ler().has(e)}quantos(e){let t=this.ler();return e.filter(e=>t.has(e)).length}marcar(e){let t=this.ler();if(t.has(e))return!1;t.add(e);try{localStorage.setItem(this.chave,JSON.stringify([...t]))}catch{}return!0}};function v(e){return e.split(`**`).map((e,t)=>t%2==1?r`<strong>${e}</strong>`:e)}function y(e){return typeof e==`string`?r`<p>${v(e)}</p>`:`titulo`in e?r`<h3>${e.titulo}</h3>`:`passos`in e?r`<ol>${e.passos.map(e=>r`<li>${v(e)}</li>`)}</ol>`:`lista`in e?r`<ul>${e.lista.map(e=>r`<li>${v(e)}</li>`)}</ul>`:m(v(e.dica))}function b(e){return e.map(e=>typeof e==`string`?e:`titulo`in e?e.titulo:`passos`in e?e.passos.join(` `):`lista`in e?e.lista.join(` `):e.dica).join(` `)}function x({chaveDosLidos:e,idioma:t=()=>``,carregar:n,modulo:a,ordemDaHome:o,frases:l}){let m={GERAIS:[],DOS_MODULOS:[]},v=``,x=new _(e),S=new c(`Tutorial`,async()=>{let e=t();m=await n(e),v=e});function C(){return S.terminou&&v!==t()&&S.esquecer(),S.espera()}let w=()=>a(`tutorial`);function T(){let e=o(),t=t=>{let n=e.indexOf(t.modulo??``);return n===-1?e.length:n};return[...m.DOS_MODULOS].sort((e,n)=>t(e)-t(n))}function E(){return[...m.GERAIS,...T()]}function D(e){return E().find(t=>t.id===e)}function O(e){return e.modulo===void 0?void 0:a(e.modulo)}function k(e){return O(e)?.icone??e.icone??`help-circle`}function A(e,t){let n=O(e);return f({id:e.id,icone:k(e),titulo:e.titulo,resumo:e.resumo,...n===void 0?{}:{cor:n.cor},...t===void 0?{}:{sobre:t},...x.tem(e.id)?{lido:l().lido}:{},aoTocar:()=>i(`tutorial/${e.id}`)})}function j(){let e=l(),t=w(),n=E(),i=x.quantos(n.map(e=>e.id));return r`
      ${u({titulo:e.titulo,texto:e.intro,icone:t?.icone??`school`,...t===void 0?{}:{cor:t.cor},progresso:{lidos:i,total:n.length,rotulo:i===n.length?e.tudoLido:e.lidos(i,n.length)}})}

      ${d(e.paraComecar)}
      <div class="kk-guia-grade">${m.GERAIS.map(e=>A(e))}</div>

      ${d(e.modulos)}
      <div class="kk-guia-grade">${T().map(e=>A(e))}</div>
    `}function M(e){let t=l(),n=E(),a=n[n.indexOf(e)+1],o=O(e);return x.marcar(e.id),r`
      <article class="kk-guia-topico" style=${h(o?.cor??w()?.cor)}>
        ${p({icone:k(e),resumo:e.resumo,meta:[t.leitura(g(b(e.blocos)))]})}
        <div class="kk-guia-corpo">${e.blocos.map(y)}</div>

        <div class="kk-guia-acoes">
          ${o===void 0?s:r`
                <kk-button variant="primary" name="abrir" @click=${()=>i(o.id)}>
                  <kk-icon slot="prefix" name=${o.icone}></kk-icon>${t.abrir(o.rotulo)}
                </kk-button>
              `}
          <kk-button name="indice" @click=${()=>i(`tutorial`)}>
            <kk-icon slot="prefix" name="list"></kk-icon>${t.todos}
          </kk-button>
        </div>

        ${a===void 0?x.quantos(n.map(e=>e.id))===n.length?r`<p class="kk-guia-fim">${t.tudoLido}</p>`:s:r`<div class="kk-guia-proximo">${A(a,t.proximo)}</div>`}
      </article>
    `}return{voltarPara(e){return e.args.length===0?`home`:`tutorial`},titulo(e){let[t]=e.args;return t===void 0?void 0:D(t)?.titulo},conteudo(e){let t=C();if(t!==null)return t;let[n]=e.args;if(n===void 0)return j();let r=D(n);return r===void 0?j():M(r)}}}function S(){return t(()=>import(`./pt-BR-CUCMtO2n.js`),[],import.meta.url)}var C=x({chaveDosLidos:`corretor_tutorial_lidos`,carregar:()=>S(),modulo:a,ordemDaHome:()=>n().map(e=>e.id),frases:()=>({titulo:e.modulos.tutorial,intro:e.tutorial.intro,paraComecar:e.tutorial.paraComecar,modulos:e.tutorial.modulos,...e.guia})});export{C as telaTutorial};