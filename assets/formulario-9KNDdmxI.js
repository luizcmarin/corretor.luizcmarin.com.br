import{A as e,I as t,R as n,V as r,dt as i,et as a,m as o,tt as s,z as c}from"./index-BzhAS1Z3.js";import{t as l}from"./dinheiro-Dqsv8I51.js";import{$t as u,Jt as d,K as f,Kt as p,X as m,Xt as h,_t as g,an as _,ht as v,kt as y,l as b,q as x,z as S}from"./dados-D4uE4RIf.js";import{n as C,r as w,t as T}from"./campos-Ja55mrpf.js";var E=null,D=null,O,k=``,A=0,j=new Set;function M(){return E!==null}function N(){E=null,O=void 0,k=``,i()}function P(e){return w(e)||`0`}function F(e,n={}){let{ajustes:r}=e;D=e,E={modo:`nova`,imovel_id:n.imovelId??(e.imoveis.length===1?e.imoveis[0]?.id??0:0),cliente_id:0,hospede_nome:``,hospede_telefone:``,checkin:n.checkin??``,checkout:n.checkout??``,hospedes:`2`,taxa_limpeza:r.taxaLimpeza===0?``:t(r.taxaLimpeza),desconto:``,caucao:``,sinal_pct:P(r.sinalPct),comissao_pct:P(r.comissaoTemporadaPct),origem:``,observacoes:``},L()}function I(e,n,r){D=e,E={modo:r,...n.id===void 0?{}:{id:n.id},imovel_id:n.imovel_id,cliente_id:n.cliente_id,hospede_nome:``,hospede_telefone:``,checkin:n.checkin,checkout:n.checkout,hospedes:w(n.hospedes),taxa_limpeza:n.taxa_limpeza===0?``:t(n.taxa_limpeza),desconto:n.desconto===0?``:t(n.desconto),caucao:n.caucao===0?``:t(n.caucao),sinal_pct:P(n.sinal_pct),comissao_pct:P(n.comissao_pct),origem:n.origem,observacoes:n.observacoes},L()}function L(){O=void 0,k=``,j.clear(),i(),E?.modo!==`editar`&&B()}function R(e){E!==null&&(E={...E,...e})}function z(e){return e.target.value}async function B(){let t=E;if(t===null)return;let n=++A;if(t.imovel_id<=0||t.checkin===``||t.checkout===``)O=void 0,i();else if(t.checkout<=t.checkin)O=void 0,k=e.reservas.datasInvalidas,i();else{try{let e=await m({imovel_id:t.imovel_id,checkin:t.checkin,checkout:t.checkout},t.id);if(n!==A)return;O=e,k=``}catch(t){if(n!==A)return;console.error(`Temporada: a simulação falhou.`,t),O=void 0,k=e.reservas.datasInvalidas}i()}}function V(t){let{conflito:r}=t;if(r?.tipo===`reserva`){let t=D?.pessoas.find(e=>e.id===r.reserva.cliente_id)?.nome??``;return t===``?e.reservas.ocupada:e.reservas.ocupadaPorReserva(t,n(r.reserva.checkin),n(r.reserva.checkout))}return r?.tipo===`locacao`?e.reservas.ocupadaPorContrato(n(r.locacao.fim)):t.abaixoDoMinimo?e.reservas.minimoExigido(t.minimo):t.semPreco?e.reservas.semPreco:``}function H(e,t){return{diarias:t.diarias,taxa_limpeza:l(e.taxa_limpeza),desconto:l(e.desconto),sinal_pct:C(e.sinal_pct),comissao_pct:C(e.comissao_pct)}}function U(e,t,n=!1){return s`
    <dt>${e}</dt>
    <dd>${n?s`<strong>${t}</strong>`:t}</dd>
  `}function W(t){if(O===void 0)return k===``?s`<p class="formulario__dica">${e.reservas.simuleDica}</p>`:s`<p class="erro" role="alert">${k}</p>`;let i=V(O),o=H(t,O),c=r;return s`
    <div class="simulacao" data-livre=${i===``?`sim`:`nao`} aria-live="polite">
      ${i===``?a:s`<p class="simulacao__impedimento" role="alert">${i}</p>`}
      <dl class="simulacao__conta">
        ${U(e.reservas.hospedagem,`${c(O.hospedagem)} · ${e.reservas.noites(O.noites)}`)}
        ${U(e.reservas.total,c(u(o)),!0)}
        ${U(e.reservas.sinal,c(h(o)))}
        ${U(e.reservas.saldo,c(d(o)))}
        ${U(e.reservas.comissao,c(g(o)))}
        ${U(e.reservas.repasse,c(p(o)))}
        ${U(e.reservas.margem,c(y(o)),!0)}
      </dl>
      <details class="simulacao__noites">
        <summary>${e.reservas.diarias}</summary>
        <ul>
          ${O.diarias.map(t=>s`
              <li>
                <span>${e.reservas.noitePor(n(t.data),t.temporada)}</span>
                <span>${c(t.valor)}</span>
              </li>
            `)}
        </ul>
      </details>
    </div>
  `}function G(t,n){let r=n.imoveis.find(e=>e.id===t.imovel_id),o=n.ajustes.prefixo;if(t.modo!==`nova`){let i=n.pessoas.find(e=>e.id===t.cliente_id)?.nome??``;return s`
      <p class="formulario__dica">
        ${r===void 0?``:`${v(r,o)} · ${r.titulo}`}
        ${i===``?``:s`<br />${e.reservas.hospede}: ${i}`}
      </p>
    `}return s`
    <kk-select
      name="imovel_id"
      label=${e.reservas.imovel}
      required
      help-text=${n.imoveis.length===0?e.reservas.semImoveis:``}
      .value=${t.imovel_id===0?``:String(t.imovel_id)}
      @kk-change=${e=>{R({imovel_id:Number(z(e))||0}),B()}}
    >
      ${n.imoveis.map(e=>s`
          <kk-option value=${String(e.id)}>${v(e,o)} · ${e.titulo}</kk-option>
        `)}
    </kk-select>

    <kk-select
      name="cliente_id"
      label=${e.reservas.hospede}
      .value=${String(t.cliente_id)}
      @kk-change=${e=>{R({cliente_id:Number(z(e))||0}),i()}}
    >
      <kk-option value="0">${e.reservas.hospedeNovo}</kk-option>
      ${n.pessoas.map(e=>s`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
    </kk-select>

    ${t.cliente_id===0?s`
          <div class="formulario__par">
            ${T(`nome`,{rotulo:e.reservas.hospedeNome,obrigatorio:!0,palavras:!0,valor:t.hospede_nome,conferidos:j,aoMudar:e=>R({hospede_nome:e})})}
            ${T(`telefone`,{rotulo:e.reservas.hospedeTelefone,tipo:`tel`,modo:`tel`,valor:t.hospede_telefone,conferidos:j,aoMudar:e=>R({hospede_telefone:e})})}
          </div>
        `:a}
  `}function K(t){return t.modo===`editar`?s`<p class="formulario__dica">${e.reservas.editarDica}</p>`:s`
    ${t.modo===`remarcar`?s`<p class="formulario__dica">${e.reservas.remarcarDica}</p>`:a}
    <div class="formulario__par">
      <kk-date-picker
        .valueFormatter=${c}
        name="checkin"
        label=${e.reservas.checkin}
        required
        .value=${t.checkin}
        @kk-change=${e=>{R({checkin:z(e)}),B()}}
      ></kk-date-picker>
      <kk-date-picker
        .valueFormatter=${c}
        name="checkout"
        label=${e.reservas.checkout}
        required
        .value=${t.checkout}
        @kk-change=${e=>{R({checkout:z(e)}),B()}}
      ></kk-date-picker>
    </div>
  `}function q(t){if(t.modo===`remarcar`)return s``;let n=t.modo===`nova`;return s`
    <h3 class="formulario__secao">${e.reservas.secaoDinheiro}</h3>
    <div class="formulario__par">
      ${T(`hospedes`,{rotulo:e.reservas.hospedes,modo:`numeric`,valor:t.hospedes,conferidos:j,aoMudar:e=>R({hospedes:e})})}
      ${T(`taxa_limpeza`,{rotulo:e.reservas.taxaLimpeza,modo:`decimal`,valor:t.taxa_limpeza,conferidos:j,aoMudar:e=>{R({taxa_limpeza:e}),i()}})}
    </div>
    <div class="formulario__par">
      ${T(`desconto`,{rotulo:e.reservas.desconto,modo:`decimal`,valor:t.desconto,conferidos:j,aoMudar:e=>{R({desconto:e}),i()}})}
      ${T(`caucao`,{rotulo:e.reservas.caucao,ajuda:e.reservas.caucaoAjuda,modo:`decimal`,valor:t.caucao,conferidos:j,aoMudar:e=>R({caucao:e})})}
    </div>
    ${n?s`
          <div class="formulario__par">
            ${T(`sinal_pct`,{rotulo:e.reservas.sinalPct,modo:`decimal`,valor:t.sinal_pct,conferidos:j,aoMudar:e=>{R({sinal_pct:e}),i()}})}
            ${T(`comissao_pct`,{rotulo:e.reservas.comissaoPct,ajuda:e.reservas.comissaoAjuda,modo:`decimal`,valor:t.comissao_pct,conferidos:j,aoMudar:e=>{R({comissao_pct:e}),i()}})}
          </div>
          ${T(`origem`,{rotulo:e.reservas.origem,placeholder:e.reservas.origemPlaceholder,valor:t.origem,conferidos:j,aoMudar:e=>R({origem:e})})}
        `:a}
    ${T(`observacoes`,{rotulo:e.reservas.observacoes,linhas:2,valor:t.observacoes,conferidos:j,aoMudar:e=>R({observacoes:e})})}
  `}async function J(e,t){if(e.cliente_id!==0){let n=t.pessoas.find(t=>t.id===e.cliente_id);return n!==void 0&&!n.papeis.includes(`hospede`)&&await f({id:e.cliente_id,papeis:_(n,`hospede`)}),e.cliente_id}return(await f({nome:e.hospede_nome,telefone:e.hospede_telefone,papeis:[`hospede`]})).id??0}function Y(e){k=e,i()}async function X(t,n){if(t.modo===`editar`&&t.id!==void 0)return x(t.id,{hospedes:C(t.hospedes),taxa_limpeza:l(t.taxa_limpeza),desconto:l(t.desconto),caucao:l(t.caucao),observacoes:t.observacoes});if(O===void 0){Y(t.checkout!==``&&t.checkout<=t.checkin?e.reservas.datasInvalidas:e.reservas.simuleDica);return}let r=V(O);if(r!==``)Y(r);else{if(t.modo===`remarcar`&&t.id!==void 0)return S(t.id,t.checkin,t.checkout);if(t.cliente_id===0&&t.hospede_nome.trim()===``)Y(e.reservas.semHospede);else return b({imovel_id:t.imovel_id,cliente_id:await J(t,n),checkin:t.checkin,checkout:t.checkout,hospedes:C(t.hospedes),taxa_limpeza:l(t.taxa_limpeza),desconto:l(t.desconto),caucao:l(t.caucao),sinal_pct:C(t.sinal_pct),comissao_pct:C(t.comissao_pct),origem:t.origem,observacoes:t.observacoes})}}function Z(t,n){let r=t instanceof Error?t.message:``;return r.includes(`ocupadas`)?e.reservas.ocupada:r.includes(`mínimo`)?e.reservas.minimoExigido(O?.minimo??1):r.includes(`saldo já lançado`)?e.reservas.saldoJaLancado:n===`remarcar`?e.reservas.naoRemarcada:e.reservas.naoSalva}async function Q(t){let n=E,r=D;if(n===null||r===null)return;let i;try{i=await X(n,r)}catch(e){console.error(`Temporada: a reserva não foi gravada.`,e),Y(Z(e,n.modo));return}i!==void 0&&(E=null,O=void 0,o(n.modo===`nova`?e.reservas.salva:n.modo===`remarcar`?e.reservas.remarcada:e.reservas.alterada),await t(i))}function $(t){return t===`editar`?e.reservas.editar:t===`remarcar`?e.reservas.remarcar:e.reservas.nova}function ee(t){let n=E,r=D;return n===null||r===null?s``:s`
    <kk-dialog
      open
      class="reserva-form"
      label=${$(n.modo)}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&N()}}
    >
      <div class="formulario">
        ${G(n,r)} ${K(n)}
        ${n.modo===`editar`?a:W(n)}
        ${q(n)}
        ${k===``||O===void 0&&n.modo!==`editar`?a:s`<p class="erro" role="alert">${k}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        <kk-button @click=${N}>${e.acoes.cancelar}</kk-button>
        <kk-button variant="primary" @click=${()=>void Q(t)}>
          <kk-icon slot="prefix" name="check"></kk-icon>${n.modo===`nova`?e.reservas.nova:e.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}export{M as a,N as i,I as n,ee as r,F as t};