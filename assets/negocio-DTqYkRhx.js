import{H as e,h as t,ht as n,j as r,lt as i,nt as a,pt as o,tt as s,z as c}from"./index-DMS_dTZa.js";import"./dialogo-QygtR8ZD.js";import{K as l,an as u,fn as d,ht as f}from"./dados-r9WBATI0.js";import{a as p,t as m}from"./campos-j7V2WXhg.js";import{c as h}from"./cadastro-D-BDvkgp.js";function g(e){let{imoveis:t,prefixo:n,atual:r,rotulo:i,semImoveis:o,aoEscolher:s}=e;return a`
    <kk-select
      name="imovel_id"
      ?searchable=${p(t)}
      label=${i}
      required
      help-text=${t.length===0?o:``}
      .value=${r===0?``:String(r)}
      @kk-change=${e=>s(Number(h(e))||0)}
    >
      ${t.map(e=>a`
          <kk-option value=${String(e.id)}>${f(e,n)} · ${e.titulo}</kk-option>
        `)}
    </kk-select>
  `}function _(e){let{pessoas:t,atual:n,frases:r,conferidos:i,alterar:c}=e;return a`
    <kk-select
      name="cliente_id"
      ?searchable=${p(t)}
      label=${r.pessoa}
      .value=${String(n.cliente_id)}
      @kk-change=${e=>{c({cliente_id:Number(h(e))||0}),o()}}
    >
      <kk-option value="0">${r.nova}</kk-option>
      ${t.map(e=>a`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
    </kk-select>

    ${n.cliente_id===0?a`
          <div class="formulario__par">
            ${m(`nome`,{rotulo:r.nome,obrigatorio:!0,palavras:!0,valor:n.cliente_nome,conferidos:i,aoMudar:e=>c({cliente_nome:e})})}
            ${m(`telefone`,{rotulo:r.telefone,tipo:`tel`,modo:`tel`,valor:n.cliente_telefone,conferidos:i,aoMudar:e=>c({cliente_telefone:e})})}
          </div>
        `:s}
  `}async function v(e,t,n){if(e.cliente_id!==0){let r=t.find(t=>t.id===e.cliente_id);return r!==void 0&&!r.papeis.includes(n)&&await l({id:e.cliente_id,papeis:u(r,n)}),e.cliente_id}return(await l({nome:e.cliente_nome,telefone:e.cliente_telefone,papeis:[n]})).id??0}function y(e,t,n=!1){return a`
    <dt>${e}</dt>
    <dd>${n?a`<strong>${t}</strong>`:t}</dd>
  `}function b(e){return async(n,r,{recusa:i=()=>``,falha:a=e.falha}={})=>{try{await n(),t(r)}catch(n){let r=i(n);r===``&&console.error(`${e.nome}: a operação falhou.`,n),t(r===``?a():r,`danger`)}await e.recarregar(),o()}}function x(e){return i(e.titulo,null,(t,n)=>a`
      <p class="dialogo__texto">${e.texto}</p>
      <kk-input name="motivo" label=${e.motivo}></kk-input>
      <kk-button slot="footer" @click=${()=>t(null)}>${r.acoes.voltar}</kk-button>
      <kk-button
        slot="footer"
        variant="danger"
        @click=${()=>t(n.querySelector(`kk-input`)?.value??``)}
      >
        ${e.titulo}
      </kk-button>
    `,{formulario:!0})}function S(e,t,r){return a`
    <kk-empty-state icon="alert-triangle" heading=${e}>
      <kk-button slot="action" @click=${()=>n(r)}>${t}</kk-button>
    </kk-empty-state>
  `}function C(t){let{rotulo:n,valor:r,lancado:i,pagar:o,oque:l,classe:u,frases:f,aoBaixar:p}=t,m=f.naoLancado;if(i!==void 0&&d(i)){let e=c(i.vencimento);m=a`
      ${o?f.aPagar(e):f.lancado(e)}
      ${o?s:a`
            <kk-button size="small" @click=${()=>p(i)}>
              <kk-icon slot="prefix" name="check"></kk-icon>${f.receber}
            </kk-button>
          `}
    `}else if(i!==void 0){let e=c(i.baixado_em);m=o?f.pagoAo(e):f.pago(e)}return a`
    <dt>${n}</dt>
    <dd>
      <strong>${e(i?.valor??r)}</strong>
      <span class=${u} data-parte=${l}>${m}</span>
    </dd>
  `}export{y as a,v as c,S as i,_ as n,C as o,g as r,x as s,b as t};