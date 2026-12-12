import{H as e,W as t,ht as n,j as r,mt as i,nt as a,pt as o,tt as s,z as c}from"./index-DMS_dTZa.js";import{D as l,E as u,Lt as d,M as ee,P as te,Q as ne,Sn as f,Tt as re,d as p,ht as ie,jt as m,k as ae,m as oe,ot as se,pn as h,r as g,u as _,vt as v,x as ce,zt as y}from"./dados-r9WBATI0.js";import{t as le}from"./chunk.UPMWBJLC-CN-IzUJW.js";import{n as ue,t as b}from"./dialogo-BQkhnses.js";import{a as de,c as x,o as S,t as fe}from"./cadastro-D-BDvkgp.js";import{a as C,c as pe,i as me,n as w,o as he,r as ge,s as _e,t as ve}from"./negocio-DTqYkRhx.js";import{a as ye,n as T,r as E,t as D}from"./campos-j7V2WXhg.js";var O=fe(`Vendas, a proposta`),{alterar:k,conferidos:A}=O,j=null;function M(e){let{ajustes:t}=e;j=e,O.abrir({imovel_id:e.imoveis.length===1?e.imoveis[0]?.id??0:0,cliente_id:0,cliente_nome:``,cliente_telefone:``,parceiro_id:0,divisao_pct:E(t.divisaoParceiroPct)||`0`,valor:``,comissao_pct:E(t.comissaoVendaPct)||`0`,comissao_de:`proprietario`,sinal:``,observacoes:``})}function N(t,n){let i=n.imoveis.find(e=>e.id===t.imovel_id);if(i===void 0)return a`<p class="formulario__dica">${r.vendas.simuleDica}</p>`;let o=f(t.valor),c={valor:o>0?o:i.preco_venda,comissao_pct:T(t.comissao_pct),divisao_pct:T(t.divisao_pct),...t.parceiro_id===0?{}:{parceiro_id:t.parceiro_id}},l=e;return a`
    <div class="simulacao" data-livre="sim" aria-live="polite">
      <dl class="simulacao__conta">
        ${C(r.vendas.valor,l(c.valor))}
        ${C(r.vendas.comissao,l(v(c)))}
        ${t.parceiro_id===0?s:C(r.vendas.parteDoParceiro,l(y(c)))}
        ${C(r.vendas.minha,l(m(c)),!0)}
      </dl>
    </div>
  `}function P(e,t){let n=t.pessoas.filter(e=>e.papeis.includes(`parceiro`));return a`
    ${ge({imoveis:t.imoveis,prefixo:t.ajustes.prefixo,atual:e.imovel_id,rotulo:r.vendas.imovel,semImoveis:r.vendas.semImoveis,aoEscolher:e=>{k({imovel_id:e}),o()}})}
    ${w({pessoas:t.pessoas,atual:e,frases:{pessoa:r.vendas.comprador,nova:r.vendas.compradorNovo,nome:r.vendas.compradorNome,telefone:r.vendas.compradorTelefone},conferidos:A,alterar:k})}

    <kk-select
      name="parceiro_id"
      ?searchable=${ye(n)}
      label=${r.vendas.parceiro}
      .value=${String(e.parceiro_id)}
      @kk-change=${e=>{let n=Number(x(e))||0,r=t.pessoas.find(e=>e.id===n)?.divisao_pct??0;k({parceiro_id:n,...r>0?{divisao_pct:E(r)}:{}}),o()}}
    >
      <kk-option value="0">${r.vendas.semParceiro}</kk-option>
      ${n.map(e=>a`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
    </kk-select>

    ${e.parceiro_id===0?s:D(`divisao_pct`,{rotulo:r.vendas.divisao,ajuda:r.vendas.divisaoAjuda,modo:`decimal`,valor:e.divisao_pct,conferidos:A,aoMudar:e=>{k({divisao_pct:e}),o()}})}
  `}function be(e,t){return a`
    <h3 class="formulario__secao">${r.vendas.secaoComissao}</h3>
    <div class="formulario__par">
      ${D(`valor`,{rotulo:r.vendas.valor,ajuda:r.vendas.valorAjuda,modo:`decimal`,valor:e.valor,conferidos:A,aoMudar:e=>{k({valor:e}),o()}})}
      ${D(`comissao_pct`,{rotulo:r.vendas.comissaoPct,modo:`decimal`,valor:e.comissao_pct,conferidos:A,aoMudar:e=>{k({comissao_pct:e}),o()}})}
    </div>
    <kk-select
      name="comissao_de"
      label=${r.vendas.comissaoDe}
      .value=${e.comissao_de}
      @kk-change=${e=>k({comissao_de:x(e)})}
    >
      ${se.map(e=>a`<kk-option value=${e}>${r.pagadores[e]}</kk-option>`)}
    </kk-select>
    ${N(e,t)}
    ${D(`sinal`,{rotulo:r.vendas.sinal,ajuda:r.vendas.sinalAjuda,modo:`decimal`,valor:e.sinal,conferidos:A,aoMudar:e=>k({sinal:e})})}
    ${D(`observacoes`,{rotulo:r.vendas.observacoes,linhas:2,valor:e.observacoes,conferidos:A,aoMudar:e=>k({observacoes:e})})}
  `}async function xe(e,t){return _({imovel_id:e.imovel_id,cliente_id:await pe(e,t.pessoas,`cliente`),...e.parceiro_id===0?{}:{parceiro_id:e.parceiro_id},divisao_pct:T(e.divisao_pct),valor:f(e.valor),comissao_pct:T(e.comissao_pct),comissao_de:e.comissao_de,sinal:f(e.sinal),observacoes:e.observacoes})}function Se(e){return(e instanceof Error?e.message:``).includes(`valor inválido`)?r.vendas.valorInvalido:``}async function Ce(e,t,n){if(e.imovel_id<=0)return O.recusar(r.vendas.semImoveis);if(e.cliente_id===0&&e.cliente_nome.trim()===``)return O.recusar(r.vendas.semComprador);await O.gravar({operacao:()=>xe(e,t),feito:r.vendas.salva,recusa:Se,falha:r.vendas.naoSalva,depois:n})}function we(e){let t=j;return t===null?s:O.desenhar(n=>({classe:`venda-form`,titulo:r.vendas.nova,salvar:n=>Ce(n,t,e),rotuloSalvar:r.vendas.nova,corpo:a`
      ${P(n,t)} ${be(n,t)}
    `}))}var F=[],I=[],L=[],R=[],z=ne;async function B(){let[e,t,n,r,i]=await Promise.all([ee(),u(),ae(),l(),te()]);F=e,I=t,L=n,R=r.filter(e=>e.origem===`venda`),z=i}var V=new le(`Vendas`,B);i(`vendas`,()=>{V.esquecer(),O.esquecer()});var H=e=>ie({id:e},z.prefixo),U=e=>I.find(t=>t.id===e),W=e=>L.find(t=>t.id===e),G=e=>W(e)?.nome??``;function K(e){let t=Number(e.args[0]);return Number.isInteger(t)&&t>0?F.find(e=>e.id===t):void 0}function q(){return{imoveis:I.filter(e=>re(e,`venda`)&&!e.inativo),pessoas:L,ajustes:z}}async function Te(e){await B(),e.id!==void 0&&n(`vendas/${e.id}`)}var J=ve({nome:`Vendas`,recarregar:B,falha:()=>r.vendas.naoAvancou});async function Ee(e){let t=e.id;t!==void 0&&await b({titulo:r.vendas.aceitar,texto:r.vendas.aceitarTexto,rotuloConfirmar:r.vendas.aceitar})&&await J(()=>p(t,`aceita`),r.vendas.aceitada)}function De(e){let t=e instanceof Error?e.message:``;return t.includes(`comissão zerada`)?r.vendas.semComissao:t.includes(`sem quem pague`)?r.vendas.semQuemPague:``}async function Oe(t){let n=t.id;if(n===void 0)return;let i=t.parceiro_id===void 0?``:G(t.parceiro_id);await b({titulo:r.vendas.escriturarTitulo,texto:r.vendas.escriturarTexto(e(v(t)),i!==``&&y(t)>0?i:``),rotuloConfirmar:r.vendas.escriturar})&&await J(()=>oe(n),r.vendas.escriturada,{recusa:De})}async function ke(e){let t=e.id;if(t===void 0)return;let n=await _e({titulo:r.vendas.perder,texto:r.vendas.perderTexto,motivo:r.vendas.perderMotivo});n!==null&&await J(()=>p(t,`perdida`,n),r.vendas.perdida)}async function Ae(e){let t=e.id;t!==void 0&&await J(()=>p(t,`proposta`),r.vendas.reaberta)}async function je(e){let t=e.id;t!==void 0&&await b({titulo:r.vendas.receber,texto:r.vendas.receberTexto(e.descricao)})&&await J(()=>g(t),r.vendas.recebido)}async function Me(e){let t=e.id;t!==void 0&&await ue({titulo:r.vendas.excluirTitulo,texto:r.vendas.excluirTexto,rotuloConfirmar:r.acoes.excluir,variante:`danger`,operacao:()=>ce(t),feito:r.vendas.excluida,falha:r.vendas.comBaixa})&&(await B(),n(`vendas`))}function Y(e){return a`
    <span class="linha__selo vendas__selo" data-status=${e.status}>${r.statusVenda[e.status]}</span>
  `}function X(t){let r=U(t.imovel_id);return a`
    <button class="linha" data-venda=${t.id??0} @click=${()=>n(`vendas/${t.id??0}`)}>
      <kk-icon class="linha__icone" name="key"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${G(t.cliente_id)} · ${H(t.imovel_id)}</span>
        <span class="linha__sub">${e(t.valor)}${r===void 0?``:` · ${r.titulo}`}</span>
      </span>
      ${Y(t)}
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function Z(e,t){return t.length===0?s:a`
    <h2 class="secao">${e}</h2>
    <div class="lista">${t.map(X)}</div>
  `}function Ne(){if(F.length===0)return a`
      <kk-empty-state icon="key" heading=${r.vendas.vazio}>
        ${r.vendas.vazioTexto}
        <kk-button slot="action" variant="primary" @click=${()=>M(q())}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${r.vendas.nova}
        </kk-button>
      </kk-empty-state>
    `;let t=d(F),n=F.filter(e=>e.status===`proposta`||e.status===`aceita`),i=F.filter(e=>e.status===`escriturada`),o=F.filter(e=>e.status===`perdida`);return a`
    <p class="contagem" data-resumo>
      ${r.vendas.resumo(t.negociando,e(t.emNegociacao),e(t.comissaoNaMesa))}
    </p>
    ${t.escrituradas===0?s:a`<p class="contagem">${r.vendas.noAno(e(t.minhaComissaoNoAno))}</p>`}
    ${Z(r.vendas.naMesa,n)} ${Z(r.vendas.escrituradas,i)}
    ${o.length===0?s:a`
          <details class="vendas__perdidas">
            <summary class="secao">${r.vendas.perdidas} (${o.length})</summary>
            <div class="lista">${o.map(X)}</div>
          </details>
        `}
  `}function Q(e,t,n,i){return he({rotulo:e,valor:t,lancado:h(R,`venda`,i.id??0,n),pagar:n===`parceiro`,oque:n,classe:`vendas__parte`,frases:r.vendas,aoBaixar:e=>void je(e)})}var $=[`proposta`,`aceita`,`escriturada`];function Pe(e){return a`
    <kk-stepper
      label=${r.vendas.caminho}
      .steps=${$.map(e=>({label:r.statusVenda[e]}))}
      current=${e===`escriturada`?$.length:$.indexOf(e)}
    ></kk-stepper>
  `}function Fe(n){let i=U(n.imovel_id),o=W(n.cliente_id),l=n.parceiro_id===void 0?void 0:W(n.parceiro_id),u=n.status===`proposta`||n.status===`aceita`,d=u&&n.comissao_de===`proprietario`&&i!==void 0&&i.proprietario_id===void 0;return a`
    <div class="vendas">
      <p class="vendas__selos">${Y(n)}</p>
      <p class="vendas__resumo">${e(n.valor)}</p>
      ${n.status===`perdida`?s:Pe(n.status)}

      <div class="vendas__acoes">
        ${n.status===`proposta`?a`
              <kk-button name="aceitar" variant="primary" @click=${()=>void Ee(n)}>
                <kk-icon slot="prefix" name="check"></kk-icon>${r.vendas.aceitar}
              </kk-button>
            `:s}
        ${u?a`
              <kk-button name="escriturar" variant=${n.status===`aceita`?`primary`:`default`} @click=${()=>void Oe(n)}>
                <kk-icon slot="prefix" name="file-certificate"></kk-icon>${r.vendas.escriturar}
              </kk-button>
              <kk-button variant="danger" outline @click=${()=>void ke(n)}>
                <kk-icon slot="prefix" name="x"></kk-icon>${r.vendas.perder}
              </kk-button>
            `:s}
        ${n.status===`perdida`?a`
              <kk-button @click=${()=>void Ae(n)}>
                <kk-icon slot="prefix" name="refresh"></kk-icon>${r.vendas.reabrir}
              </kk-button>
            `:s}
        <kk-button variant="danger" outline @click=${()=>void Me(n)}>
          <kk-icon slot="prefix" name="trash"></kk-icon>${r.acoes.excluir}
        </kk-button>
      </div>

      ${d?a`<p class="vendas__alerta" role="status"><kk-icon name="alert-triangle"></kk-icon>${r.vendas.semDono}</p>`:s}

      <h2 class="secao">${r.vendas.secaoProposta}</h2>
      <dl class="vendas__dados">
        ${S(r.vendas.imovel,i===void 0?H(n.imovel_id):a`<a href=${`#/imoveis/${i.id??0}`}>${H(n.imovel_id)} · ${i.titulo}</a>`)}
        ${S(r.vendas.comprador,o?.nome??``)}
        ${S(r.vendas.contato,de(o))}
        ${S(r.vendas.parceiro,l===void 0?``:`${l.nome} · ${t(n.divisao_pct,2)}`)}
        ${S(r.vendas.sinal,n.sinal===0?``:e(n.sinal))}
        ${S(r.vendas.escrituradaEm,n.escriturada_em===void 0?``:c(n.escriturada_em))}
        ${S(r.vendas.motivo,n.motivo_perda)}
        ${S(r.vendas.observacoes,n.observacoes)}
      </dl>

      <h2 class="secao">${r.vendas.secaoDinheiro}</h2>
      <dl class="vendas__dados">
        ${S(r.vendas.valor,e(n.valor))}
        ${S(r.vendas.comissaoPct,t(n.comissao_pct,2))}
        ${S(r.vendas.quemPaga,r.pagadores[n.comissao_de])}
        ${n.status===`perdida`?s:Q(r.vendas.comissao,v(n),`comissao`,n)}
        ${n.parceiro_id===void 0||n.status===`perdida`?s:Q(r.vendas.parteDoParceiro,y(n),`parceiro`,n)}
        ${n.status===`perdida`?s:S(r.vendas.minha,a`<strong>${e(m(n))}</strong>`)}
      </dl>

      ${n.eventos.length===0?s:a`
            <h2 class="secao">${r.vendas.diario}</h2>
            <ol class="vendas__diario">
              ${[...n.eventos].reverse().map(e=>a`<li>${e.texto}</li>`)}
            </ol>
          `}
    </div>
  `}var Ie={titulo(e){if(e.args.length===0||!V.terminou)return;let t=K(e);return t===void 0?void 0:`${G(t.cliente_id)} · ${H(t.imovel_id)}`},voltarPara(e){return e.args.length===0?`home`:`vendas`},aoVoltar:()=>O.aoVoltar(),acoes(e){if(!(!V.terminou||e.args.length>0))return a`
      <kk-icon-button name="plus" label=${r.vendas.nova} @click=${()=>M(q())}></kk-icon-button>
    `},conteudo(e){let t=V.espera();if(t!==null)return t;let n=e.args.length===0?Ne():(()=>{let t=K(e);return t===void 0?me(r.vendas.naoAchada,r.vendas.voltarAVendas,`vendas`):Fe(t)})();return a`${n} ${we(Te)}`}};export{Ie as telaVendas};