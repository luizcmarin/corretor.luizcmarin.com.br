import{B as e,H as t,L as n,j as r,nt as i,pt as a,tt as o,z as s}from"./index-DMS_dTZa.js";import{$t as c,Jt as l,Kt as u,Sn as d,X as f,Xt as p,_t as m,ht as h,kt as g,l as _,q as v,z as y}from"./dados-r9WBATI0.js";import{c as b,t as x}from"./cadastro-D-BDvkgp.js";import{n as S,r as C,t as w}from"./campos-j7V2WXhg.js";import{a as T,c as E,n as D,r as O}from"./negocio-DTqYkRhx.js";var k=x(`Temporada, a reserva`),{alterar:A,conferidos:j}=k,M=null,N,P=0;function F(e){return C(e)||`0`}function I(e,t={}){let{ajustes:r}=e;M=e,N=void 0,k.abrir({modo:`nova`,imovel_id:t.imovelId??(e.imoveis.length===1?e.imoveis[0]?.id??0:0),cliente_id:0,cliente_nome:``,cliente_telefone:``,checkin:t.checkin??``,checkout:t.checkout??``,hospedes:`2`,taxa_limpeza:r.taxaLimpeza===0?``:n(r.taxaLimpeza),desconto:``,caucao:``,sinal_pct:F(r.sinalPct),comissao_pct:F(r.comissaoTemporadaPct),origem:``,observacoes:``}),R()}function L(e,t,r){M=e,N=void 0,k.abrir({modo:r,...t.id===void 0?{}:{id:t.id},imovel_id:t.imovel_id,cliente_id:t.cliente_id,cliente_nome:``,cliente_telefone:``,checkin:t.checkin,checkout:t.checkout,hospedes:C(t.hospedes),taxa_limpeza:t.taxa_limpeza===0?``:n(t.taxa_limpeza),desconto:t.desconto===0?``:n(t.desconto),caucao:t.caucao===0?``:n(t.caucao),sinal_pct:F(t.sinal_pct),comissao_pct:F(t.comissao_pct),origem:t.origem,observacoes:t.observacoes}),r!==`editar`&&R()}async function R(){let e=k.atual;if(e===null)return;let t=++P;if(e.imovel_id<=0||e.checkin===``||e.checkout===``)return N=void 0,k.recusar(``);if(e.checkout<=e.checkin)return N=void 0,k.recusar(r.reservas.datasInvalidas);try{let n=await f({imovel_id:e.imovel_id,checkin:e.checkin,checkout:e.checkout},e.id);if(t!==P)return;N=n,k.recusar(``)}catch(e){if(t!==P)return;console.error(`Temporada: a simulação falhou.`,e),N=void 0,k.recusar(r.reservas.datasInvalidas)}}function z(e){let{conflito:t}=e;if(t?.tipo===`reserva`){let e=M?.pessoas.find(e=>e.id===t.reserva.cliente_id)?.nome??``;return e===``?r.reservas.ocupada:r.reservas.ocupadaPorReserva(e,s(t.reserva.checkin),s(t.reserva.checkout))}return t?.tipo===`locacao`?r.reservas.ocupadaPorContrato(s(t.locacao.fim)):e.abaixoDoMinimo?r.reservas.minimoExigido(e.minimo):e.semPreco?r.reservas.semPreco:``}function B(e,t){return{diarias:t.diarias,taxa_limpeza:d(e.taxa_limpeza),desconto:d(e.desconto),sinal_pct:S(e.sinal_pct),comissao_pct:S(e.comissao_pct)}}function V(e){if(N===void 0)return k.recusa===``?i`<p class="formulario__dica">${r.reservas.simuleDica}</p>`:o;let n=z(N),a=B(e,N),d=t;return i`
    <div class="simulacao" data-livre=${n===``?`sim`:`nao`} aria-live="polite">
      ${n===``?o:i`<p class="simulacao__impedimento" role="alert">${n}</p>`}
      <dl class="simulacao__conta">
        ${T(r.reservas.hospedagem,`${d(N.hospedagem)} · ${r.reservas.noites(N.noites)}`)}
        ${T(r.reservas.total,d(c(a)),!0)}
        ${T(r.reservas.sinal,d(p(a)))}
        ${T(r.reservas.saldo,d(l(a)))}
        ${T(r.reservas.comissao,d(m(a)))}
        ${T(r.reservas.repasse,d(u(a)))}
        ${T(r.reservas.margem,d(g(a)),!0)}
      </dl>
      <details class="simulacao__noites">
        <summary>${r.reservas.diarias}</summary>
        <ul>
          ${N.diarias.map(e=>i`
              <li>
                <span>${r.reservas.noitePor(s(e.data),e.temporada)}</span>
                <span>${d(e.valor)}</span>
              </li>
            `)}
        </ul>
      </details>
    </div>
  `}function H(e,t){let n=t.imoveis.find(t=>t.id===e.imovel_id),a=t.ajustes.prefixo;if(e.modo!==`nova`){let o=t.pessoas.find(t=>t.id===e.cliente_id)?.nome??``;return i`
      <p class="formulario__dica">
        ${n===void 0?``:`${h(n,a)} · ${n.titulo}`}
        ${o===``?``:i`<br />${r.reservas.hospede}: ${o}`}
      </p>
    `}return i`
    ${O({imoveis:t.imoveis,prefixo:t.ajustes.prefixo,atual:e.imovel_id,rotulo:r.reservas.imovel,semImoveis:r.reservas.semImoveis,aoEscolher:e=>{A({imovel_id:e}),R()}})}
    ${D({pessoas:t.pessoas,atual:e,frases:{pessoa:r.reservas.hospede,nova:r.reservas.hospedeNovo,nome:r.reservas.hospedeNome,telefone:r.reservas.hospedeTelefone},conferidos:j,alterar:A})}
  `}function U(t){return t.modo===`editar`?i`<p class="formulario__dica">${r.reservas.editarDica}</p>`:i`
    ${t.modo===`remarcar`?i`<p class="formulario__dica">${r.reservas.remarcarDica}</p>`:o}
    <div class="formulario__par">
      <kk-date-picker
        .valueFormatter=${e}
        name="checkin"
        label=${r.reservas.checkin}
        required
        .value=${t.checkin}
        @kk-change=${e=>{A({checkin:b(e)}),R()}}
      ></kk-date-picker>
      <kk-date-picker
        .valueFormatter=${e}
        name="checkout"
        label=${r.reservas.checkout}
        required
        .value=${t.checkout}
        @kk-change=${e=>{A({checkout:b(e)}),R()}}
      ></kk-date-picker>
    </div>
  `}function W(e){if(e.modo===`remarcar`)return i``;let t=e.modo===`nova`;return i`
    <h3 class="formulario__secao">${r.reservas.secaoDinheiro}</h3>
    <div class="formulario__par">
      ${w(`hospedes`,{rotulo:r.reservas.hospedes,modo:`numeric`,valor:e.hospedes,conferidos:j,aoMudar:e=>A({hospedes:e})})}
      ${w(`taxa_limpeza`,{rotulo:r.reservas.taxaLimpeza,modo:`decimal`,valor:e.taxa_limpeza,conferidos:j,aoMudar:e=>{A({taxa_limpeza:e}),a()}})}
    </div>
    <div class="formulario__par">
      ${w(`desconto`,{rotulo:r.reservas.desconto,modo:`decimal`,valor:e.desconto,conferidos:j,aoMudar:e=>{A({desconto:e}),a()}})}
      ${w(`caucao`,{rotulo:r.reservas.caucao,ajuda:r.reservas.caucaoAjuda,modo:`decimal`,valor:e.caucao,conferidos:j,aoMudar:e=>A({caucao:e})})}
    </div>
    ${t?i`
          <div class="formulario__par">
            ${w(`sinal_pct`,{rotulo:r.reservas.sinalPct,modo:`decimal`,valor:e.sinal_pct,conferidos:j,aoMudar:e=>{A({sinal_pct:e}),a()}})}
            ${w(`comissao_pct`,{rotulo:r.reservas.comissaoPct,ajuda:r.reservas.comissaoAjuda,modo:`decimal`,valor:e.comissao_pct,conferidos:j,aoMudar:e=>{A({comissao_pct:e}),a()}})}
          </div>
          ${w(`origem`,{rotulo:r.reservas.origem,placeholder:r.reservas.origemPlaceholder,valor:e.origem,conferidos:j,aoMudar:e=>A({origem:e})})}
        `:o}
    ${w(`observacoes`,{rotulo:r.reservas.observacoes,linhas:2,valor:e.observacoes,conferidos:j,aoMudar:e=>A({observacoes:e})})}
  `}function G(e){if(e.modo===`editar`)return``;if(N===void 0)return e.checkout!==``&&e.checkout<=e.checkin?r.reservas.datasInvalidas:r.reservas.simuleDica;let t=z(N);return t===``?e.modo===`nova`&&e.cliente_id===0&&e.cliente_nome.trim()===``?r.reservas.semHospede:``:t}async function K(e,t){return e.modo===`editar`&&e.id!==void 0?v(e.id,{hospedes:S(e.hospedes),taxa_limpeza:d(e.taxa_limpeza),desconto:d(e.desconto),caucao:d(e.caucao),observacoes:e.observacoes}):e.modo===`remarcar`&&e.id!==void 0?y(e.id,e.checkin,e.checkout):_({imovel_id:e.imovel_id,cliente_id:await E(e,t.pessoas,`hospede`),checkin:e.checkin,checkout:e.checkout,hospedes:S(e.hospedes),taxa_limpeza:d(e.taxa_limpeza),desconto:d(e.desconto),caucao:d(e.caucao),sinal_pct:S(e.sinal_pct),comissao_pct:S(e.comissao_pct),origem:e.origem,observacoes:e.observacoes})}function q(e){let t=e instanceof Error?e.message:``;return t.includes(`ocupadas`)?r.reservas.ocupada:t.includes(`mínimo`)?r.reservas.minimoExigido(N?.minimo??1):t.includes(`saldo já lançado`)?r.reservas.saldoJaLancado:``}async function J(e,t,n){let i=G(e);if(i!==``)return k.recusar(i);await k.gravar({operacao:()=>K(e,t),feito:e.modo===`nova`?r.reservas.salva:e.modo===`remarcar`?r.reservas.remarcada:r.reservas.alterada,recusa:q,falha:e.modo===`remarcar`?r.reservas.naoRemarcada:r.reservas.naoSalva,depois:n})}function Y(e){return e===`editar`?r.reservas.editar:e===`remarcar`?r.reservas.remarcar:r.reservas.nova}function X(e){let t=M;return t===null?o:k.desenhar(n=>({classe:`reserva-form`,titulo:Y(n.modo),salvar:n=>J(n,t,e),rotuloSalvar:n.modo===`nova`?r.reservas.nova:r.acoes.salvar,corpo:i`
      ${H(n,t)} ${U(n)}
      ${n.modo===`editar`?o:V(n)}
      ${W(n)}
    `}))}export{k as i,L as n,X as r,I as t};