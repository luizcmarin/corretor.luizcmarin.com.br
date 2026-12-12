import{$ as e,B as t,H as n,J as r,L as i,W as a,h as o,ht as s,j as c,lt as l,mt as u,nt as d,pt as f,tt as p,z as m}from"./index-DMS_dTZa.js";import{At as h,C as ee,D as g,E as te,G as ne,Gt as _,Ht as re,It as ie,O as ae,P as oe,Q as se,Qt as v,Sn as y,St as ce,Tt as le,Ut as ue,at as de,c as fe,fn as pe,ft as b,ht as x,it as me,k as he,n as ge,p as _e,pn as ve,r as ye,v as be,wt as S,yt as C}from"./dados-r9WBATI0.js";import{t as xe}from"./chunk.UPMWBJLC-CN-IzUJW.js";import"./dialogo-QygtR8ZD.js";import{n as w,r as T,t as E}from"./campos-j7V2WXhg.js";import{n as Se,t as D}from"./dialogo-BQkhnses.js";import{a as Ce,c as O,o as k,s as A,t as we}from"./cadastro-D-BDvkgp.js";import{a as j,c as Te,i as Ee,n as De,r as Oe,s as ke,t as Ae}from"./negocio-DTqYkRhx.js";var M=we(`Locação, o contrato`),{alterar:N,conferidos:P}=M,F=null;function I(e){let{ajustes:t}=e;F=e,M.abrir({modo:`novo`,imovel_id:e.imoveis.length===1?e.imoveis[0]?.id??0:0,cliente_id:0,cliente_nome:``,cliente_telefone:``,inicio:``,fim:``,aluguel:``,dia_vencimento:`5`,taxa_admin_pct:T(t.taxaAdminPct)||`0`,cobrar_condominio:!1,cobrar_iptu:!1,garantia:`nenhuma`,caucao:``,indice:`IGPM`,reajuste_meses:`12`,observacoes:``})}function je(e,t){F=e,M.abrir({modo:`editar`,...t.id===void 0?{}:{id:t.id},imovel_id:t.imovel_id,cliente_id:t.cliente_id,cliente_nome:``,cliente_telefone:``,inicio:t.inicio,fim:t.fim,aluguel:i(t.aluguel),dia_vencimento:T(t.dia_vencimento),taxa_admin_pct:T(t.taxa_admin_pct)||`0`,cobrar_condominio:t.cobrar_condominio,cobrar_iptu:t.cobrar_iptu,garantia:t.garantia,caucao:t.caucao===0?``:i(t.caucao),indice:t.indice,reajuste_meses:T(t.reajuste_meses),observacoes:t.observacoes})}function Me(e,t){let r=t.imoveis.find(t=>t.id===e.imovel_id);if(r===void 0)return d`<p class="formulario__dica">${c.locacoes.aluguelAjuda}</p>`;let i=y(e.aluguel),a={aluguel:i>0?i:r.aluguel_mensal,taxa_admin_pct:w(e.taxa_admin_pct),cobrar_condominio:e.cobrar_condominio,cobrar_iptu:e.cobrar_iptu},{encargos:o,total:s}=h(a,r),l=n;return d`
    <div class="simulacao" data-livre="sim" aria-live="polite">
      <dl class="simulacao__conta">
        ${j(c.locacoes.aluguel,l(a.aluguel))}
        ${o.map(e=>j(c.encargos[e.chave],l(e.valor)))}
        ${j(c.locacoes.mensalidade,l(s),!0)}
        ${j(c.locacoes.taxa,l(v(a)))}
        ${j(c.locacoes.repasse,l(_(a)))}
      </dl>
    </div>
  `}function L(e,n){let r=n.imoveis.find(t=>t.id===e.imovel_id),i=n.ajustes.prefixo;if(e.modo===`editar`){let t=n.pessoas.find(t=>t.id===e.cliente_id)?.nome??``;return d`
      <p class="formulario__dica">
        ${r===void 0?``:`${x(r,i)} · ${r.titulo}`}
        ${t===``?``:d`<br />${c.locacoes.inquilino}: ${t}`}
        <br />${c.locacoes.editarDica}
      </p>
    `}return d`
    ${Oe({imoveis:n.imoveis,prefixo:n.ajustes.prefixo,atual:e.imovel_id,rotulo:c.locacoes.imovel,semImoveis:c.locacoes.semImoveis,aoEscolher:e=>{N({imovel_id:e}),f()}})}
    ${De({pessoas:n.pessoas,atual:e,frases:{pessoa:c.locacoes.inquilino,nova:c.locacoes.inquilinoNovo,nome:c.locacoes.inquilinoNome,telefone:c.locacoes.inquilinoTelefone},conferidos:P,alterar:N})}

    <div class="formulario__par">
      <kk-date-picker
        .valueFormatter=${t}
        name="inicio"
        label=${c.locacoes.inicio}
        required
        .value=${e.inicio}
        @kk-change=${e=>N({inicio:O(e)})}
      ></kk-date-picker>
      <kk-date-picker
        .valueFormatter=${t}
        name="fim"
        label=${c.locacoes.fim}
        required
        .value=${e.fim}
        @kk-change=${e=>N({fim:O(e)})}
      ></kk-date-picker>
    </div>
  `}function Ne(e,t){let n=e.modo===`novo`;return d`
    <h3 class="formulario__secao">${c.locacoes.secaoDinheiro}</h3>
    ${n?d`
          <div class="formulario__par">
            ${E(`aluguel`,{rotulo:c.locacoes.aluguel,ajuda:c.locacoes.aluguelAjuda,modo:`decimal`,valor:e.aluguel,conferidos:P,aoMudar:e=>{N({aluguel:e}),f()}})}
            ${E(`taxa_admin_pct`,{rotulo:c.locacoes.taxaAdmin,ajuda:c.locacoes.taxaAdminAjuda,modo:`decimal`,valor:e.taxa_admin_pct,conferidos:P,aoMudar:e=>{N({taxa_admin_pct:e}),f()}})}
          </div>
        `:p}
    ${E(`dia_vencimento`,{rotulo:c.locacoes.diaVencimento,modo:`numeric`,valor:e.dia_vencimento,conferidos:P,aoMudar:e=>N({dia_vencimento:e})})}
    <kk-switch
      name="cobrar_condominio"
      ?checked=${e.cobrar_condominio}
      @kk-change=${e=>{N({cobrar_condominio:A(e)}),f()}}
    >
      ${c.locacoes.condominio}
    </kk-switch>
    <kk-switch
      name="cobrar_iptu"
      ?checked=${e.cobrar_iptu}
      @kk-change=${e=>{N({cobrar_iptu:A(e)}),f()}}
    >
      ${c.locacoes.iptu}
    </kk-switch>
    ${n?Me(e,t):p}
  `}function Pe(e){return e.modo===`editar`?p:d`
    <h3 class="formulario__secao">${c.locacoes.secaoGarantia}</h3>
    <div class="formulario__par">
      <kk-select
        name="garantia"
        label=${c.locacoes.garantia}
        .value=${e.garantia}
        @kk-change=${e=>N({garantia:O(e)})}
      >
        ${me.map(e=>d`<kk-option value=${e}>${c.garantias[e]}</kk-option>`)}
      </kk-select>
      ${E(`caucao`,{rotulo:c.locacoes.caucao,modo:`decimal`,valor:e.caucao,conferidos:P,aoMudar:e=>N({caucao:e})})}
    </div>
    <div class="formulario__par">
      <kk-select
        name="indice"
        label=${c.locacoes.indice}
        .value=${e.indice}
        @kk-change=${e=>N({indice:O(e)})}
      >
        ${de.map(e=>d`<kk-option value=${e}>${c.indices[e]}</kk-option>`)}
      </kk-select>
      ${E(`reajuste_meses`,{rotulo:c.locacoes.reajusteMeses,modo:`numeric`,valor:e.reajuste_meses,conferidos:P,aoMudar:e=>N({reajuste_meses:e})})}
    </div>
  `}function Fe(e){return e.modo===`editar`?``:e.imovel_id<=0?c.locacoes.semImoveis:e.cliente_id===0&&e.cliente_nome.trim()===``?c.locacoes.semInquilino:e.inicio===``||e.fim===``||e.fim<=e.inicio?c.locacoes.datasInvalidas:``}async function Ie(e,t){return e.modo===`editar`&&e.id!==void 0?ne(e.id,{dia_vencimento:w(e.dia_vencimento),cobrar_condominio:e.cobrar_condominio,cobrar_iptu:e.cobrar_iptu,observacoes:e.observacoes}):fe({imovel_id:e.imovel_id,cliente_id:await Te(e,t.pessoas,`inquilino`),inicio:e.inicio,fim:e.fim,aluguel:y(e.aluguel),dia_vencimento:w(e.dia_vencimento),taxa_admin_pct:w(e.taxa_admin_pct),cobrar_condominio:e.cobrar_condominio,cobrar_iptu:e.cobrar_iptu,garantia:e.garantia,caucao:y(e.caucao),indice:e.indice,reajuste_meses:w(e.reajuste_meses),observacoes:e.observacoes})}function Le(e){let t=e instanceof Error?e.message:``;return t.includes(`contrato no período`)?c.locacoes.ocupadoPorContrato:t.includes(`reserva de temporada`)?c.locacoes.ocupadoPorReserva:t.includes(`vigência`)?c.locacoes.datasInvalidas:``}async function Re(e,t,n){let r=Fe(e);if(r!==``)return M.recusar(r);await M.gravar({operacao:()=>Ie(e,t),feito:e.modo===`novo`?c.locacoes.salvo:c.locacoes.alterado,recusa:Le,falha:c.locacoes.naoSalvo,depois:n})}function ze(e){let t=F;return t===null?p:M.desenhar(n=>({classe:`contrato-form`,titulo:n.modo===`novo`?c.locacoes.novo:c.locacoes.editar,salvar:n=>Re(n,t,e),rotuloSalvar:n.modo===`novo`?c.locacoes.novo:c.acoes.salvar,corpo:d`
      ${L(n,t)} ${Ne(n,t)} ${Pe(n)}
      ${E(`observacoes`,{rotulo:c.locacoes.observacoes,linhas:2,valor:n.observacoes,conferidos:P,aoMudar:e=>N({observacoes:e})})}
    `}))}var R=[],z=[],B=[],V=[],H=se;async function U(){let[e,t,n,r,i]=await Promise.all([ae(),te(),he(),g(),oe()]);R=e,z=t,B=n,V=r.filter(e=>e.origem===`locacao`),H=i}var W=new xe(`Locação`,U);u(`locacao`,()=>{W.esquecer(),M.esquecer()});var G=e=>x({id:e},H.prefixo),K=e=>z.find(t=>t.id===e),q=e=>B.find(t=>t.id===e),J=e=>q(e)?.nome??``;function Y(e){let t=Number(e.args[0]);return Number.isInteger(t)&&t>0?R.find(e=>e.id===t):void 0}function X(){return{imoveis:z.filter(e=>le(e,`locacao`)&&!e.inativo),pessoas:B,ajustes:H}}async function Be(e){await U(),e.id!==void 0&&s(`locacao/${e.id}`)}var Z=Ae({nome:`Locação`,recarregar:U,falha:()=>c.locacoes.naoSalvo});async function Ve(e){let t=e.id;if(t===void 0)return;let n=C(e);n.length===0?o(c.locacoes.nadaAGerar):await D({titulo:c.locacoes.gerarTitulo,texto:c.locacoes.gerarTexto(n.length),rotuloConfirmar:c.locacoes.gerar})&&await Z(()=>ee(t),c.locacoes.gerados(n.length))}async function He(e){let t=e.id;t!==void 0&&await D({titulo:c.locacoes.receber,texto:c.locacoes.receberTexto(e.descricao)})&&await Z(()=>ye(t),c.locacoes.recebido)}async function Ue(e){let t=e.id;if(t===void 0)return;let r=c.indices[e.indice],i=await l(c.locacoes.reajusteTitulo,null,(e,t)=>d`
      <p class="dialogo__texto">${c.locacoes.reajusteTexto(r)}</p>
      <kk-input name="reajuste_pct" inputmode="decimal" label=${c.locacoes.reajustePct}></kk-input>
      <kk-button slot="footer" @click=${()=>e(null)}>${c.acoes.voltar}</kk-button>
      <kk-button
        slot="footer"
        variant="primary"
        @click=${()=>e(t.querySelector(`kk-input`)?.value??``)}
      >
        ${c.locacoes.reajustar}
      </kk-button>
    `,{formulario:!0});if(i===null)return;let s=w(i);i.trim()===``||!Number.isFinite(s)||s<=-100?o(c.locacoes.reajusteInvalido,`danger`):await D({titulo:`${r} ${a(s,2)}`,texto:c.locacoes.reajusteConta(n(e.aluguel),n(b(e.aluguel,s))),rotuloConfirmar:c.locacoes.reajustar})&&await Z(()=>ge(t,s),c.locacoes.reajustado)}async function We(e){let t=e.id;if(t===void 0)return;let n=await ke({titulo:c.locacoes.encerrar,texto:c.locacoes.encerrarTexto,motivo:c.locacoes.encerrarMotivo});n!==null&&await Z(()=>_e(t,n),c.locacoes.encerrado)}async function Ge(e){let t=e.id;t!==void 0&&await Se({titulo:c.locacoes.excluirTitulo,texto:c.locacoes.excluirTexto,rotuloConfirmar:c.acoes.excluir,variante:`danger`,operacao:()=>be(t),feito:c.locacoes.excluido,falha:c.locacoes.comBaixa})&&(await U(),s(`locacao`))}function Q(t){let n=[],i=C(t).length;return i>0&&n.push(c.locacoes.pendentes(i)),ue(t)&&n.push(c.locacoes.reajusteDevido),S(t)&&ce(t.fim,r(),e(r(),60))&&n.push(c.locacoes.vencendo),n.length===0?p:d`${n.map(e=>d`<span class="linha__selo locacao__selo">${e}</span>`)}`}function $(e){let t=K(e.imovel_id);return d`
    <button class="linha" data-contrato=${e.id??0} @click=${()=>s(`locacao/${e.id??0}`)}>
      <kk-icon class="linha__icone" name="file-text"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${J(e.cliente_id)} · ${G(e.imovel_id)}</span>
        <span class="linha__sub">
          ${c.locacoes.vigencia(m(e.inicio),m(e.fim))}${t===void 0?``:` · ${t.titulo}`}
        </span>
      </span>
      ${Q(e)}
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function Ke(){if(R.length===0)return d`
      <kk-empty-state icon="file-text" heading=${c.locacoes.vazio}>
        ${c.locacoes.vazioTexto}
        <kk-button slot="action" variant="primary" @click=${()=>I(X())}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${c.locacoes.novo}
        </kk-button>
      </kk-empty-state>
    `;let e=ie(R),t=R.filter(S),r=R.filter(e=>!S(e));return d`
    <p class="contagem" data-resumo>
      ${c.locacoes.resumoDe(e.vigentes,n(e.aluguelMensal),n(e.taxaMensal))}
    </p>
    ${t.length===0?p:d`
          <h2 class="secao">${c.locacoes.ativos}</h2>
          <div class="lista">${t.map($)}</div>
        `}
    ${r.length===0?p:d`
          <details class="locacao__encerrados">
            <summary class="secao">${c.locacoes.encerrados} (${r.length})</summary>
            <div class="lista">${r.map($)}</div>
          </details>
        `}
  `}function qe(e,t){let n=ve(V,`locacao`,e.id??0,`mensalidade`,t);return n===void 0?c.locacoes.semLancamento:pe(n)?d`
    ${c.locacoes.lancadoVence(m(n.vencimento))}
    <kk-button size="small" @click=${()=>void He(n)}>
      <kk-icon slot="prefix" name="check"></kk-icon>${c.locacoes.receber}
    </kk-button>
  `:c.locacoes.recebidoEm(m(n.baixado_em))}function Je(e){let t=K(e.imovel_id),r=q(e.cliente_id),i=S(e),o=C(e).length,{encargos:s,total:l}=h(e,t),u=t!==void 0&&t.proprietario_id===void 0;return d`
    <div class="locacao">
      <p class="locacao__selos">
        <span class="linha__selo locacao__selo" data-status=${e.status}>${c.statusLocacao[e.status]}</span>
        ${Q(e)}
      </p>
      <p class="locacao__resumo">
        ${c.locacoes.vigencia(m(e.inicio),m(e.fim))}
      </p>

      <div class="locacao__acoes">
        ${i?d`
              <kk-button variant="primary" ?disabled=${o===0} @click=${()=>void Ve(e)}>
                <kk-icon slot="prefix" name="receipt"></kk-icon>
                ${o===0?c.locacoes.gerar:`${c.locacoes.gerar} (${o})`}
              </kk-button>
              <kk-button @click=${()=>void Ue(e)}>
                <kk-icon slot="prefix" name="trending-up"></kk-icon>${c.locacoes.reajustar}
              </kk-button>
              <kk-button @click=${()=>je(X(),e)}>
                <kk-icon slot="prefix" name="pencil"></kk-icon>${c.acoes.editar}
              </kk-button>
              <kk-button variant="danger" outline @click=${()=>void We(e)}>
                <kk-icon slot="prefix" name="x"></kk-icon>${c.locacoes.encerrar}
              </kk-button>
            `:p}
        <kk-button variant="danger" outline @click=${()=>void Ge(e)}>
          <kk-icon slot="prefix" name="trash"></kk-icon>${c.acoes.excluir}
        </kk-button>
      </div>

      ${u&&i?d`<p class="locacao__alerta" role="status"><kk-icon name="alert-triangle"></kk-icon>${c.locacoes.semDono}</p>`:p}

      <h2 class="secao">${c.locacoes.secaoPartes}</h2>
      <dl class="locacao__dados">
        ${k(c.locacoes.imovel,t===void 0?G(e.imovel_id):d`<a href=${`#/imoveis/${t.id??0}`}>${G(e.imovel_id)} · ${t.titulo}</a>`)}
        ${k(c.locacoes.inquilino,r?.nome??``)}
        ${k(c.locacoes.contato,Ce(r))}
        ${k(c.locacoes.encerradoEm,e.encerrado_em===void 0?``:m(e.encerrado_em))}
        ${k(c.locacoes.observacoes,e.observacoes)}
      </dl>

      <h2 class="secao">${c.locacoes.secaoDinheiro}</h2>
      <dl class="locacao__dados">
        ${k(c.locacoes.aluguel,d`<strong>${n(e.aluguel)}</strong>`)}
        ${s.map(e=>k(c.encargos[e.chave],n(e.valor)))}
        ${s.length===0?p:k(c.locacoes.mensalidade,n(l))}
        ${k(c.locacoes.diaVencimento,String(e.dia_vencimento))}
        ${k(c.locacoes.taxa,`${n(v(e))} · ${a(e.taxa_admin_pct,2)}`)}
        ${k(c.locacoes.repasse,n(_(e)))}
        ${k(c.locacoes.garantiaRotulo,e.caucao>0?`${c.garantias[e.garantia]} · ${n(e.caucao)}`:c.garantias[e.garantia])}
        ${k(c.locacoes.indiceRotulo,`${c.indices[e.indice]} · ${c.locacoes.reajusteMeses.toLowerCase()} ${e.reajuste_meses}`)}
        ${i?k(c.locacoes.proximoReajuste,m(re(e))):p}
      </dl>

      <h2 class="secao">${c.locacoes.mensalidades}</h2>
      ${e.mensalidades.length===0?d`<p class="contagem">${c.locacoes.semMensalidades}</p>`:d`
            <dl class="locacao__dados" data-mensalidades>
              ${[...e.mensalidades].reverse().map(t=>d`
                    <dt>${t.competencia}</dt>
                    <dd>
                      <strong>${n(t.aluguel)}</strong>
                      <span class="locacao__parte">${qe(e,t.competencia)}</span>
                    </dd>
                  `)}
            </dl>
          `}

      <details class="locacao__reajustes">
        <summary class="secao">${c.locacoes.reajustes} (${e.reajustes.length})</summary>
        ${e.reajustes.length===0?d`<p class="contagem">${c.locacoes.semReajustes}</p>`:d`
              <ul>
                ${[...e.reajustes].reverse().map(e=>d`
                      <li>
                        ${c.locacoes.reajusteLinha(m(e.data),c.indices[e.indice],a(e.pct,2),n(e.de),n(e.para))}
                      </li>
                    `)}
              </ul>
            `}
      </details>

      ${e.eventos.length===0?p:d`
            <h2 class="secao">${c.locacoes.diario}</h2>
            <ol class="locacao__diario">
              ${[...e.eventos].reverse().map(e=>d`<li>${e.texto}</li>`)}
            </ol>
          `}
    </div>
  `}var Ye={titulo(e){if(e.args.length===0||!W.terminou)return;let t=Y(e);return t===void 0?void 0:`${J(t.cliente_id)} · ${G(t.imovel_id)}`},voltarPara(e){return e.args.length===0?`home`:`locacao`},aoVoltar:()=>M.aoVoltar(),acoes(e){if(!(!W.terminou||e.args.length>0))return d`
      <kk-icon-button name="plus" label=${c.locacoes.novo} @click=${()=>I(X())}></kk-icon-button>
    `},conteudo(e){let t=W.espera();if(t!==null)return t;let n=e.args.length===0?Ke():(()=>{let t=Y(e);return t===void 0?Ee(c.locacoes.naoAchado,c.locacoes.voltarALocacao,`locacao`):Je(t)})();return d`${n} ${ze(Be)}`}};export{Ye as telaLocacao};