import{A as e,R as t,U as n,V as r,dt as i,et as a,ht as o,m as s,mt as c,st as l,tt as u}from"./index-BzhAS1Z3.js";import{t as d}from"./dinheiro-Dqsv8I51.js";import{t as ee}from"./chunk.UPMWBJLC-D9ubzPg5.js";import{D as te,E as ne,K as f,Lt as re,M as ie,P as ae,Q as oe,Tt as se,an as ce,d as p,fn as le,ht as m,jt as h,k as ue,m as de,ot as fe,pn as pe,r as me,u as he,vt as g,x as ge,zt as _}from"./dados-D4uE4RIf.js";import{n as _e,t as v}from"./dialogo-dvkNtwiS.js";import{i as y,n as b,t as ve}from"./ficha-h4iwbQjg.js";import{n as x,r as S,t as C}from"./campos-Ja55mrpf.js";var w=null,T=null,E=``,D=new Set;function O(){return w!==null}function k(){w=null,E=``,i()}function A(e){let{ajustes:t}=e;T=e,w={imovel_id:e.imoveis.length===1?e.imoveis[0]?.id??0:0,cliente_id:0,comprador_nome:``,comprador_telefone:``,parceiro_id:0,divisao_pct:S(t.divisaoParceiroPct)||`0`,valor:``,comissao_pct:S(t.comissaoVendaPct)||`0`,comissao_de:`proprietario`,sinal:``,observacoes:``},E=``,D.clear(),i()}function j(e){w!==null&&(w={...w,...e})}function M(e,t,n=!1){return u`
    <dt>${e}</dt>
    <dd>${n?u`<strong>${t}</strong>`:t}</dd>
  `}function ye(t,n){let i=n.imoveis.find(e=>e.id===t.imovel_id);if(i===void 0)return u`<p class="formulario__dica">${e.vendas.simuleDica}</p>`;let o=d(t.valor),s={valor:o>0?o:i.preco_venda,comissao_pct:x(t.comissao_pct),divisao_pct:x(t.divisao_pct),...t.parceiro_id===0?{}:{parceiro_id:t.parceiro_id}},c=r;return u`
    <div class="simulacao" data-livre="sim" aria-live="polite">
      <dl class="simulacao__conta">
        ${M(e.vendas.valor,c(s.valor))}
        ${M(e.vendas.comissao,c(g(s)))}
        ${t.parceiro_id===0?a:M(e.vendas.parteDoParceiro,c(_(s)))}
        ${M(e.vendas.minha,c(h(s)),!0)}
      </dl>
    </div>
  `}function be(t,n){let r=n.ajustes.prefixo,o=n.pessoas.filter(e=>e.papeis.includes(`parceiro`));return u`
    <kk-select
      name="imovel_id"
      label=${e.vendas.imovel}
      required
      help-text=${n.imoveis.length===0?e.vendas.semImoveis:``}
      .value=${t.imovel_id===0?``:String(t.imovel_id)}
      @kk-change=${e=>{j({imovel_id:Number(y(e))||0}),i()}}
    >
      ${n.imoveis.map(e=>u`
          <kk-option value=${String(e.id)}>${m(e,r)} · ${e.titulo}</kk-option>
        `)}
    </kk-select>

    <kk-select
      name="cliente_id"
      label=${e.vendas.comprador}
      .value=${String(t.cliente_id)}
      @kk-change=${e=>{j({cliente_id:Number(y(e))||0}),i()}}
    >
      <kk-option value="0">${e.vendas.compradorNovo}</kk-option>
      ${n.pessoas.map(e=>u`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
    </kk-select>

    ${t.cliente_id===0?u`
          <div class="formulario__par">
            ${C(`nome`,{rotulo:e.vendas.compradorNome,obrigatorio:!0,palavras:!0,valor:t.comprador_nome,conferidos:D,aoMudar:e=>j({comprador_nome:e})})}
            ${C(`telefone`,{rotulo:e.vendas.compradorTelefone,tipo:`tel`,modo:`tel`,valor:t.comprador_telefone,conferidos:D,aoMudar:e=>j({comprador_telefone:e})})}
          </div>
        `:a}

    <kk-select
      name="parceiro_id"
      label=${e.vendas.parceiro}
      .value=${String(t.parceiro_id)}
      @kk-change=${e=>{let t=Number(y(e))||0,r=n.pessoas.find(e=>e.id===t)?.divisao_pct??0;j({parceiro_id:t,...r>0?{divisao_pct:S(r)}:{}}),i()}}
    >
      <kk-option value="0">${e.vendas.semParceiro}</kk-option>
      ${o.map(e=>u`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
    </kk-select>

    ${t.parceiro_id===0?a:C(`divisao_pct`,{rotulo:e.vendas.divisao,ajuda:e.vendas.divisaoAjuda,modo:`decimal`,valor:t.divisao_pct,conferidos:D,aoMudar:e=>{j({divisao_pct:e}),i()}})}
  `}function N(t,n){return u`
    <h3 class="formulario__secao">${e.vendas.secaoComissao}</h3>
    <div class="formulario__par">
      ${C(`valor`,{rotulo:e.vendas.valor,ajuda:e.vendas.valorAjuda,modo:`decimal`,valor:t.valor,conferidos:D,aoMudar:e=>{j({valor:e}),i()}})}
      ${C(`comissao_pct`,{rotulo:e.vendas.comissaoPct,modo:`decimal`,valor:t.comissao_pct,conferidos:D,aoMudar:e=>{j({comissao_pct:e}),i()}})}
    </div>
    <kk-select
      name="comissao_de"
      label=${e.vendas.comissaoDe}
      .value=${t.comissao_de}
      @kk-change=${e=>j({comissao_de:y(e)})}
    >
      ${fe.map(t=>u`<kk-option value=${t}>${e.pagadores[t]}</kk-option>`)}
    </kk-select>
    ${ye(t,n)}
    ${C(`sinal`,{rotulo:e.vendas.sinal,ajuda:e.vendas.sinalAjuda,modo:`decimal`,valor:t.sinal,conferidos:D,aoMudar:e=>j({sinal:e})})}
    ${C(`observacoes`,{rotulo:e.vendas.observacoes,linhas:2,valor:t.observacoes,conferidos:D,aoMudar:e=>j({observacoes:e})})}
  `}async function xe(e,t){if(e.cliente_id!==0){let n=t.pessoas.find(t=>t.id===e.cliente_id);return n!==void 0&&!n.papeis.includes(`cliente`)&&await f({id:e.cliente_id,papeis:ce(n,`cliente`)}),e.cliente_id}return(await f({nome:e.comprador_nome,telefone:e.comprador_telefone,papeis:[`cliente`]})).id??0}function P(e){E=e,i()}async function Se(t,n){if(t.imovel_id<=0)P(e.vendas.semImoveis);else if(t.cliente_id===0&&t.comprador_nome.trim()===``)P(e.vendas.semComprador);else return he({imovel_id:t.imovel_id,cliente_id:await xe(t,n),...t.parceiro_id===0?{}:{parceiro_id:t.parceiro_id},divisao_pct:x(t.divisao_pct),valor:d(t.valor),comissao_pct:x(t.comissao_pct),comissao_de:t.comissao_de,sinal:d(t.sinal),observacoes:t.observacoes})}function F(t){return(t instanceof Error?t.message:``).includes(`valor inválido`)?e.vendas.valorInvalido:e.vendas.naoSalva}async function Ce(t){let n=w,r=T;if(n===null||r===null)return;let i;try{i=await Se(n,r)}catch(e){console.error(`Vendas: a proposta não foi gravada.`,e),P(F(e));return}i!==void 0&&(w=null,s(e.vendas.salva),await t(i))}function we(t){let n=w,r=T;return n===null||r===null?u``:u`
    <kk-dialog
      open
      class="venda-form"
      label=${e.vendas.nova}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&k()}}
    >
      <div class="formulario">
        ${be(n,r)} ${N(n,r)}
        ${E===``?a:u`<p class="erro" role="alert">${E}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        <kk-button @click=${k}>${e.acoes.cancelar}</kk-button>
        <kk-button variant="primary" @click=${()=>void Ce(t)}>
          <kk-icon slot="prefix" name="check"></kk-icon>${e.vendas.nova}
        </kk-button>
      </div>
    </kk-dialog>
  `}var I=[],L=[],R=[],z=[],B=oe;async function V(){let[e,t,n,r,i]=await Promise.all([ie(),ne(),ue(),te(),ae()]);I=e,L=t,R=n,z=r.filter(e=>e.origem===`venda`),B=i}var H=new ee(`Vendas`,V);c(`vendas`,()=>{H.esquecer(),k()});var U=e=>m({id:e},B.prefixo),W=e=>L.find(t=>t.id===e),G=e=>R.find(t=>t.id===e),K=e=>G(e)?.nome??``;function q(e){let t=Number(e.args[0]);return Number.isInteger(t)&&t>0?I.find(e=>e.id===t):void 0}function J(){return{imoveis:L.filter(e=>se(e,`venda`)&&!e.inativo),pessoas:R,ajustes:B}}async function Te(e){await V(),e.id!==void 0&&o(`vendas/${e.id}`),i()}async function Y(t,n,r=()=>e.vendas.naoAvancou){try{await t()}catch(e){console.error(`Vendas: a operação falhou.`,e),s(r(e),`danger`),await V(),i();return}s(n),await V(),i()}async function Ee(t){let n=t.id;n!==void 0&&await v({titulo:e.vendas.aceitar,texto:e.vendas.aceitarTexto,rotuloConfirmar:e.vendas.aceitar})&&await Y(()=>p(n,`aceita`),e.vendas.aceitada)}function De(t){let n=t instanceof Error?t.message:``;return n.includes(`comissão zerada`)?e.vendas.semComissao:n.includes(`sem quem pague`)?e.vendas.semQuemPague:e.vendas.naoAvancou}async function Oe(t){let n=t.id;if(n===void 0)return;let i=t.parceiro_id===void 0?``:K(t.parceiro_id);await v({titulo:e.vendas.escriturarTitulo,texto:e.vendas.escriturarTexto(r(g(t)),i!==``&&_(t)>0?i:``),rotuloConfirmar:e.vendas.escriturar})&&await Y(()=>de(n),e.vendas.escriturada,De)}async function ke(t){let n=t.id;if(n===void 0)return;let r=await l(e.vendas.perder,null,(t,n)=>u`
      <p class="dialogo__texto">${e.vendas.perderTexto}</p>
      <kk-input name="motivo" label=${e.vendas.perderMotivo}></kk-input>
      <kk-button slot="footer" @click=${()=>t(null)}>${e.acoes.voltar}</kk-button>
      <kk-button
        slot="footer"
        variant="danger"
        @click=${()=>t(n.querySelector(`kk-input`)?.value??``)}
      >
        ${e.vendas.perder}
      </kk-button>
    `,{formulario:!0});r!==null&&await Y(()=>p(n,`perdida`,r),e.vendas.perdida)}async function Ae(t){let n=t.id;n!==void 0&&await Y(()=>p(n,`proposta`),e.vendas.reaberta)}async function je(t){let n=t.id;n!==void 0&&await v({titulo:e.vendas.receber,texto:e.vendas.receberTexto(t.descricao)})&&await Y(()=>me(n),e.vendas.recebido)}async function Me(t){let n=t.id;n!==void 0&&await _e({titulo:e.vendas.excluirTitulo,texto:e.vendas.excluirTexto,rotuloConfirmar:e.acoes.excluir,variante:`danger`,operacao:()=>ge(n),feito:e.vendas.excluida,falha:e.vendas.comBaixa})&&(await V(),o(`vendas`))}function X(t){return u`
    <span class="linha__selo vendas__selo" data-status=${t.status}>${e.statusVenda[t.status]}</span>
  `}function Z(e){let t=W(e.imovel_id);return u`
    <button class="linha" data-venda=${e.id??0} @click=${()=>o(`vendas/${e.id??0}`)}>
      <kk-icon class="linha__icone" name="key"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${K(e.cliente_id)} · ${U(e.imovel_id)}</span>
        <span class="linha__sub">${r(e.valor)}${t===void 0?``:` · ${t.titulo}`}</span>
      </span>
      ${X(e)}
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function Q(e,t){return t.length===0?a:u`
    <h2 class="secao">${e}</h2>
    <div class="lista">${t.map(Z)}</div>
  `}function Ne(){if(I.length===0)return u`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="key"></kk-icon>
        <strong>${e.vendas.vazio}</strong>
        <p>${e.vendas.vazioTexto}</p>
        <kk-button variant="primary" @click=${()=>A(J())}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${e.vendas.nova}
        </kk-button>
      </div>
    `;let t=re(I),n=I.filter(e=>e.status===`proposta`||e.status===`aceita`),i=I.filter(e=>e.status===`escriturada`),o=I.filter(e=>e.status===`perdida`);return u`
    <p class="contagem" data-resumo>
      ${e.vendas.resumo(t.negociando,r(t.emNegociacao),r(t.comissaoNaMesa))}
    </p>
    ${t.escrituradas===0?a:u`<p class="contagem">${e.vendas.noAno(r(t.minhaComissaoNoAno))}</p>`}
    ${Q(e.vendas.naMesa,n)} ${Q(e.vendas.escrituradas,i)}
    ${o.length===0?a:u`
          <details class="vendas__perdidas">
            <summary class="secao">${e.vendas.perdidas} (${o.length})</summary>
            <div class="lista">${o.map(Z)}</div>
          </details>
        `}
  `}function $(n,i,o,s){let c=pe(z,`venda`,s.id??0,o),l=o===`parceiro`,d=e.vendas.naoLancado;if(c!==void 0&&le(c)){let n=t(c.vencimento);d=u`
      ${l?e.vendas.aPagar(n):e.vendas.lancado(n)}
      ${l?a:u`
            <kk-button size="small" @click=${()=>void je(c)}>
              <kk-icon slot="prefix" name="check"></kk-icon>${e.vendas.receber}
            </kk-button>
          `}
    `}else if(c!==void 0){let n=t(c.baixado_em);d=l?e.vendas.pagoAo(n):e.vendas.pago(n)}return u`
    <dt>${n}</dt>
    <dd>
      <strong>${r(c?.valor??i)}</strong>
      <span class="vendas__parte" data-parte=${o}>${d}</span>
    </dd>
  `}function Pe(i){let o=W(i.imovel_id),s=G(i.cliente_id),c=i.parceiro_id===void 0?void 0:G(i.parceiro_id),l=i.status===`proposta`||i.status===`aceita`,d=l&&i.comissao_de===`proprietario`&&o!==void 0&&o.proprietario_id===void 0;return u`
    <div class="vendas">
      <p class="vendas__selos">${X(i)}</p>
      <p class="vendas__resumo">${r(i.valor)}</p>

      <div class="vendas__acoes">
        ${i.status===`proposta`?u`
              <kk-button variant="primary" @click=${()=>void Ee(i)}>
                <kk-icon slot="prefix" name="check"></kk-icon>${e.vendas.aceitar}
              </kk-button>
            `:a}
        ${l?u`
              <kk-button variant=${i.status===`aceita`?`primary`:`default`} @click=${()=>void Oe(i)}>
                <kk-icon slot="prefix" name="file-certificate"></kk-icon>${e.vendas.escriturar}
              </kk-button>
              <kk-button variant="danger" outline @click=${()=>void ke(i)}>
                <kk-icon slot="prefix" name="x"></kk-icon>${e.vendas.perder}
              </kk-button>
            `:a}
        ${i.status===`perdida`?u`
              <kk-button @click=${()=>void Ae(i)}>
                <kk-icon slot="prefix" name="refresh"></kk-icon>${e.vendas.reabrir}
              </kk-button>
            `:a}
        <kk-button variant="danger" outline @click=${()=>void Me(i)}>
          <kk-icon slot="prefix" name="trash"></kk-icon>${e.acoes.excluir}
        </kk-button>
      </div>

      ${d?u`<p class="vendas__alerta" role="status"><kk-icon name="alert-triangle"></kk-icon>${e.vendas.semDono}</p>`:a}

      <h2 class="secao">${e.vendas.secaoProposta}</h2>
      <dl class="vendas__dados">
        ${b(e.vendas.imovel,o===void 0?U(i.imovel_id):u`<a href=${`#/imoveis/${o.id??0}`}>${U(i.imovel_id)} · ${o.titulo}</a>`)}
        ${b(e.vendas.comprador,s?.nome??``)}
        ${b(e.vendas.contato,ve(s))}
        ${b(e.vendas.parceiro,c===void 0?``:`${c.nome} · ${n(i.divisao_pct,2)}`)}
        ${b(e.vendas.sinal,i.sinal===0?``:r(i.sinal))}
        ${b(e.vendas.escrituradaEm,i.escriturada_em===void 0?``:t(i.escriturada_em))}
        ${b(e.vendas.motivo,i.motivo_perda)}
        ${b(e.vendas.observacoes,i.observacoes)}
      </dl>

      <h2 class="secao">${e.vendas.secaoDinheiro}</h2>
      <dl class="vendas__dados">
        ${b(e.vendas.valor,r(i.valor))}
        ${b(e.vendas.comissaoPct,n(i.comissao_pct,2))}
        ${b(e.vendas.quemPaga,e.pagadores[i.comissao_de])}
        ${i.status===`perdida`?a:$(e.vendas.comissao,g(i),`comissao`,i)}
        ${i.parceiro_id===void 0||i.status===`perdida`?a:$(e.vendas.parteDoParceiro,_(i),`parceiro`,i)}
        ${i.status===`perdida`?a:b(e.vendas.minha,u`<strong>${r(h(i))}</strong>`)}
      </dl>

      ${i.eventos.length===0?a:u`
            <h2 class="secao">${e.vendas.diario}</h2>
            <ol class="vendas__diario">
              ${[...i.eventos].reverse().map(e=>u`<li>${e.texto}</li>`)}
            </ol>
          `}
    </div>
  `}function Fe(){return u`
    <div class="vazio">
      <kk-icon class="vazio__icone" name="alert-triangle"></kk-icon>
      <strong>${e.vendas.naoAchada}</strong>
      <kk-button @click=${()=>o(`vendas`)}>${e.vendas.voltarAVendas}</kk-button>
    </div>
  `}var Ie={titulo(e){if(e.args.length===0||!H.terminou)return;let t=q(e);return t===void 0?void 0:`${K(t.cliente_id)} · ${U(t.imovel_id)}`},voltarPara(e){return e.args.length===0?`home`:`vendas`},aoVoltar(){return O()?(k(),!0):!1},acoes(t){if(!(!H.terminou||t.args.length>0))return u`
      <kk-icon-button name="plus" label=${e.vendas.nova} @click=${()=>A(J())}></kk-icon-button>
    `},conteudo(e){let t=H.espera();if(t!==null)return t;let n=e.args.length===0?Ne():(()=>{let t=q(e);return t===void 0?Fe():Pe(t)})();return u`${n} ${O()?we(Te):a}`}};export{Ie as telaVendas};