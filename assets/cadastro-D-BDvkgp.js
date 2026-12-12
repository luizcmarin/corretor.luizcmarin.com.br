import{_t as e,gt as t,h as n,j as r,nt as i,ot as a,pt as o,st as s,tt as c}from"./index-DMS_dTZa.js";import{i as l,s as u}from"./campos-j7V2WXhg.js";function d(e,t){return t===``?c:i`<dt>${e}</dt><dd>${t}</dd>`}function f(e){return e===void 0||e.telefone===``?``:i`
    <a href=${`tel:${e.telefone.replace(/[^\d+]/g,``)}`}>${e.telefone}</a> ·
    <a href=${`https://wa.me/${u(e.telefone)}`} target="_blank" rel="noopener noreferrer">
      ${r.reservas.whatsapp}
    </a>
  `}function p(e){return e.target.checked}function m(e){return e.target.value}var h=class{constructor(e,t,n=()=>{}){this.casa=e,this.nome=t,this.depois=n}casa;nome;depois;conferidos=new Set;valor=null;motivo=``;gravando=!1;depoisDesta;get atual(){return this.valor}get aberta(){return this.valor!==null}get recusa(){return this.motivo}abrir=(e,t)=>{this.valor={...e},this.motivo=``,this.depoisDesta=t,this.conferidos.clear(),o()};fechar=()=>{this.esquecer(),o()};esquecer=()=>{this.valor=null,this.motivo=``};alterar=e=>{this.valor!==null&&(this.valor={...this.valor,...e})};recusar=e=>{this.motivo=e,o()};aoVoltar=()=>this.valor!==null&&(this.fechar(),!0);async gravar(e){if(this.gravando)return!1;this.gravando=!0;let t;try{t=await e.operacao()}catch(t){let n=e.recusa?.(t)??``;return n===``?(console.error(`${this.nome}: a grava\xE7\xE3o falhou.`,t),this.casa.avisar(e.falha,`danger`),o(),!1):(this.recusar(n),!1)}finally{this.gravando=!1}if(t===!1)return!1;let{depois:n}=e,r=t;return this.esquecer(),this.casa.avisar(e.feito,e.variante??`success`),await this.terminar(n===void 0?void 0:()=>n(r)),!0}async excluir(e){let{depois:t,...n}=e,r=this.casa.frases();return await a(r,{rotuloConfirmar:r.excluir,variante:`danger`,...n,avisar:this.casa.avisar})?(this.esquecer(),await this.terminar(t),!0):!1}desenhar(t){if(this.valor===null)return e;let{salvar:n,excluir:r,...i}=t(this.valor),a=e=>()=>{this.valor!==null&&(this.motivo=``,e(this.valor))};return s(this.casa.frases(),{...i,recusa:this.motivo,fechar:this.fechar,salvar:a(n),excluir:r===void 0?void 0:a(r)})}async terminar(e){await(e??this.depoisDesta??this.depois)(),o()}};function g(e){return(t,n)=>new h(e,t,n)}function _(e){let{carga:n,ficha:r,novo:i}=e,a=()=>{let n=e.frases();return t`
      <kk-empty-state icon=${e.icone} heading=${n.vazio}>
        ${n.vazioTexto}
        <kk-button slot="action" name="novo" variant="primary" @click=${i}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${n.novo}
        </kk-button>
      </kk-empty-state>
    `};return{aoVoltar:()=>r.aoVoltar(),acoes(){if(n.terminou)return t`
        <kk-icon-button name="plus" label=${e.frases().novo} @click=${i}></kk-icon-button>
      `},conteudo(){let r=n.espera();return r===null?t`${e.vazio()?a():e.lista()} ${e.dialogo()}`:r}}}function v(e){return t`
    <kk-input
      class="filtros__busca"
      type="search"
      label=${e.rotulo}
      clearable
      .value=${e.valor}
      @kk-input=${t=>{e.aoMudar(l(t)),o()}}
    >
      <kk-icon slot="prefix" name="search"></kk-icon>
    </kk-input>
  `}function y(n){let{linhas:r,nenhum:i,contagem:a}=n;return t`
    ${a===void 0?e:t`<p class="contagem" aria-live="polite">${a}</p>`}
    ${r.length===0?t`<kk-empty-state>${i}</kk-empty-state>`:t`<div class="lista">${r}</div>`}
  `}var b=g({frases:()=>r.acoes,avisar:n});export{f as a,m as c,y as i,v as n,d as o,_ as r,p as s,b as t};