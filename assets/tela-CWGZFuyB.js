import{H as e,ht as t,i as n,j as r,mt as i,n as a,nt as o,r as s,t as c,tt as l,z as u}from"./index-DMS_dTZa.js";import{$t as d,A as f,D as p,Dt as ee,E as te,Et as m,I as h,Jt as g,Kt as _,L as ne,Nt as v,P as re,Q as ie,Xt as y,Yt as b,_t as ae,a as oe,ht as se,i as ce,k as le,o as ue,pn as x,r as S,s as C,ut as de,xt as fe,y as pe}from"./dados-r9WBATI0.js";import{t as me}from"./chunk.UPMWBJLC-CN-IzUJW.js";import{n as he,t as w}from"./dialogo-BQkhnses.js";import{a as ge,o as T}from"./cadastro-D-BDvkgp.js";import{i as _e,o as ve,s as ye,t as be}from"./negocio-DTqYkRhx.js";import{i as E,n as D,r as O,t as k}from"./formulario-C8JkE4Mf.js";function A(e){return e.nome.trim()!==``}function j(t,i,a,o,c){let l=[{rotulo:r.reservas.hospedagem,valor:ee(t)}];t.taxa_limpeza>0&&l.push({rotulo:r.reservas.taxaLimpeza,valor:t.taxa_limpeza}),t.desconto>0&&l.push({rotulo:r.reservas.desconto,valor:-t.desconto,cor:s}),l.push({rotulo:r.reservas.total,valor:d(t),forte:!0},{rotulo:r.reservas.sinal,valor:y(t),cor:n},{rotulo:r.reservas.saldo,valor:g(t)});let f=i===void 0?``:m(i),p=[t.observacoes,t.caucao>0?r.voucher.caucao(e(t.caucao)):``].filter(e=>e!==``);return{emitente:{nome:r.voucher.corretor(a.nome.trim(),a.creci.trim()),...a.telefone.trim()===``?{}:{telefone:a.telefone.trim()}},titulo:r.voucher.titulo,numero:`${c}-${t.id??0}`,cabecalho:[[r.reservas.hospede,o===``?`—`:o],[r.voucher.imovel,i===void 0?c:`${c} · ${i.titulo}`],...f===``?[]:[[r.voucher.endereco,f]],[r.reservas.checkin,`${u(t.checkin)} · ${a.checkinHora}`],[r.reservas.checkout,`${u(t.checkout)} · ${a.checkoutHora}`],[r.reservas.hospedes,String(t.hospedes)],[r.voucher.situacao,r.statusReserva[t.status]]],itens:t.diarias.map(e=>({descricao:r.reservas.noitePor(u(e.data),e.temporada),qtd:1,preco:e.valor})),totais:l,...p.length===0?{}:{observacao:p.join(` `)},rodape:r.voucher.rodape(a.nome.trim()),colunas:{descricao:r.voucher.noite,qtd:r.voucher.qtd,preco:r.voucher.preco,subtotal:r.voucher.subtotal},reaisDeCentavos:e}}function M(e){return JSON.stringify([e,e.reaisDeCentavos(0x75bcd15)])}var N=[],P=[],F=[],I=[],L=ie;async function R(){let[e,t,n,r,i]=await Promise.all([f(),te(),le(),p(),re()]);N=e,P=t,F=n,I=r.filter(e=>e.origem===`reserva`),L=i}var z=new me(`Temporada`,R);i(`temporada`,()=>{z.esquecer(),E.esquecer()});var B=e=>se({id:e},L.prefixo);function V(e){return P.find(t=>t.id===e)}function H(e){return F.find(t=>t.id===e)}function U(e){return H(e)?.nome??``}function W(e){let t=Number(e.args[0]);return Number.isInteger(t)&&t>0?N.find(e=>e.id===t):void 0}function G(){return{imoveis:fe(P).filter(e=>!e.inativo),pessoas:F,ajustes:L}}async function xe(e){await R(),e.id!==void 0&&t(`temporada/${e.id}`)}var K=be({nome:`Temporada`,recarregar:R,falha:()=>r.reservas.naoSalva});async function Se(t){let n=t.id;if(n===void 0)return;let i=U(t.cliente_id);if(t.status===`pre`)await w({titulo:r.reservas.confirmar,texto:r.reservas.confirmarTexto,rotuloConfirmar:r.reservas.confirmar})&&await K(()=>C(n),r.reservas.confirmada);else if(t.status===`confirmada`)await w({titulo:r.reservas.checkinTitulo,texto:r.reservas.checkinTexto(i),rotuloConfirmar:r.reservas.checkinBotao})&&await K(()=>h(n),r.reservas.checkinFeito);else if(t.status===`hospedada`){let a=V(t.imovel_id)?.proprietario_id!==void 0,o=_(t);await w({titulo:r.reservas.checkoutTitulo,texto:r.reservas.checkoutTexto(i,a&&o>0?e(o):``),rotuloConfirmar:r.reservas.checkoutBotao})&&await K(()=>ne(n),r.reservas.checkoutFeito)}}function Ce(e){return e.status===`pre`?r.reservas.confirmar:e.status===`confirmada`?r.reservas.checkinBotao:r.reservas.checkoutBotao}async function we(t,n){let i=t.id;if(i===void 0)return;let a=n===`sinal`?r.reservas.sinal:r.reservas.saldo,o=n===`sinal`?y(t):g(t);await w({titulo:n===`sinal`?r.reservas.cobrarSinal:r.reservas.cobrarSaldo,texto:r.reservas.cobrarTexto(a.toLowerCase(),e(o))})&&await K(()=>n===`sinal`?ue(i):oe(i),r.reservas.lancamentoFeito(a),{recusa:e=>{let t=e instanceof Error?e.message:``;return t.includes(`lança`)?r.reservas.jaLancado:t.includes(`nada a cobrar`)?r.reservas.nadaACobrar:``}})}async function Te(e){let t=e.id;t!==void 0&&await w({titulo:r.reservas.receber,texto:r.reservas.receberTexto(e.descricao)})&&await K(()=>S(t),r.reservas.recebido)}async function Ee(e){let t=e.id;if(t===void 0)return;let n=await ye({titulo:r.reservas.cancelar,texto:r.reservas.cancelarTexto,motivo:r.reservas.cancelarMotivo});n!==null&&await K(()=>ce(t,n),r.reservas.cancelada)}async function De(e){let n=e.id;n!==void 0&&await he({titulo:r.reservas.excluirTitulo,texto:r.reservas.excluirTexto,rotuloConfirmar:r.acoes.excluir,variante:`danger`,operacao:()=>pe(n),feito:r.reservas.excluida,falha:r.reservas.comBaixa})&&(await R(),t(`temporada`))}async function Oe(e){if(!A(L)){await w({titulo:r.voucher.semNome,rotuloConfirmar:r.voucher.irAosAjustes})&&t(`ajustes`);return}let n=j(e,V(e.imovel_id),L,U(e.cliente_id),B(e.imovel_id));await c({titulo:r.voucher.titulo,arquivo:r.voucher.arquivo(String(n.numero)),texto:M(n),gerar:e=>a(n,e),frases:{compartilhado:r.voucher.pronto,baixado:r.voucher.pronto,naoCompartilhado:r.voucher.falhou}})}function q(e){return r.reservas.estadiaDe(u(e.checkin),u(e.checkout),v(e))}function J(e){return o`
    <span class="linha__selo temporada__selo" data-status=${e.status}>
      ${r.statusReserva[e.status]}
    </span>
  `}function Y(e){let n=V(e.imovel_id);return o`
    <button class="linha" data-reserva=${e.id??0} @click=${()=>t(`temporada/${e.id??0}`)}>
      <kk-icon class="linha__icone" name="beach"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${U(e.cliente_id)} · ${B(e.imovel_id)}</span>
        <span class="linha__sub">${q(e)}${n===void 0?``:` · ${n.titulo}`}</span>
      </span>
      ${J(e)}
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function X(e){let{reserva:n}=e,i=U(n.cliente_id);return o`
    <button
      class="linha temporada__movimento"
      data-tipo=${e.tipo}
      @click=${()=>t(`temporada/${n.id??0}`)}
    >
      <kk-icon class="linha__icone" name=${e.tipo===`checkin`?`door-enter`:`door-exit`}></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">
          ${e.tipo===`checkin`?r.reservas.entra(i,B(n.imovel_id)):r.reservas.sai(i,B(n.imovel_id))}
        </span>
        <span class="linha__sub">${u(e.data)}</span>
      </span>
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function Z(e,t){return t.length===0?l:o`
    <h2 class="secao">${e}</h2>
    <div class="lista">${t.map(Y)}</div>
  `}function ke(){if(N.length===0)return o`
      <kk-empty-state icon="beach" heading=${r.reservas.vazio}>
        ${r.reservas.vazioTexto}
        <kk-button slot="action" variant="primary" @click=${()=>k(G())}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${r.reservas.nova}
        </kk-button>
        <kk-button slot="action" @click=${()=>t(`mapa`)}>${r.reservas.abrirMapa}</kk-button>
      </kk-empty-state>
    `;let e=de(N),n=N.filter(e=>e.status===`hospedada`),i=N.filter(e=>e.status===`pre`||e.status===`confirmada`),a=N.filter(e=>!b(e)).reverse();return o`
    <h2 class="secao">${r.reservas.movimentos}</h2>
    ${e.length===0?o`<p class="contagem">${r.reservas.semMovimento}</p>`:o`<div class="lista">${e.map(X)}</div>`}
    ${Z(r.reservas.hospedadas,n)} ${Z(r.reservas.aChegar,i)}
    ${a.length===0?l:o`
          <details class="temporada__encerradas">
            <summary class="secao">${r.reservas.encerradas} (${a.length})</summary>
            <div class="lista">${a.map(Y)}</div>
          </details>
        `}
  `}function Q(e,t,n,i){return ve({rotulo:e,valor:t,lancado:x(I,`reserva`,i.id??0,n),pagar:n===`repasse`,oque:n,classe:`temporada__parte`,frases:r.reservas,aoBaixar:e=>void Te(e)})}function $(e,t){return e.status===`cancelada`||x(I,`reserva`,e.id??0,t)!==void 0||(t===`sinal`?y(e):g(e))<=0?l:o`
    <kk-button @click=${()=>void we(e,t)}>
      <kk-icon slot="prefix" name="receipt"></kk-icon>
      ${t===`sinal`?r.reservas.cobrarSinal:r.reservas.cobrarSaldo}
    </kk-button>
  `}function Ae(t){let n=V(t.imovel_id),i=H(t.cliente_id),a=!b(t),s=t.status===`pre`||t.status===`confirmada`,c=n!==void 0&&n.proprietario_id===void 0;return o`
    <div class="temporada">
      <p class="temporada__selos">${J(t)}</p>
      <p class="temporada__resumo">${q(t)}</p>

      <div class="temporada__acoes">
        ${a?l:o`
              <kk-button variant="primary" @click=${()=>void Se(t)}>
                <kk-icon slot="prefix" name="arrow-right"></kk-icon>${Ce(t)}
              </kk-button>
            `}
        ${$(t,`sinal`)} ${$(t,`saldo`)}
        <kk-button @click=${()=>void Oe(t)}>
          <kk-icon slot="prefix" name="file-text"></kk-icon>${r.voucher.botao}
        </kk-button>
        ${a?l:o`
              <kk-button @click=${()=>D(G(),t,`editar`)}>
                <kk-icon slot="prefix" name="pencil"></kk-icon>${r.acoes.editar}
              </kk-button>
            `}
        ${s?o`
              <kk-button @click=${()=>D(G(),t,`remarcar`)}>
                <kk-icon slot="prefix" name="calendar-event"></kk-icon>${r.reservas.remarcar}
              </kk-button>
            `:l}
        ${t.status===`concluida`||t.status===`cancelada`?l:o`
              <kk-button variant="danger" outline @click=${()=>void Ee(t)}>
                <kk-icon slot="prefix" name="x"></kk-icon>${r.reservas.cancelar}
              </kk-button>
            `}
        <kk-button variant="danger" outline @click=${()=>void De(t)}>
          <kk-icon slot="prefix" name="trash"></kk-icon>${r.acoes.excluir}
        </kk-button>
      </div>

      ${c&&!a?o`<p class="temporada__alerta" role="status"><kk-icon name="alert-triangle"></kk-icon>${r.reservas.semProprietario}</p>`:l}

      <h2 class="secao">${r.reservas.secaoEstadia}</h2>
      <dl class="temporada__dados">
        ${T(r.reservas.imovel,n===void 0?B(t.imovel_id):o`<a href=${`#/imoveis/${n.id??0}`}>${B(t.imovel_id)} · ${n.titulo}</a>`)}
        ${T(r.reservas.hospede,i?.nome??``)}
        ${T(r.reservas.contato,ge(i))}
        ${T(r.reservas.hospedes,String(t.hospedes))}
        ${T(r.reservas.origemDe,t.origem)}
        ${T(r.reservas.observacoes,t.observacoes)}
      </dl>

      <h2 class="secao">${r.reservas.lancamentos}</h2>
      <dl class="temporada__dados">
        ${T(r.reservas.total,e(d(t)))}
        ${Q(r.reservas.sinal,y(t),`sinal`,t)}
        ${Q(r.reservas.saldo,g(t),`saldo`,t)}
        ${T(r.reservas.caucao,t.caucao===0?``:e(t.caucao))}
        ${T(r.reservas.comissao,e(ae(t)))}
        ${Q(r.reservas.repasse,_(t),`repasse`,t)}
      </dl>

      <details class="temporada__noites">
        <summary class="secao">${r.reservas.diarias} (${v(t)})</summary>
        <ul>
          ${t.diarias.map(t=>o`
              <li>
                <span>${r.reservas.noitePor(u(t.data),t.temporada)}</span>
                <span>${e(t.valor)}</span>
              </li>
            `)}
        </ul>
      </details>

      ${t.eventos.length===0?l:o`
            <h2 class="secao">${r.reservas.diario}</h2>
            <ol class="temporada__diario">
              ${[...t.eventos].reverse().map(e=>o`<li>${e.texto}</li>`)}
            </ol>
          `}
    </div>
  `}var je={titulo(e){if(e.args.length===0||!z.terminou)return;let t=W(e);return t===void 0?void 0:`${U(t.cliente_id)} · ${B(t.imovel_id)}`},voltarPara(e){return e.args.length===0?`home`:`temporada`},aoVoltar:()=>E.aoVoltar(),acoes(e){if(!(!z.terminou||e.args.length>0))return o`
      <kk-icon-button name="calendar-month" label=${r.reservas.abrirMapa} @click=${()=>t(`mapa`)}></kk-icon-button>
      <kk-icon-button name="plus" label=${r.reservas.nova} @click=${()=>k(G())}></kk-icon-button>
    `},conteudo(e){let t=z.espera();if(t!==null)return t;let n=e.args.length===0?ke():(()=>{let t=W(e);return t===void 0?_e(r.reservas.naoAchada,r.reservas.voltarATemporada,`temporada`):Ae(t)})();return o`${n} ${O(xe)}`}};export{je as telaTemporada};