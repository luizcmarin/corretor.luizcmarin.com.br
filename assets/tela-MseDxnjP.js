import{A as e,R as t,V as n,a as r,dt as i,et as a,ht as o,i as s,m as c,mt as l,n as u,r as d,st as f,t as ee,tt as p}from"./index-BzhAS1Z3.js";import{t as te}from"./chunk.UPMWBJLC-D9ubzPg5.js";import{$t as m,A as ne,D as re,Dt as ie,E as ae,Et as oe,I as h,Jt as g,Kt as _,L as se,Nt as v,P as ce,Q as le,Xt as y,Yt as b,_t as ue,a as de,fn as fe,ht as pe,i as x,k as me,o as he,pn as S,r as C,s as w,ut as ge,xt as _e,y as ve}from"./dados-D4uE4RIf.js";import{t as ye}from"./compartilhar-C8L0mJx3.js";import{n as be,t as T}from"./dialogo-dvkNtwiS.js";import{n as E,t as xe}from"./ficha-h4iwbQjg.js";import{a as D,i as O,n as k,r as A,t as j}from"./formulario-9KNDdmxI.js";function M(e){return e.nome.trim()!==``}function Se(i,a,o,c,l){let u=[{rotulo:e.reservas.hospedagem,valor:ie(i)}];i.taxa_limpeza>0&&u.push({rotulo:e.reservas.taxaLimpeza,valor:i.taxa_limpeza}),i.desconto>0&&u.push({rotulo:e.reservas.desconto,valor:-i.desconto,cor:s}),u.push({rotulo:e.reservas.total,valor:m(i),forte:!0},{rotulo:e.reservas.sinal,valor:y(i),cor:r},{rotulo:e.reservas.saldo,valor:g(i)});let d=a===void 0?``:oe(a),f=[i.observacoes,i.caucao>0?e.voucher.caucao(n(i.caucao)):``].filter(e=>e!==``);return{emitente:{nome:e.voucher.corretor(o.nome.trim(),o.creci.trim()),...o.telefone.trim()===``?{}:{telefone:o.telefone.trim()}},titulo:e.voucher.titulo,numero:`${l}-${i.id??0}`,cabecalho:[[e.reservas.hospede,c===``?`—`:c],[e.voucher.imovel,a===void 0?l:`${l} · ${a.titulo}`],...d===``?[]:[[e.voucher.endereco,d]],[e.reservas.checkin,`${t(i.checkin)} · ${o.checkinHora}`],[e.reservas.checkout,`${t(i.checkout)} · ${o.checkoutHora}`],[e.reservas.hospedes,String(i.hospedes)],[e.voucher.situacao,e.statusReserva[i.status]]],itens:i.diarias.map(n=>({descricao:e.reservas.noitePor(t(n.data),n.temporada),qtd:1,preco:n.valor})),totais:u,...f.length===0?{}:{observacao:f.join(` `)},rodape:e.voucher.rodape(o.nome.trim()),colunas:{descricao:e.voucher.noite,qtd:e.voucher.qtd,preco:e.voucher.preco,subtotal:e.voucher.subtotal},reaisDeCentavos:n}}function Ce(e){return JSON.stringify([e,e.reaisDeCentavos(0x75bcd15)])}var N=[],P=[],F=[],I=[],L=le;async function R(){let[e,t,n,r,i]=await Promise.all([ne(),ae(),me(),re(),ce()]);N=e,P=t,F=n,I=r.filter(e=>e.origem===`reserva`),L=i}var z=new te(`Temporada`,R);l(`temporada`,()=>{z.esquecer(),O()});var B=e=>pe({id:e},L.prefixo);function V(e){return P.find(t=>t.id===e)}function H(e){return F.find(t=>t.id===e)}function U(e){return H(e)?.nome??``}function W(e){let t=Number(e.args[0]);return Number.isInteger(t)&&t>0?N.find(e=>e.id===t):void 0}function G(){return{imoveis:_e(P).filter(e=>!e.inativo),pessoas:F,ajustes:L}}async function we(e){await R(),e.id!==void 0&&o(`temporada/${e.id}`),i()}async function K(e,t,n){try{await e()}catch(e){console.error(`Temporada: a operação falhou.`,e),c(n(e),`danger`),await R(),i();return}c(t),await R(),i()}var q=()=>e.reservas.naoSalva;async function Te(t){let r=t.id;if(r===void 0)return;let i=U(t.cliente_id);if(t.status===`pre`)await T({titulo:e.reservas.confirmar,texto:e.reservas.confirmarTexto,rotuloConfirmar:e.reservas.confirmar})&&await K(()=>w(r),e.reservas.confirmada,q);else if(t.status===`confirmada`)await T({titulo:e.reservas.checkinTitulo,texto:e.reservas.checkinTexto(i),rotuloConfirmar:e.reservas.checkinBotao})&&await K(()=>h(r),e.reservas.checkinFeito,q);else if(t.status===`hospedada`){let a=V(t.imovel_id)?.proprietario_id!==void 0,o=_(t);await T({titulo:e.reservas.checkoutTitulo,texto:e.reservas.checkoutTexto(i,a&&o>0?n(o):``),rotuloConfirmar:e.reservas.checkoutBotao})&&await K(()=>se(r),e.reservas.checkoutFeito,q)}}function Ee(t){return t.status===`pre`?e.reservas.confirmar:t.status===`confirmada`?e.reservas.checkinBotao:e.reservas.checkoutBotao}async function De(t,r){let i=t.id;if(i===void 0)return;let a=r===`sinal`?e.reservas.sinal:e.reservas.saldo,o=r===`sinal`?y(t):g(t);await T({titulo:r===`sinal`?e.reservas.cobrarSinal:e.reservas.cobrarSaldo,texto:e.reservas.cobrarTexto(a.toLowerCase(),n(o))})&&await K(()=>r===`sinal`?he(i):de(i),e.reservas.lancamentoFeito(a),t=>{let n=t instanceof Error?t.message:``;return n.includes(`lança`)?e.reservas.jaLancado:n.includes(`nada a cobrar`)?e.reservas.nadaACobrar:q()})}async function Oe(t){let n=t.id;n!==void 0&&await T({titulo:e.reservas.receber,texto:e.reservas.receberTexto(t.descricao)})&&await K(()=>C(n),e.reservas.recebido,q)}async function ke(t){let n=t.id;if(n===void 0)return;let r=await f(e.reservas.cancelar,null,(t,n)=>p`
      <p class="dialogo__texto">${e.reservas.cancelarTexto}</p>
      <kk-input name="motivo" label=${e.reservas.cancelarMotivo}></kk-input>
      <kk-button slot="footer" @click=${()=>t(null)}>${e.acoes.voltar}</kk-button>
      <kk-button
        slot="footer"
        variant="danger"
        @click=${()=>t(n.querySelector(`kk-input`)?.value??``)}
      >
        ${e.reservas.cancelar}
      </kk-button>
    `,{formulario:!0});r!==null&&await K(()=>x(n,r),e.reservas.cancelada,q)}async function Ae(t){let n=t.id;n!==void 0&&await be({titulo:e.reservas.excluirTitulo,texto:e.reservas.excluirTexto,rotuloConfirmar:e.acoes.excluir,variante:`danger`,operacao:()=>ve(n),feito:e.reservas.excluida,falha:e.reservas.comBaixa})&&(await R(),o(`temporada`))}async function je(t){if(!M(L)){await T({titulo:e.voucher.semNome,rotuloConfirmar:e.voucher.irAosAjustes})&&o(`ajustes`);return}let n=Se(t,V(t.imovel_id),L,U(t.cliente_id),B(t.imovel_id)),r=Ce(n),i=u(r)??await ee(r);if(i!==void 0)try{await ye(d(n,i),e.voucher.arquivo(String(n.numero)),`application/pdf`,e.voucher.titulo)!==`cancelado`&&c(e.voucher.pronto)}catch(t){console.error(`Temporada: o voucher não foi gerado.`,t),c(e.voucher.falhou,`danger`)}}function J(n){return e.reservas.estadiaDe(t(n.checkin),t(n.checkout),v(n))}function Y(t){return p`
    <span class="linha__selo temporada__selo" data-status=${t.status}>
      ${e.statusReserva[t.status]}
    </span>
  `}function X(e){let t=V(e.imovel_id);return p`
    <button class="linha" data-reserva=${e.id??0} @click=${()=>o(`temporada/${e.id??0}`)}>
      <kk-icon class="linha__icone" name="beach"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${U(e.cliente_id)} · ${B(e.imovel_id)}</span>
        <span class="linha__sub">${J(e)}${t===void 0?``:` · ${t.titulo}`}</span>
      </span>
      ${Y(e)}
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function Me(n){let{reserva:r}=n,i=U(r.cliente_id);return p`
    <button
      class="linha temporada__movimento"
      data-tipo=${n.tipo}
      @click=${()=>o(`temporada/${r.id??0}`)}
    >
      <kk-icon class="linha__icone" name=${n.tipo===`checkin`?`door-enter`:`door-exit`}></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">
          ${n.tipo===`checkin`?e.reservas.entra(i,B(r.imovel_id)):e.reservas.sai(i,B(r.imovel_id))}
        </span>
        <span class="linha__sub">${t(n.data)}</span>
      </span>
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function Z(e,t){return t.length===0?a:p`
    <h2 class="secao">${e}</h2>
    <div class="lista">${t.map(X)}</div>
  `}function Ne(){if(N.length===0)return p`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="beach"></kk-icon>
        <strong>${e.reservas.vazio}</strong>
        <p>${e.reservas.vazioTexto}</p>
        <kk-button variant="primary" @click=${()=>j(G())}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${e.reservas.nova}
        </kk-button>
        <kk-button @click=${()=>o(`mapa`)}>${e.reservas.abrirMapa}</kk-button>
      </div>
    `;let t=ge(N),n=N.filter(e=>e.status===`hospedada`),r=N.filter(e=>e.status===`pre`||e.status===`confirmada`),i=N.filter(e=>!b(e)).reverse();return p`
    <h2 class="secao">${e.reservas.movimentos}</h2>
    ${t.length===0?p`<p class="contagem">${e.reservas.semMovimento}</p>`:p`<div class="lista">${t.map(Me)}</div>`}
    ${Z(e.reservas.hospedadas,n)} ${Z(e.reservas.aChegar,r)}
    ${i.length===0?a:p`
          <details class="temporada__encerradas">
            <summary class="secao">${e.reservas.encerradas} (${i.length})</summary>
            <div class="lista">${i.map(X)}</div>
          </details>
        `}
  `}function Q(r,i,o,s){let c=S(I,`reserva`,s.id??0,o),l=o===`repasse`,u=e.reservas.naoLancado;if(c!==void 0&&fe(c)){let n=t(c.vencimento);u=p`
      ${l?e.reservas.aPagar(n):e.reservas.lancado(n)}
      ${l?a:p`
            <kk-button size="small" @click=${()=>void Oe(c)}>
              <kk-icon slot="prefix" name="check"></kk-icon>${e.reservas.receber}
            </kk-button>
          `}
    `}else if(c!==void 0){let n=t(c.baixado_em);u=l?e.reservas.pagoAo(n):e.reservas.pago(n)}return p`
    <dt>${r}</dt>
    <dd>
      <strong>${n(c?.valor??i)}</strong>
      <span class="temporada__parte" data-parte=${o}>${u}</span>
    </dd>
  `}function $(t,n){return t.status===`cancelada`||S(I,`reserva`,t.id??0,n)!==void 0||(n===`sinal`?y(t):g(t))<=0?a:p`
    <kk-button @click=${()=>void De(t,n)}>
      <kk-icon slot="prefix" name="receipt"></kk-icon>
      ${n===`sinal`?e.reservas.cobrarSinal:e.reservas.cobrarSaldo}
    </kk-button>
  `}function Pe(r){let i=V(r.imovel_id),o=H(r.cliente_id),s=!b(r),c=r.status===`pre`||r.status===`confirmada`,l=i!==void 0&&i.proprietario_id===void 0;return p`
    <div class="temporada">
      <p class="temporada__selos">${Y(r)}</p>
      <p class="temporada__resumo">${J(r)}</p>

      <div class="temporada__acoes">
        ${s?a:p`
              <kk-button variant="primary" @click=${()=>void Te(r)}>
                <kk-icon slot="prefix" name="arrow-right"></kk-icon>${Ee(r)}
              </kk-button>
            `}
        ${$(r,`sinal`)} ${$(r,`saldo`)}
        <kk-button @click=${()=>void je(r)}>
          <kk-icon slot="prefix" name="file-text"></kk-icon>${e.voucher.botao}
        </kk-button>
        ${s?a:p`
              <kk-button @click=${()=>k(G(),r,`editar`)}>
                <kk-icon slot="prefix" name="pencil"></kk-icon>${e.acoes.editar}
              </kk-button>
            `}
        ${c?p`
              <kk-button @click=${()=>k(G(),r,`remarcar`)}>
                <kk-icon slot="prefix" name="calendar-event"></kk-icon>${e.reservas.remarcar}
              </kk-button>
            `:a}
        ${r.status===`concluida`||r.status===`cancelada`?a:p`
              <kk-button variant="danger" outline @click=${()=>void ke(r)}>
                <kk-icon slot="prefix" name="x"></kk-icon>${e.reservas.cancelar}
              </kk-button>
            `}
        <kk-button variant="danger" outline @click=${()=>void Ae(r)}>
          <kk-icon slot="prefix" name="trash"></kk-icon>${e.acoes.excluir}
        </kk-button>
      </div>

      ${l&&!s?p`<p class="temporada__alerta" role="status"><kk-icon name="alert-triangle"></kk-icon>${e.reservas.semProprietario}</p>`:a}

      <h2 class="secao">${e.reservas.secaoEstadia}</h2>
      <dl class="temporada__dados">
        ${E(e.reservas.imovel,i===void 0?B(r.imovel_id):p`<a href=${`#/imoveis/${i.id??0}`}>${B(r.imovel_id)} · ${i.titulo}</a>`)}
        ${E(e.reservas.hospede,o?.nome??``)}
        ${E(e.reservas.contato,xe(o))}
        ${E(e.reservas.hospedes,String(r.hospedes))}
        ${E(e.reservas.origemDe,r.origem)}
        ${E(e.reservas.observacoes,r.observacoes)}
      </dl>

      <h2 class="secao">${e.reservas.lancamentos}</h2>
      <dl class="temporada__dados">
        ${E(e.reservas.total,n(m(r)))}
        ${Q(e.reservas.sinal,y(r),`sinal`,r)}
        ${Q(e.reservas.saldo,g(r),`saldo`,r)}
        ${E(e.reservas.caucao,r.caucao===0?``:n(r.caucao))}
        ${E(e.reservas.comissao,n(ue(r)))}
        ${Q(e.reservas.repasse,_(r),`repasse`,r)}
      </dl>

      <details class="temporada__noites">
        <summary class="secao">${e.reservas.diarias} (${v(r)})</summary>
        <ul>
          ${r.diarias.map(r=>p`
              <li>
                <span>${e.reservas.noitePor(t(r.data),r.temporada)}</span>
                <span>${n(r.valor)}</span>
              </li>
            `)}
        </ul>
      </details>

      ${r.eventos.length===0?a:p`
            <h2 class="secao">${e.reservas.diario}</h2>
            <ol class="temporada__diario">
              ${[...r.eventos].reverse().map(e=>p`<li>${e.texto}</li>`)}
            </ol>
          `}
    </div>
  `}function Fe(){return p`
    <div class="vazio">
      <kk-icon class="vazio__icone" name="alert-triangle"></kk-icon>
      <strong>${e.reservas.naoAchada}</strong>
      <kk-button @click=${()=>o(`temporada`)}>${e.reservas.voltarATemporada}</kk-button>
    </div>
  `}var Ie={titulo(e){if(e.args.length===0||!z.terminou)return;let t=W(e);return t===void 0?void 0:`${U(t.cliente_id)} · ${B(t.imovel_id)}`},voltarPara(e){return e.args.length===0?`home`:`temporada`},aoVoltar(){return D()?(O(),!0):!1},acoes(t){if(!(!z.terminou||t.args.length>0))return p`
      <kk-icon-button name="calendar-month" label=${e.reservas.abrirMapa} @click=${()=>o(`mapa`)}></kk-icon-button>
      <kk-icon-button name="plus" label=${e.reservas.nova} @click=${()=>j(G())}></kk-icon-button>
    `},conteudo(e){let t=z.espera();if(t!==null)return t;let n=e.args.length===0?Ne():(()=>{let t=W(e);return t===void 0?Fe():Pe(t)})();return p`${n} ${D()?A(we):a}`}};export{Ie as telaTemporada};