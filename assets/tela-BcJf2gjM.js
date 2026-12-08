import{A as e,R as t,V as n,Y as r,a as i,dt as a,et as o,ht as s,m as c,mt as l,n as u,q as d,r as f,t as p,tt as m,z as h}from"./index-BzhAS1Z3.js";import{t as g}from"./dinheiro-Dqsv8I51.js";import{t as _}from"./chunk.UPMWBJLC-D9ubzPg5.js";import{D as v,F as y,P as b,Q as x,_ as S,fn as C,k as w,r as T,w as E}from"./dados-D4uE4RIf.js";import{t as D}from"./compartilhar-C8L0mJx3.js";import{t as O}from"./campos-Ja55mrpf.js";import{t as k}from"./dialogo-dvkNtwiS.js";import{i as A}from"./ficha-h4iwbQjg.js";function j(e){return e.nome.trim()!==``}function M(e){return e.baixado_em!==``}function ee(r,a,o){let s=r.sentido===`receber`,c=a?.documento.trim()??``,l=s?``:a?.pix.trim()??``;return{emitente:{nome:e.recibo.corretor(o.nome.trim(),o.creci.trim()),...o.telefone.trim()===``?{}:{telefone:o.telefone.trim()}},titulo:s?e.recibo.titulo:e.recibo.tituloPagamento,numero:r.id??0,cabecalho:[[s?e.recibo.recebiDe:e.recibo.pagoA,a?.nome??e.recibo.ninguem],...c===``?[]:[[e.recibo.documento,c]],[e.recibo.referente,r.descricao],[e.recibo.dataDaBaixa,t(r.baixado_em)],...l===``?[]:[[e.recibo.formaPix,l]]],itens:[{descricao:r.descricao,qtd:1,preco:r.valor}],totais:[{rotulo:e.recibo.total,valor:r.valor,forte:!0,cor:i}],rodape:e.recibo.rodape(o.nome.trim()),colunas:{descricao:e.recibo.descricao,qtd:e.recibo.qtd,preco:e.recibo.preco,subtotal:e.recibo.subtotal},reaisDeCentavos:n}}function te(e){return JSON.stringify([e,e.reaisDeCentavos(0x75bcd15)])}var ne=40,N=[],P=[],F=x;async function I(){let[e,t,n]=await Promise.all([v(),w(),b()]);N=e,P=t,F=n}var L=new _(`Financeiro`,I);l(`financeiro`,()=>{L.esquecer(),J()});var R=e=>e===void 0?void 0:P.find(t=>t.id===e);async function z(t,n,r=e.financeiro.naoSalvo){try{await t()}catch(e){console.error(`Financeiro: a operação falhou.`,e),c(r,`danger`),await I(),a();return}c(n),await I(),a()}async function B(t){let r=t.id;r!==void 0&&await k({titulo:e.financeiro.baixarTitulo,texto:e.financeiro.baixarTexto(t.descricao,n(t.valor)),rotuloConfirmar:t.sentido===`receber`?e.financeiro.baixarReceber:e.financeiro.baixarPagar})&&await z(()=>T(r),e.financeiro.baixada)}async function V(t){let n=t.id;n!==void 0&&await z(()=>y(n),e.financeiro.reaberta)}async function H(t){let n=t.id;n!==void 0&&await k({titulo:e.financeiro.excluirTitulo,texto:e.financeiro.excluirTexto,rotuloConfirmar:e.acoes.excluir,variante:`danger`})&&await z(()=>S(n),e.financeiro.excluido,e.financeiro.naoExcluido)}async function U(t){if(!j(F)){await k({titulo:e.recibo.semNome,rotuloConfirmar:e.recibo.irAosAjustes})&&s(`ajustes`);return}let n=ee(t,R(t.pessoa_id),F),r=te(n),i=u(r)??await p(r);if(i!==void 0)try{await D(f(n,i),e.recibo.arquivo(String(t.id??0)),`application/pdf`,n.titulo)!==`cancelado`&&c(e.recibo.pronto)}catch(t){console.error(`Financeiro: o recibo não foi gerado.`,t),c(e.recibo.falhou,`danger`)}}var W=null,G=``,K=new Set;function q(e){W={sentido:e,pessoa_id:0,descricao:``,valor:``,vencimento:d()},G=``,K.clear(),a()}function J(){W=null,G=``,a()}function Y(e){W!==null&&(W={...W,...e})}async function X(){let t=W;if(t===null)return;let n=g(t.valor);if(t.descricao.trim()===``||n<=0||t.vencimento===``)G=e.financeiro.avulsoIncompleto,a();else{try{await E({sentido:t.sentido,...t.pessoa_id===0?{}:{pessoa_id:t.pessoa_id},descricao:t.descricao,valor:n,vencimento:t.vencimento})}catch(t){console.error(`Financeiro: o lançamento avulso não foi gravado.`,t),G=e.financeiro.naoSalvo,a();return}W=null,c(e.financeiro.avulsoLancado),await I(),a()}}function re(){let t=W;return t===null?m``:m`
    <kk-dialog
      open
      class="avulso-form"
      label=${e.financeiro.avulsoTitulo}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&J()}}
    >
      <div class="formulario">
        <kk-select
          name="sentido"
          label=${e.financeiro.sentido}
          .value=${t.sentido}
          @kk-change=${e=>Y({sentido:A(e)===`pagar`?`pagar`:`receber`})}
        >
          <kk-option value="receber">${e.financeiro.sentidoReceber}</kk-option>
          <kk-option value="pagar">${e.financeiro.sentidoPagar}</kk-option>
        </kk-select>

        <kk-select
          name="pessoa_id"
          label=${e.financeiro.pessoa}
          .value=${String(t.pessoa_id)}
          @kk-change=${e=>Y({pessoa_id:Number(A(e))||0})}
        >
          <kk-option value="0">${e.financeiro.semPessoa}</kk-option>
          ${P.map(e=>m`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
        </kk-select>

        ${O(`descricao`,{rotulo:e.financeiro.descricao,obrigatorio:!0,valor:t.descricao,conferidos:K,aoMudar:e=>Y({descricao:e})})}

        <div class="formulario__par">
          ${O(`valor`,{rotulo:e.financeiro.valor,modo:`decimal`,obrigatorio:!0,valor:t.valor,conferidos:K,aoMudar:e=>Y({valor:e})})}
          <kk-date-picker
            .valueFormatter=${h}
            name="vencimento"
            label=${e.financeiro.vencimento}
            required
            .value=${t.vencimento}
            @kk-change=${e=>Y({vencimento:A(e)})}
          ></kk-date-picker>
        </div>

        ${G===``?o:m`<p class="erro" role="alert">${G}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        <kk-button @click=${J}>${e.acoes.cancelar}</kk-button>
        <kk-button variant="primary" @click=${()=>void X()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${e.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function ie(e){if(e.origem===`reserva`)return`#/temporada/${e.origem_id}`;if(e.origem===`locacao`)return`#/locacao/${e.origem_id}`;if(e.origem===`venda`)return`#/vendas/${e.origem_id}`}function ae(n){let i=r(n.vencimento,d());return i>0?`${e.financeiro.vence(t(n.vencimento))} · ${e.financeiro.atrasado(i)}`:e.financeiro.vence(t(n.vencimento))}function Z(i){let a=C(i),s=R(i.pessoa_id),c=i.sentido===`receber`,l=ie(i),u=s===void 0?``:c?e.financeiro.deQuem(s.nome):e.financeiro.paraQuem(s.nome),f=a&&r(i.vencimento,d())>0;return m`
    <article
      class="lancamento"
      data-lancamento=${i.id??0}
      data-sentido=${i.sentido}
      data-situacao=${a?f?`atrasado`:`aberto`:`baixado`}
    >
      <div class="lancamento__texto">
        <span class="lancamento__descricao">${i.descricao}</span>
        <span class="lancamento__sub">
          ${e.financeiro.origem[i.origem]} · ${e.financeiro.oque[i.oque]}${u===``?``:` · ${u}`}
          · ${a?ae(i):e.financeiro.baixadoEm(t(i.baixado_em))}
        </span>
      </div>
      <strong class="lancamento__valor">${n(i.valor)}</strong>
      <div class="lancamento__acoes">
        ${a?m`
              <kk-button size="small" variant="primary" @click=${()=>void B(i)}>
                <kk-icon slot="prefix" name="check"></kk-icon>${c?e.financeiro.baixarReceber:e.financeiro.baixarPagar}
              </kk-button>
            `:m`
              ${M(i)?m`
                    <kk-button size="small" @click=${()=>void U(i)}>
                      <kk-icon slot="prefix" name="file-text"></kk-icon>${e.recibo.botao}
                    </kk-button>
                  `:o}
              <kk-button size="small" @click=${()=>void V(i)}>
                <kk-icon slot="prefix" name="arrow-back-up"></kk-icon>${e.financeiro.reabrir}
              </kk-button>
            `}
        ${l===void 0?o:m`<kk-button size="small" href=${l}>${e.financeiro.abrirNegocio}</kk-button>`}
        ${a?m`
              <kk-button size="small" variant="danger" outline @click=${()=>void H(i)}>
                <kk-icon slot="prefix" name="trash"></kk-icon>${e.acoes.excluir}
              </kk-button>
            `:o}
      </div>
    </article>
  `}function Q(e){return e.reduce((e,t)=>e+t.valor,0)}function $(t,n,r){return m`
    <h2 class="secao">${t}</h2>
    <p class="contagem" data-total>${n}</p>
    ${r.length===0?m`<p class="contagem">${e.financeiro.nada}</p>`:m`<div class="lista-de-lancamentos">${r.map(Z)}</div>`}
  `}function oe(){if(N.length===0)return m`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="cash"></kk-icon>
        <strong>${e.financeiro.vazio}</strong>
        <p>${e.financeiro.vazioTexto}</p>
        <kk-button variant="primary" @click=${()=>q(`receber`)}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${e.financeiro.novo}
        </kk-button>
      </div>
    `;let t=N.filter(C),r=t.filter(e=>e.sentido===`receber`),i=t.filter(e=>e.sentido===`pagar`),a=N.filter(e=>!C(e)).sort((e,t)=>e.baixado_em<t.baixado_em?1:e.baixado_em>t.baixado_em?-1:(t.id??0)-(e.id??0)).slice(0,ne);return m`
    ${$(e.financeiro.aReceber,e.financeiro.totalAReceber(n(Q(r))),r)}
    ${$(e.financeiro.aPagar,e.financeiro.totalAPagar(n(Q(i))),i)}
    ${a.length===0?o:m`
          <details class="financeiro__baixados">
            <summary class="secao">${e.financeiro.baixados} (${a.length})</summary>
            <div class="lista-de-lancamentos">${a.map(Z)}</div>
          </details>
        `}
  `}var se={voltarPara(){return`home`},aoVoltar(){return W!==null&&(J(),!0)},acoes(){if(L.terminou)return m`
      <kk-icon-button name="plus" label=${e.financeiro.novo} @click=${()=>q(`receber`)}></kk-icon-button>
    `},conteudo(){let e=L.espera();return e===null?m`${oe()} ${W===null?o:re()}`:e}};export{se as telaFinanceiro};