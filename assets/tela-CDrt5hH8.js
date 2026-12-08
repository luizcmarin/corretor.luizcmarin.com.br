import{A as e,I as t,Q as n,R as r,U as i,V as a,dt as o,et as s,ht as c,m as l,mt as u,q as d,st as f,tt as p,z as m}from"./index-BzhAS1Z3.js";import{t as h}from"./dinheiro-Dqsv8I51.js";import{t as ee}from"./chunk.UPMWBJLC-D9ubzPg5.js";import{At as g,C as te,D as ne,E as re,G as ie,Gt as _,Ht as ae,It as oe,K as se,O as ce,P as le,Q as ue,Qt as v,St as de,Tt as fe,Ut as pe,an as me,at as he,c as ge,fn as _e,ft as ve,ht as y,it as ye,k as be,n as xe,p as Se,pn as Ce,r as we,v as Te,wt as b,yt as x}from"./dados-D4uE4RIf.js";import{n as Ee,t as S}from"./dialogo-dvkNtwiS.js";import{n as C,r as w,t as T}from"./campos-Ja55mrpf.js";import{i as E,n as D,r as De,t as Oe}from"./ficha-h4iwbQjg.js";var O=null,k=null,A=``,j=new Set;function M(){return O!==null}function N(){O=null,A=``,o()}function P(){A=``,j.clear(),o()}function F(e){let{ajustes:t}=e;k=e,O={modo:`novo`,imovel_id:e.imoveis.length===1?e.imoveis[0]?.id??0:0,cliente_id:0,inquilino_nome:``,inquilino_telefone:``,inicio:``,fim:``,aluguel:``,dia_vencimento:`5`,taxa_admin_pct:w(t.taxaAdminPct)||`0`,cobrar_condominio:!1,cobrar_iptu:!1,garantia:`nenhuma`,caucao:``,indice:`IGPM`,reajuste_meses:`12`,observacoes:``},P()}function ke(e,n){k=e,O={modo:`editar`,...n.id===void 0?{}:{id:n.id},imovel_id:n.imovel_id,cliente_id:n.cliente_id,inquilino_nome:``,inquilino_telefone:``,inicio:n.inicio,fim:n.fim,aluguel:t(n.aluguel),dia_vencimento:w(n.dia_vencimento),taxa_admin_pct:w(n.taxa_admin_pct)||`0`,cobrar_condominio:n.cobrar_condominio,cobrar_iptu:n.cobrar_iptu,garantia:n.garantia,caucao:n.caucao===0?``:t(n.caucao),indice:n.indice,reajuste_meses:w(n.reajuste_meses),observacoes:n.observacoes},P()}function I(e){O!==null&&(O={...O,...e})}function L(e,t,n=!1){return p`
    <dt>${e}</dt>
    <dd>${n?p`<strong>${t}</strong>`:t}</dd>
  `}function Ae(t,n){let r=n.imoveis.find(e=>e.id===t.imovel_id);if(r===void 0)return p`<p class="formulario__dica">${e.locacoes.aluguelAjuda}</p>`;let i=h(t.aluguel),o={aluguel:i>0?i:r.aluguel_mensal,taxa_admin_pct:C(t.taxa_admin_pct),cobrar_condominio:t.cobrar_condominio,cobrar_iptu:t.cobrar_iptu},{encargos:s,total:c}=g(o,r),l=a;return p`
    <div class="simulacao" data-livre="sim" aria-live="polite">
      <dl class="simulacao__conta">
        ${L(e.locacoes.aluguel,l(o.aluguel))}
        ${s.map(t=>L(e.encargos[t.chave],l(t.valor)))}
        ${L(e.locacoes.mensalidade,l(c),!0)}
        ${L(e.locacoes.taxa,l(v(o)))}
        ${L(e.locacoes.repasse,l(_(o)))}
      </dl>
    </div>
  `}function je(t,n){let r=n.imoveis.find(e=>e.id===t.imovel_id),i=n.ajustes.prefixo;if(t.modo===`editar`){let a=n.pessoas.find(e=>e.id===t.cliente_id)?.nome??``;return p`
      <p class="formulario__dica">
        ${r===void 0?``:`${y(r,i)} · ${r.titulo}`}
        ${a===``?``:p`<br />${e.locacoes.inquilino}: ${a}`}
        <br />${e.locacoes.editarDica}
      </p>
    `}return p`
    <kk-select
      name="imovel_id"
      label=${e.locacoes.imovel}
      required
      help-text=${n.imoveis.length===0?e.locacoes.semImoveis:``}
      .value=${t.imovel_id===0?``:String(t.imovel_id)}
      @kk-change=${e=>{I({imovel_id:Number(E(e))||0}),o()}}
    >
      ${n.imoveis.map(e=>p`
          <kk-option value=${String(e.id)}>${y(e,i)} · ${e.titulo}</kk-option>
        `)}
    </kk-select>

    <kk-select
      name="cliente_id"
      label=${e.locacoes.inquilino}
      .value=${String(t.cliente_id)}
      @kk-change=${e=>{I({cliente_id:Number(E(e))||0}),o()}}
    >
      <kk-option value="0">${e.locacoes.inquilinoNovo}</kk-option>
      ${n.pessoas.map(e=>p`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
    </kk-select>

    ${t.cliente_id===0?p`
          <div class="formulario__par">
            ${T(`nome`,{rotulo:e.locacoes.inquilinoNome,obrigatorio:!0,palavras:!0,valor:t.inquilino_nome,conferidos:j,aoMudar:e=>I({inquilino_nome:e})})}
            ${T(`telefone`,{rotulo:e.locacoes.inquilinoTelefone,tipo:`tel`,modo:`tel`,valor:t.inquilino_telefone,conferidos:j,aoMudar:e=>I({inquilino_telefone:e})})}
          </div>
        `:s}

    <div class="formulario__par">
      <kk-date-picker
        .valueFormatter=${m}
        name="inicio"
        label=${e.locacoes.inicio}
        required
        .value=${t.inicio}
        @kk-change=${e=>I({inicio:E(e)})}
      ></kk-date-picker>
      <kk-date-picker
        .valueFormatter=${m}
        name="fim"
        label=${e.locacoes.fim}
        required
        .value=${t.fim}
        @kk-change=${e=>I({fim:E(e)})}
      ></kk-date-picker>
    </div>
  `}function Me(t,n){let r=t.modo===`novo`;return p`
    <h3 class="formulario__secao">${e.locacoes.secaoDinheiro}</h3>
    ${r?p`
          <div class="formulario__par">
            ${T(`aluguel`,{rotulo:e.locacoes.aluguel,ajuda:e.locacoes.aluguelAjuda,modo:`decimal`,valor:t.aluguel,conferidos:j,aoMudar:e=>{I({aluguel:e}),o()}})}
            ${T(`taxa_admin_pct`,{rotulo:e.locacoes.taxaAdmin,ajuda:e.locacoes.taxaAdminAjuda,modo:`decimal`,valor:t.taxa_admin_pct,conferidos:j,aoMudar:e=>{I({taxa_admin_pct:e}),o()}})}
          </div>
        `:s}
    ${T(`dia_vencimento`,{rotulo:e.locacoes.diaVencimento,modo:`numeric`,valor:t.dia_vencimento,conferidos:j,aoMudar:e=>I({dia_vencimento:e})})}
    <kk-switch
      name="cobrar_condominio"
      ?checked=${t.cobrar_condominio}
      @kk-change=${e=>{I({cobrar_condominio:De(e)}),o()}}
    >
      ${e.locacoes.condominio}
    </kk-switch>
    <kk-switch
      name="cobrar_iptu"
      ?checked=${t.cobrar_iptu}
      @kk-change=${e=>{I({cobrar_iptu:De(e)}),o()}}
    >
      ${e.locacoes.iptu}
    </kk-switch>
    ${r?Ae(t,n):s}
  `}function Ne(t){return t.modo===`editar`?s:p`
    <h3 class="formulario__secao">${e.locacoes.secaoGarantia}</h3>
    <div class="formulario__par">
      <kk-select
        name="garantia"
        label=${e.locacoes.garantia}
        .value=${t.garantia}
        @kk-change=${e=>I({garantia:E(e)})}
      >
        ${ye.map(t=>p`<kk-option value=${t}>${e.garantias[t]}</kk-option>`)}
      </kk-select>
      ${T(`caucao`,{rotulo:e.locacoes.caucao,modo:`decimal`,valor:t.caucao,conferidos:j,aoMudar:e=>I({caucao:e})})}
    </div>
    <div class="formulario__par">
      <kk-select
        name="indice"
        label=${e.locacoes.indice}
        .value=${t.indice}
        @kk-change=${e=>I({indice:E(e)})}
      >
        ${he.map(t=>p`<kk-option value=${t}>${e.indices[t]}</kk-option>`)}
      </kk-select>
      ${T(`reajuste_meses`,{rotulo:e.locacoes.reajusteMeses,modo:`numeric`,valor:t.reajuste_meses,conferidos:j,aoMudar:e=>I({reajuste_meses:e})})}
    </div>
  `}async function Pe(e,t){if(e.cliente_id!==0){let n=t.pessoas.find(t=>t.id===e.cliente_id);return n!==void 0&&!n.papeis.includes(`inquilino`)&&await se({id:e.cliente_id,papeis:me(n,`inquilino`)}),e.cliente_id}return(await se({nome:e.inquilino_nome,telefone:e.inquilino_telefone,papeis:[`inquilino`]})).id??0}function R(e){A=e,o()}async function Fe(t,n){if(t.modo===`editar`&&t.id!==void 0)return ie(t.id,{dia_vencimento:C(t.dia_vencimento),cobrar_condominio:t.cobrar_condominio,cobrar_iptu:t.cobrar_iptu,observacoes:t.observacoes});if(t.imovel_id<=0)R(e.locacoes.semImoveis);else if(t.cliente_id===0&&t.inquilino_nome.trim()===``)R(e.locacoes.semInquilino);else if(t.inicio===``||t.fim===``||t.fim<=t.inicio)R(e.locacoes.datasInvalidas);else return ge({imovel_id:t.imovel_id,cliente_id:await Pe(t,n),inicio:t.inicio,fim:t.fim,aluguel:h(t.aluguel),dia_vencimento:C(t.dia_vencimento),taxa_admin_pct:C(t.taxa_admin_pct),cobrar_condominio:t.cobrar_condominio,cobrar_iptu:t.cobrar_iptu,garantia:t.garantia,caucao:h(t.caucao),indice:t.indice,reajuste_meses:C(t.reajuste_meses),observacoes:t.observacoes})}function Ie(t){let n=t instanceof Error?t.message:``;return n.includes(`contrato no período`)?e.locacoes.ocupadoPorContrato:n.includes(`reserva de temporada`)?e.locacoes.ocupadoPorReserva:n.includes(`vigência`)?e.locacoes.datasInvalidas:e.locacoes.naoSalvo}async function Le(t){let n=O,r=k;if(n===null||r===null)return;let i;try{i=await Fe(n,r)}catch(e){console.error(`Locação: o contrato não foi gravado.`,e),R(Ie(e));return}i!==void 0&&(O=null,l(n.modo===`novo`?e.locacoes.salvo:e.locacoes.alterado),await t(i))}function Re(t){let n=O,r=k;return n===null||r===null?p``:p`
    <kk-dialog
      open
      class="contrato-form"
      label=${n.modo===`novo`?e.locacoes.novo:e.locacoes.editar}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&N()}}
    >
      <div class="formulario">
        ${je(n,r)} ${Me(n,r)} ${Ne(n)}
        ${T(`observacoes`,{rotulo:e.locacoes.observacoes,linhas:2,valor:n.observacoes,conferidos:j,aoMudar:e=>I({observacoes:e})})}
        ${A===``?s:p`<p class="erro" role="alert">${A}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        <kk-button @click=${N}>${e.acoes.cancelar}</kk-button>
        <kk-button variant="primary" @click=${()=>void Le(t)}>
          <kk-icon slot="prefix" name="check"></kk-icon>${n.modo===`novo`?e.locacoes.novo:e.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}var z=[],B=[],V=[],H=[],U=ue;async function W(){let[e,t,n,r,i]=await Promise.all([ce(),re(),be(),ne(),le()]);z=e,B=t,V=n,H=r.filter(e=>e.origem===`locacao`),U=i}var G=new ee(`Locação`,W);u(`locacao`,()=>{G.esquecer(),N()});var K=e=>y({id:e},U.prefixo),q=e=>B.find(t=>t.id===e),J=e=>V.find(t=>t.id===e),Y=e=>J(e)?.nome??``;function X(e){let t=Number(e.args[0]);return Number.isInteger(t)&&t>0?z.find(e=>e.id===t):void 0}function Z(){return{imoveis:B.filter(e=>fe(e,`locacao`)&&!e.inativo),pessoas:V,ajustes:U}}async function ze(e){await W(),e.id!==void 0&&c(`locacao/${e.id}`),o()}async function Q(t,n,r=()=>e.locacoes.naoSalvo){try{await t()}catch(e){console.error(`Locação: a operação falhou.`,e),l(r(e),`danger`),await W(),o();return}l(n),await W(),o()}async function Be(t){let n=t.id;if(n===void 0)return;let r=x(t);r.length===0?l(e.locacoes.nadaAGerar):await S({titulo:e.locacoes.gerarTitulo,texto:e.locacoes.gerarTexto(r.length),rotuloConfirmar:e.locacoes.gerar})&&await Q(()=>te(n),e.locacoes.gerados(r.length))}async function Ve(t){let n=t.id;n!==void 0&&await S({titulo:e.locacoes.receber,texto:e.locacoes.receberTexto(t.descricao)})&&await Q(()=>we(n),e.locacoes.recebido)}async function He(t){let n=t.id;if(n===void 0)return;let r=e.indices[t.indice],o=await f(e.locacoes.reajusteTitulo,null,(t,n)=>p`
      <p class="dialogo__texto">${e.locacoes.reajusteTexto(r)}</p>
      <kk-input name="reajuste_pct" inputmode="decimal" label=${e.locacoes.reajustePct}></kk-input>
      <kk-button slot="footer" @click=${()=>t(null)}>${e.acoes.voltar}</kk-button>
      <kk-button
        slot="footer"
        variant="primary"
        @click=${()=>t(n.querySelector(`kk-input`)?.value??``)}
      >
        ${e.locacoes.reajustar}
      </kk-button>
    `,{formulario:!0});if(o===null)return;let s=C(o);o.trim()===``||!Number.isFinite(s)||s<=-100?l(e.locacoes.reajusteInvalido,`danger`):await S({titulo:`${r} ${i(s,2)}`,texto:e.locacoes.reajusteConta(a(t.aluguel),a(ve(t.aluguel,s))),rotuloConfirmar:e.locacoes.reajustar})&&await Q(()=>xe(n,s),e.locacoes.reajustado)}async function Ue(t){let n=t.id;if(n===void 0)return;let r=await f(e.locacoes.encerrar,null,(t,n)=>p`
      <p class="dialogo__texto">${e.locacoes.encerrarTexto}</p>
      <kk-input name="motivo" label=${e.locacoes.encerrarMotivo}></kk-input>
      <kk-button slot="footer" @click=${()=>t(null)}>${e.acoes.voltar}</kk-button>
      <kk-button
        slot="footer"
        variant="danger"
        @click=${()=>t(n.querySelector(`kk-input`)?.value??``)}
      >
        ${e.locacoes.encerrar}
      </kk-button>
    `,{formulario:!0});r!==null&&await Q(()=>Se(n,r),e.locacoes.encerrado)}async function We(t){let n=t.id;n!==void 0&&await Ee({titulo:e.locacoes.excluirTitulo,texto:e.locacoes.excluirTexto,rotuloConfirmar:e.acoes.excluir,variante:`danger`,operacao:()=>Te(n),feito:e.locacoes.excluido,falha:e.locacoes.comBaixa})&&(await W(),c(`locacao`))}function Ge(t){let r=[],i=x(t).length;return i>0&&r.push(e.locacoes.pendentes(i)),pe(t)&&r.push(e.locacoes.reajusteDevido),b(t)&&de(t.fim,d(),n(d(),60))&&r.push(e.locacoes.vencendo),r.length===0?s:p`${r.map(e=>p`<span class="linha__selo locacao__selo">${e}</span>`)}`}function $(t){let n=q(t.imovel_id);return p`
    <button class="linha" data-contrato=${t.id??0} @click=${()=>c(`locacao/${t.id??0}`)}>
      <kk-icon class="linha__icone" name="file-text"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${Y(t.cliente_id)} · ${K(t.imovel_id)}</span>
        <span class="linha__sub">
          ${e.locacoes.vigencia(r(t.inicio),r(t.fim))}${n===void 0?``:` · ${n.titulo}`}
        </span>
      </span>
      ${Ge(t)}
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function Ke(){if(z.length===0)return p`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="file-text"></kk-icon>
        <strong>${e.locacoes.vazio}</strong>
        <p>${e.locacoes.vazioTexto}</p>
        <kk-button variant="primary" @click=${()=>F(Z())}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${e.locacoes.novo}
        </kk-button>
      </div>
    `;let t=oe(z),n=z.filter(b),r=z.filter(e=>!b(e));return p`
    <p class="contagem" data-resumo>
      ${e.locacoes.resumoDe(t.vigentes,a(t.aluguelMensal),a(t.taxaMensal))}
    </p>
    ${n.length===0?s:p`
          <h2 class="secao">${e.locacoes.ativos}</h2>
          <div class="lista">${n.map($)}</div>
        `}
    ${r.length===0?s:p`
          <details class="locacao__encerrados">
            <summary class="secao">${e.locacoes.encerrados} (${r.length})</summary>
            <div class="lista">${r.map($)}</div>
          </details>
        `}
  `}function qe(t,n){let i=Ce(H,`locacao`,t.id??0,`mensalidade`,n);return i===void 0?e.locacoes.semLancamento:_e(i)?p`
    ${e.locacoes.lancadoVence(r(i.vencimento))}
    <kk-button size="small" @click=${()=>void Ve(i)}>
      <kk-icon slot="prefix" name="check"></kk-icon>${e.locacoes.receber}
    </kk-button>
  `:e.locacoes.recebidoEm(r(i.baixado_em))}function Je(t){let n=q(t.imovel_id),o=J(t.cliente_id),c=b(t),l=x(t).length,{encargos:u,total:d}=g(t,n),f=n!==void 0&&n.proprietario_id===void 0;return p`
    <div class="locacao">
      <p class="locacao__selos">
        <span class="linha__selo locacao__selo" data-status=${t.status}>${e.statusLocacao[t.status]}</span>
        ${Ge(t)}
      </p>
      <p class="locacao__resumo">
        ${e.locacoes.vigencia(r(t.inicio),r(t.fim))}
      </p>

      <div class="locacao__acoes">
        ${c?p`
              <kk-button variant="primary" ?disabled=${l===0} @click=${()=>void Be(t)}>
                <kk-icon slot="prefix" name="receipt"></kk-icon>
                ${l===0?e.locacoes.gerar:`${e.locacoes.gerar} (${l})`}
              </kk-button>
              <kk-button @click=${()=>void He(t)}>
                <kk-icon slot="prefix" name="trending-up"></kk-icon>${e.locacoes.reajustar}
              </kk-button>
              <kk-button @click=${()=>ke(Z(),t)}>
                <kk-icon slot="prefix" name="pencil"></kk-icon>${e.acoes.editar}
              </kk-button>
              <kk-button variant="danger" outline @click=${()=>void Ue(t)}>
                <kk-icon slot="prefix" name="x"></kk-icon>${e.locacoes.encerrar}
              </kk-button>
            `:s}
        <kk-button variant="danger" outline @click=${()=>void We(t)}>
          <kk-icon slot="prefix" name="trash"></kk-icon>${e.acoes.excluir}
        </kk-button>
      </div>

      ${f&&c?p`<p class="locacao__alerta" role="status"><kk-icon name="alert-triangle"></kk-icon>${e.locacoes.semDono}</p>`:s}

      <h2 class="secao">${e.locacoes.secaoPartes}</h2>
      <dl class="locacao__dados">
        ${D(e.locacoes.imovel,n===void 0?K(t.imovel_id):p`<a href=${`#/imoveis/${n.id??0}`}>${K(t.imovel_id)} · ${n.titulo}</a>`)}
        ${D(e.locacoes.inquilino,o?.nome??``)}
        ${D(e.locacoes.contato,Oe(o))}
        ${D(e.locacoes.encerradoEm,t.encerrado_em===void 0?``:r(t.encerrado_em))}
        ${D(e.locacoes.observacoes,t.observacoes)}
      </dl>

      <h2 class="secao">${e.locacoes.secaoDinheiro}</h2>
      <dl class="locacao__dados">
        ${D(e.locacoes.aluguel,p`<strong>${a(t.aluguel)}</strong>`)}
        ${u.map(t=>D(e.encargos[t.chave],a(t.valor)))}
        ${u.length===0?s:D(e.locacoes.mensalidade,a(d))}
        ${D(e.locacoes.diaVencimento,String(t.dia_vencimento))}
        ${D(e.locacoes.taxa,`${a(v(t))} · ${i(t.taxa_admin_pct,2)}`)}
        ${D(e.locacoes.repasse,a(_(t)))}
        ${D(e.locacoes.garantiaRotulo,t.caucao>0?`${e.garantias[t.garantia]} · ${a(t.caucao)}`:e.garantias[t.garantia])}
        ${D(e.locacoes.indiceRotulo,`${e.indices[t.indice]} · ${e.locacoes.reajusteMeses.toLowerCase()} ${t.reajuste_meses}`)}
        ${c?D(e.locacoes.proximoReajuste,r(ae(t))):s}
      </dl>

      <h2 class="secao">${e.locacoes.mensalidades}</h2>
      ${t.mensalidades.length===0?p`<p class="contagem">${e.locacoes.semMensalidades}</p>`:p`
            <dl class="locacao__dados" data-mensalidades>
              ${[...t.mensalidades].reverse().map(e=>p`
                    <dt>${e.competencia}</dt>
                    <dd>
                      <strong>${a(e.aluguel)}</strong>
                      <span class="locacao__parte">${qe(t,e.competencia)}</span>
                    </dd>
                  `)}
            </dl>
          `}

      <details class="locacao__reajustes">
        <summary class="secao">${e.locacoes.reajustes} (${t.reajustes.length})</summary>
        ${t.reajustes.length===0?p`<p class="contagem">${e.locacoes.semReajustes}</p>`:p`
              <ul>
                ${[...t.reajustes].reverse().map(t=>p`
                      <li>
                        ${e.locacoes.reajusteLinha(r(t.data),e.indices[t.indice],i(t.pct,2),a(t.de),a(t.para))}
                      </li>
                    `)}
              </ul>
            `}
      </details>

      ${t.eventos.length===0?s:p`
            <h2 class="secao">${e.locacoes.diario}</h2>
            <ol class="locacao__diario">
              ${[...t.eventos].reverse().map(e=>p`<li>${e.texto}</li>`)}
            </ol>
          `}
    </div>
  `}function Ye(){return p`
    <div class="vazio">
      <kk-icon class="vazio__icone" name="alert-triangle"></kk-icon>
      <strong>${e.locacoes.naoAchado}</strong>
      <kk-button @click=${()=>c(`locacao`)}>${e.locacoes.voltarALocacao}</kk-button>
    </div>
  `}var Xe={titulo(e){if(e.args.length===0||!G.terminou)return;let t=X(e);return t===void 0?void 0:`${Y(t.cliente_id)} · ${K(t.imovel_id)}`},voltarPara(e){return e.args.length===0?`home`:`locacao`},aoVoltar(){return M()?(N(),!0):!1},acoes(t){if(!(!G.terminou||t.args.length>0))return p`
      <kk-icon-button name="plus" label=${e.locacoes.novo} @click=${()=>F(Z())}></kk-icon-button>
    `},conteudo(e){let t=G.espera();if(t!==null)return t;let n=e.args.length===0?Ke():(()=>{let t=X(e);return t===void 0?Ye():Je(t)})();return p`${n} ${M()?Re(ze):s}`}};export{Xe as telaLocacao};