import{B as e,H as t,J as n,X as r,ht as i,i as a,j as o,mt as s,n as c,nt as l,t as u,tt as d,z as f}from"./index-DMS_dTZa.js";import{D as p,F as m,P as h,Q as g,Sn as _,_ as v,fn as y,k as b,r as x,w as S}from"./dados-r9WBATI0.js";import{t as C}from"./chunk.UPMWBJLC-CN-IzUJW.js";import{c as w,t as T}from"./cadastro-D-BDvkgp.js";import{a as E,t as D}from"./campos-j7V2WXhg.js";import{t as O}from"./dialogo-BQkhnses.js";import{t as k}from"./negocio-DTqYkRhx.js";function A(e){return e.nome.trim()!==``}function ee(e){return e.baixado_em!==``}function te(e,n,r){let i=e.sentido===`receber`,s=n?.documento.trim()??``,c=i?``:n?.pix.trim()??``;return{emitente:{nome:o.recibo.corretor(r.nome.trim(),r.creci.trim()),...r.telefone.trim()===``?{}:{telefone:r.telefone.trim()}},titulo:i?o.recibo.titulo:o.recibo.tituloPagamento,numero:e.id??0,cabecalho:[[i?o.recibo.recebiDe:o.recibo.pagoA,n?.nome??o.recibo.ninguem],...s===``?[]:[[o.recibo.documento,s]],[o.recibo.referente,e.descricao],[o.recibo.dataDaBaixa,f(e.baixado_em)],...c===``?[]:[[o.recibo.formaPix,c]]],itens:[{descricao:e.descricao,qtd:1,preco:e.valor}],totais:[{rotulo:o.recibo.total,valor:e.valor,forte:!0,cor:a}],rodape:o.recibo.rodape(r.nome.trim()),colunas:{descricao:o.recibo.descricao,qtd:o.recibo.qtd,preco:o.recibo.preco,subtotal:o.recibo.subtotal},reaisDeCentavos:t}}function ne(e){return JSON.stringify([e,e.reaisDeCentavos(0x75bcd15)])}var j=40,M=[],N=[],P=g;async function F(){let[e,t,n]=await Promise.all([p(),b(),h()]);M=e,N=t,P=n}var I=new C(`Financeiro`,F);s(`financeiro`,()=>{I.esquecer(),U.esquecer()});var L=e=>e===void 0?void 0:N.find(t=>t.id===e),R=k({nome:`Financeiro`,recarregar:F,falha:()=>o.financeiro.naoSalvo});async function z(e){let n=e.id;n!==void 0&&await O({titulo:o.financeiro.baixarTitulo,texto:o.financeiro.baixarTexto(e.descricao,t(e.valor)),rotuloConfirmar:e.sentido===`receber`?o.financeiro.baixarReceber:o.financeiro.baixarPagar})&&await R(()=>x(n),o.financeiro.baixada)}async function B(e){let t=e.id;t!==void 0&&await R(()=>m(t),o.financeiro.reaberta)}async function V(e){let t=e.id;t!==void 0&&await O({titulo:o.financeiro.excluirTitulo,texto:o.financeiro.excluirTexto,rotuloConfirmar:o.acoes.excluir,variante:`danger`})&&await R(()=>v(t),o.financeiro.excluido,{falha:()=>o.financeiro.naoExcluido})}async function H(e){if(!A(P)){await O({titulo:o.recibo.semNome,rotuloConfirmar:o.recibo.irAosAjustes})&&i(`ajustes`);return}let t=te(e,L(e.pessoa_id),P);await u({titulo:t.titulo,arquivo:o.recibo.arquivo(String(e.id??0)),texto:ne(t),gerar:e=>c(t,e),frases:{compartilhado:o.recibo.pronto,baixado:o.recibo.pronto,naoCompartilhado:o.recibo.falhou}})}var U=T(`Financeiro, o avulso`,F),{alterar:W,conferidos:G}=U;function K(e){U.abrir({sentido:e,pessoa_id:0,descricao:``,valor:``,vencimento:n()})}async function q(e){let t=_(e.valor);if(e.descricao.trim()===``||t<=0||e.vencimento===``)return U.recusar(o.financeiro.avulsoIncompleto);await U.gravar({operacao:()=>S({sentido:e.sentido,...e.pessoa_id===0?{}:{pessoa_id:e.pessoa_id},descricao:e.descricao,valor:t,vencimento:e.vencimento}),feito:o.financeiro.avulsoLancado,falha:o.financeiro.naoSalvo})}function J(t){return{classe:`avulso-form`,titulo:o.financeiro.avulsoTitulo,salvar:q,corpo:l`
      <kk-select
        name="sentido"
        label=${o.financeiro.sentido}
        .value=${t.sentido}
        @kk-change=${e=>W({sentido:w(e)===`pagar`?`pagar`:`receber`})}
      >
        <kk-option value="receber">${o.financeiro.sentidoReceber}</kk-option>
        <kk-option value="pagar">${o.financeiro.sentidoPagar}</kk-option>
      </kk-select>

      <kk-select
        name="pessoa_id"
        ?searchable=${E(N)}
        label=${o.financeiro.pessoa}
        .value=${String(t.pessoa_id)}
        @kk-change=${e=>W({pessoa_id:Number(w(e))||0})}
      >
        <kk-option value="0">${o.financeiro.semPessoa}</kk-option>
        ${N.map(e=>l`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
      </kk-select>

      ${D(`descricao`,{rotulo:o.financeiro.descricao,obrigatorio:!0,valor:t.descricao,conferidos:G,aoMudar:e=>W({descricao:e})})}

      <div class="formulario__par">
        ${D(`valor`,{rotulo:o.financeiro.valor,modo:`decimal`,obrigatorio:!0,valor:t.valor,conferidos:G,aoMudar:e=>W({valor:e})})}
        <kk-date-picker
          .valueFormatter=${e}
          name="vencimento"
          label=${o.financeiro.vencimento}
          required
          .value=${t.vencimento}
          @kk-change=${e=>W({vencimento:w(e)})}
        ></kk-date-picker>
      </div>
    `}}function Y(e){if(e.origem===`reserva`)return`#/temporada/${e.origem_id}`;if(e.origem===`locacao`)return`#/locacao/${e.origem_id}`;if(e.origem===`venda`)return`#/vendas/${e.origem_id}`}function X(e){let t=r(e.vencimento,n());return t>0?`${o.financeiro.vence(f(e.vencimento))} · ${o.financeiro.atrasado(t)}`:o.financeiro.vence(f(e.vencimento))}function Z(e){let i=y(e),a=L(e.pessoa_id),s=e.sentido===`receber`,c=Y(e),u=a===void 0?``:s?o.financeiro.deQuem(a.nome):o.financeiro.paraQuem(a.nome),p=i&&r(e.vencimento,n())>0;return l`
    <article
      class="lancamento"
      data-lancamento=${e.id??0}
      data-sentido=${e.sentido}
      data-situacao=${i?p?`atrasado`:`aberto`:`baixado`}
    >
      <div class="lancamento__texto">
        <span class="lancamento__descricao">${e.descricao}</span>
        <span class="lancamento__sub">
          ${o.financeiro.origem[e.origem]} · ${o.financeiro.oque[e.oque]}${u===``?``:` · ${u}`}
          · ${i?X(e):o.financeiro.baixadoEm(f(e.baixado_em))}
        </span>
      </div>
      <strong class="lancamento__valor">${t(e.valor)}</strong>
      <div class="lancamento__acoes">
        ${i?l`
              <kk-button size="small" variant="primary" @click=${()=>void z(e)}>
                <kk-icon slot="prefix" name="check"></kk-icon>${s?o.financeiro.baixarReceber:o.financeiro.baixarPagar}
              </kk-button>
            `:l`
              ${ee(e)?l`
                    <kk-button size="small" @click=${()=>void H(e)}>
                      <kk-icon slot="prefix" name="file-text"></kk-icon>${o.recibo.botao}
                    </kk-button>
                  `:d}
              <kk-button size="small" @click=${()=>void B(e)}>
                <kk-icon slot="prefix" name="arrow-back-up"></kk-icon>${o.financeiro.reabrir}
              </kk-button>
            `}
        ${c===void 0?d:l`<kk-button size="small" href=${c}>${o.financeiro.abrirNegocio}</kk-button>`}
        ${i?l`
              <kk-button size="small" variant="danger" outline @click=${()=>void V(e)}>
                <kk-icon slot="prefix" name="trash"></kk-icon>${o.acoes.excluir}
              </kk-button>
            `:d}
      </div>
    </article>
  `}function Q(e){return e.reduce((e,t)=>e+t.valor,0)}function $(e,t,n){return l`
    <h2 class="secao">${e}</h2>
    <p class="contagem" data-total>${t}</p>
    ${n.length===0?l`<p class="contagem">${o.financeiro.nada}</p>`:l`<div class="lista-de-lancamentos">${n.map(Z)}</div>`}
  `}function re(){if(M.length===0)return l`
      <kk-empty-state icon="cash" heading=${o.financeiro.vazio}>
        ${o.financeiro.vazioTexto}
        <kk-button slot="action" variant="primary" @click=${()=>K(`receber`)}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${o.financeiro.novo}
        </kk-button>
      </kk-empty-state>
    `;let e=M.filter(y),n=e.filter(e=>e.sentido===`receber`),r=e.filter(e=>e.sentido===`pagar`),i=M.filter(e=>!y(e)).sort((e,t)=>e.baixado_em<t.baixado_em?1:e.baixado_em>t.baixado_em?-1:(t.id??0)-(e.id??0)).slice(0,j);return l`
    ${$(o.financeiro.aReceber,o.financeiro.totalAReceber(t(Q(n))),n)}
    ${$(o.financeiro.aPagar,o.financeiro.totalAPagar(t(Q(r))),r)}
    ${i.length===0?d:l`
          <details class="financeiro__baixados">
            <summary class="secao">${o.financeiro.baixados} (${i.length})</summary>
            <div class="lista-de-lancamentos">${i.map(Z)}</div>
          </details>
        `}
  `}var ie={voltarPara(){return`home`},aoVoltar:()=>U.aoVoltar(),acoes(){if(I.terminou)return l`
      <kk-icon-button name="plus" label=${o.financeiro.novo} @click=${()=>K(`receber`)}></kk-icon-button>
    `},conteudo(){let e=I.espera();return e===null?l`${re()} ${U.desenhar(J)}`:e}};export{ie as telaFinanceiro};