import{F as e,G as t,J as n,a as r,h as i,ht as a,j as o,lt as s,mt as c,nt as l,pt as u,tt as d}from"./index-DMS_dTZa.js";import{E as f,M as p,N as m,P as h,Q as g,R as _,Rt as v,S as ee,Wt as y,dt as b,f as x,ht as S,k as C,nt as w,tn as T}from"./dados-r9WBATI0.js";import{t as E}from"./chunk.UPMWBJLC-CN-IzUJW.js";import"./dialogo-QygtR8ZD.js";import{n as D}from"./dialogo-BQkhnses.js";import{c as O}from"./cadastro-D-BDvkgp.js";import{i as k,t as A}from"./negocio-DTqYkRhx.js";import{n as j,r as M,t as N}from"./formulario-CfKflruZ.js";var P=[],F=[],I=[],L=0,R=g;async function z(){let[e,t,n,r,i]=await Promise.all([m(),f(),C(),p(),h()]);P=e,F=t,I=n,L=r.length,R=i}var B=new E(`Visitas`,z);c(`visitas`,()=>{B.esquecer(),M.esquecer()});var V=e=>S({id:e},R.prefixo),H=e=>F.find(t=>t.id===e),U=e=>I.find(t=>t.id===e)?.nome??``,W=()=>I.filter(e=>e.papeis.includes(`cliente`));function G(e){if(e.args[0]!==`imovel`)return;let t=Number(e.args[1]);return Number.isInteger(t)&&t>0?H(t):void 0}function K(){return{imoveis:F.filter(e=>!e.inativo),clientes:W(),prefixo:R.prefixo}}var q=A({nome:`Visitas`,recarregar:z,falha:()=>o.visitas.naoMudou});async function J(e){let t=e.id;t!==void 0&&await D({titulo:o.visitas.excluirTitulo,texto:o.visitas.excluirTexto,rotuloConfirmar:o.acoes.excluir,variante:`danger`,operacao:()=>ee(t),feito:o.visitas.excluida,falha:o.visitas.naoExcluida})&&(await z(),u())}async function Y(e){let n=e.id;if(n===void 0)return;let r=e.feedback,i=e.observacoes,a=``;switch(await s(o.visitas.fecharTitulo,null,(n,s,c)=>l`
      <p class="dialogo__texto">
        <strong>${U(e.cliente_id)}</strong> · ${V(e.imovel_id)}
        ${H(e.imovel_id)?.titulo??``}<br />
        ${t(e.quando)}
      </p>

      <div class="formulario">
        <kk-select
          name="feedback"
          label=${o.visitas.motivo}
          help-text=${a===``?o.visitas.aconteceu:a}
          ?data-aviso=${a!==``}
          .value=${r}
          @kk-change=${e=>{r=w.find(t=>t===O(e))??``,a=``,c()}}
        >
          ${w.map(e=>l`<kk-option value=${e}>${o.feedbacks[e]}</kk-option>`)}
        </kk-select>

        <kk-textarea
          name="observacoes"
          label=${o.visitas.observacoes}
          rows="3"
          .value=${i}
          @kk-input=${e=>{i=O(e)}}
        ></kk-textarea>

        <div class="visitas__saidas">
          <kk-button size="small" @click=${()=>n(`cancelada`)}>${o.visitas.cancelou}</kk-button>
          <kk-button size="small" @click=${()=>n(`faltou`)}>${o.visitas.faltou}</kk-button>
          <kk-button size="small" @click=${()=>n(`reagendar`)}>
            <kk-icon slot="prefix" name="calendar-event"></kk-icon>${o.visitas.reagendar}
          </kk-button>
          <kk-button size="small" variant="danger" outline @click=${()=>n(`excluir`)}>
            <kk-icon slot="prefix" name="trash"></kk-icon>${o.acoes.excluir}
          </kk-button>
        </div>
      </div>

      <kk-button slot="footer" @click=${()=>n(null)}>${o.acoes.voltar}</kk-button>
      <kk-button
        slot="footer"
        variant="primary"
        @click=${()=>{r===``?(a=o.visitas.semMotivo,c()):n(`feita`)}}
      >
        <kk-icon slot="prefix" name="check"></kk-icon>${o.visitas.registrar}
      </kk-button>
    `,{formulario:!0})){case`feita`:if(r!==``){let e=r;await q(()=>_(n,e,i),o.visitas.feita)}return;case`cancelada`:return q(()=>x(n,`cancelada`),o.visitas.cancelada);case`faltou`:return q(()=>x(n,`faltou`),o.visitas.faltouAviso);case`reagendar`:return N(K(),{visita:e});case`excluir`:return J(e)}}function X(e){let t=e.status===`realizada`&&e.feedback!==``?o.feedbacks[e.feedback]:o.statusVisita[e.status],n=e.feedback===`gostou`?`gostou`:e.status;return l`<span class="linha__selo visitas__selo" data-status=${n}>${t}</span>`}function Z(e){let n=H(e.imovel_id);return l`
    <button class="linha" data-visita=${e.id??0} @click=${()=>void Y(e)}>
      <kk-icon class="linha__icone" name="door-enter"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${U(e.cliente_id)} · ${V(e.imovel_id)}</span>
        <span class="linha__sub">${t(e.quando)}${n===void 0?``:` · ${n.titulo}`}</span>
      </span>
      ${X(e)}
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function Q(e,t,n=``){return t.length===0?d:l`
    <h2 class="secao">${e}</h2>
    ${n===``?d:l`<p class="contagem">${n}</p>`}
    <div class="lista">${t.map(Z)}</div>
  `}function te(){let e=F.filter(e=>P.some(t=>t.imovel_id===e.id));return e.length===0?d:l`
    <kk-select
      class="visitas__relatorio"
      name="relatorio"
      label=${o.visitas.relatorioDe}
      placeholder=${o.visitas.relatorioSelecione}
      .value=${``}
      @kk-change=${e=>{let t=Number(O(e));t>0&&a(`visitas/imovel/${t}`)}}
    >
      ${e.map(e=>l`<kk-option value=${String(e.id)}>${V(e.id??0)} · ${e.titulo}</kk-option>`)}
    </kk-select>
  `}function ne(){if(P.length===0)return l`
      <kk-empty-state icon="door-enter" heading=${o.visitas.vazio}>
        ${o.visitas.vazioTexto}
        <kk-button slot="action" variant="primary" @click=${()=>N(K())}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${o.visitas.nova}
        </kk-button>
      </kk-empty-state>
    `;let t=n(),r=v(P,L,t),i=P.filter(e=>T(e,t)),a=b(P,t,7),s=new Set(a.map(e=>e.id)),c=P.filter(e=>e.status===`agendada`&&!T(e,t)&&!s.has(e.id)).sort((t,n)=>e(t.quando,n.quando)),u=P.filter(e=>e.status!==`agendada`);return l`
    <p class="contagem" data-resumo>
      ${o.visitas.resumo(r.agendadas,r.realizadasNoMes,r.conversaoPct)}
    </p>
    ${r.motivoCampeao===``?d:l`<p class="contagem">${o.visitas.campeao(o.feedbacks[r.motivoCampeao])}</p>`}
    ${te()} ${Q(o.visitas.paraFechar,i,o.visitas.paraFecharAjuda)}
    ${Q(o.visitas.proximos,a)} ${Q(o.visitas.maisAdiante,c)}
    ${u.length===0?d:l`
          <details class="visitas__fechadas">
            <summary class="secao">${o.visitas.feitas} (${u.length})</summary>
            <div class="lista">${u.map(Z)}</div>
          </details>
        `}
  `}function $(e){let t=y(P,e.id??0),n=w.flatMap(e=>{let n=t.porMotivo.get(e)??0;return n>0?[o.visitas.linhaDoMotivo(o.feedbacks[e],n)]:[]}),r=[R.nome,R.telefone].filter(e=>e!==``).join(` · `);return o.visitas.texto(r,`${V(e.id??0)} · ${e.titulo}`,o.visitas.totais(t.total,t.realizadas),n)}async function re(e){let t=await r($(e));t===`copiado`&&i(o.visitas.copiado),t===`falhou`&&i(o.visitas.semCaminho,`danger`)}function ie(e){let t=y(P,e.id??0);return l`
    <div class="visitas">
      <p class="visitas__resumo" data-totais>${o.visitas.totais(t.total,t.realizadas)}</p>
      ${t.realizadas===0?l`<p class="contagem">${o.visitas.semFeedback}</p>`:l`
            <ul class="visitas__motivos">
              ${w.map(e=>{let n=t.porMotivo.get(e)??0;return n===0?d:l`<li data-motivo=${e}><strong>${o.feedbacks[e]}</strong> ${n}</li>`})}
            </ul>
          `}
      <pre class="visitas__texto">${$(e)}</pre>
      <div class="visitas__acoes">
        <kk-button variant="primary" @click=${()=>void re(e)}>
          <kk-icon slot="prefix" name="share"></kk-icon>${o.visitas.compartilhar}
        </kk-button>
      </div>
    </div>
  `}var ae={titulo(e){if(e.args.length===0||!B.terminou)return;let t=G(e);return t===void 0?void 0:`${o.visitas.relatorio} · ${V(t.id??0)}`},voltarPara(e){return e.args.length===0?`home`:`visitas`},aoVoltar:()=>M.aoVoltar(),acoes(e){if(!(!B.terminou||e.args.length>0))return l`
      <kk-icon-button name="plus" label=${o.visitas.nova} @click=${()=>N(K())}></kk-icon-button>
    `},conteudo(e){let t=B.espera();if(t!==null)return t;let n=e.args.length===0?ne():(()=>{let t=G(e);return t===void 0?k(o.visitas.relatorioVazio,o.visitas.voltarAsVisitas,`visitas`):ie(t)})();return l`${n} ${j(z)}`}};export{ae as telaVisitas};