import{A as e,P as t,W as n,dt as r,et as i,ht as a,m as o,mt as s,q as c,st as l,tt as u}from"./index-BzhAS1Z3.js";import{t as d}from"./chunk.UPMWBJLC-D9ubzPg5.js";import{E as f,M as ee,N as p,P as m,Q as h,R as g,Rt as _,S as v,Wt as y,dt as b,f as x,ht as S,k as C,nt as w,tn as T}from"./dados-D4uE4RIf.js";import{n as E}from"./compartilhar-C8L0mJx3.js";import{n as D}from"./dialogo-dvkNtwiS.js";import{i as O}from"./ficha-h4iwbQjg.js";import{i as k,n as A,r as j,t as M}from"./formulario-DGds-qP2.js";var N=[],P=[],F=[],I=0,L=h;async function R(){let[e,t,n,r,i]=await Promise.all([p(),f(),C(),ee(),m()]);N=e,P=t,F=n,I=r.length,L=i}var z=new d(`Visitas`,R);s(`visitas`,()=>{z.esquecer(),j()});var B=e=>S({id:e},L.prefixo),V=e=>P.find(t=>t.id===e),H=e=>F.find(t=>t.id===e)?.nome??``,U=()=>F.filter(e=>e.papeis.includes(`cliente`));function W(e){if(e.args[0]!==`imovel`)return;let t=Number(e.args[1]);return Number.isInteger(t)&&t>0?V(t):void 0}function G(){return{imoveis:P.filter(e=>!e.inativo),clientes:U(),prefixo:L.prefixo}}async function K(){await R(),r()}async function q(t,n){try{await t()}catch(t){console.error(`Visitas: a operação falhou.`,t),o(e.visitas.naoMudou,`danger`),await R(),r();return}o(n),await R(),r()}async function J(t){let n=t.id;n!==void 0&&await D({titulo:e.visitas.excluirTitulo,texto:e.visitas.excluirTexto,rotuloConfirmar:e.acoes.excluir,variante:`danger`,operacao:()=>v(n),feito:e.visitas.excluida,falha:e.visitas.naoExcluida})&&(await R(),r())}async function Y(t){let r=t.id;if(r===void 0)return;let i=t.feedback,a=t.observacoes,o=``;switch(await l(e.visitas.fecharTitulo,null,(r,s,c)=>u`
      <p class="dialogo__texto">
        <strong>${H(t.cliente_id)}</strong> · ${B(t.imovel_id)}
        ${V(t.imovel_id)?.titulo??``}<br />
        ${n(t.quando)}
      </p>

      <div class="formulario">
        <kk-select
          name="feedback"
          label=${e.visitas.motivo}
          help-text=${o===``?e.visitas.aconteceu:o}
          ?data-aviso=${o!==``}
          .value=${i}
          @kk-change=${e=>{i=w.find(t=>t===O(e))??``,o=``,c()}}
        >
          ${w.map(t=>u`<kk-option value=${t}>${e.feedbacks[t]}</kk-option>`)}
        </kk-select>

        <kk-textarea
          name="observacoes"
          label=${e.visitas.observacoes}
          rows="3"
          .value=${a}
          @kk-input=${e=>{a=O(e)}}
        ></kk-textarea>

        <div class="visitas__saidas">
          <kk-button size="small" @click=${()=>r(`cancelada`)}>${e.visitas.cancelou}</kk-button>
          <kk-button size="small" @click=${()=>r(`faltou`)}>${e.visitas.faltou}</kk-button>
          <kk-button size="small" @click=${()=>r(`reagendar`)}>
            <kk-icon slot="prefix" name="calendar-event"></kk-icon>${e.visitas.reagendar}
          </kk-button>
          <kk-button size="small" variant="danger" outline @click=${()=>r(`excluir`)}>
            <kk-icon slot="prefix" name="trash"></kk-icon>${e.acoes.excluir}
          </kk-button>
        </div>
      </div>

      <kk-button slot="footer" @click=${()=>r(null)}>${e.acoes.voltar}</kk-button>
      <kk-button
        slot="footer"
        variant="primary"
        @click=${()=>{i===``?(o=e.visitas.semMotivo,c()):r(`feita`)}}
      >
        <kk-icon slot="prefix" name="check"></kk-icon>${e.visitas.registrar}
      </kk-button>
    `,{formulario:!0})){case`feita`:if(i!==``){let t=i;await q(()=>g(r,t,a),e.visitas.feita)}return;case`cancelada`:return q(()=>x(r,`cancelada`),e.visitas.cancelada);case`faltou`:return q(()=>x(r,`faltou`),e.visitas.faltouAviso);case`reagendar`:return M(G(),{visita:t});case`excluir`:return J(t)}}function X(t){let n=t.status===`realizada`&&t.feedback!==``?e.feedbacks[t.feedback]:e.statusVisita[t.status],r=t.feedback===`gostou`?`gostou`:t.status;return u`<span class="linha__selo visitas__selo" data-status=${r}>${n}</span>`}function Z(e){let t=V(e.imovel_id);return u`
    <button class="linha" data-visita=${e.id??0} @click=${()=>void Y(e)}>
      <kk-icon class="linha__icone" name="door-enter"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${H(e.cliente_id)} · ${B(e.imovel_id)}</span>
        <span class="linha__sub">${n(e.quando)}${t===void 0?``:` · ${t.titulo}`}</span>
      </span>
      ${X(e)}
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function Q(e,t,n=``){return t.length===0?i:u`
    <h2 class="secao">${e}</h2>
    ${n===``?i:u`<p class="contagem">${n}</p>`}
    <div class="lista">${t.map(Z)}</div>
  `}function te(){let t=P.filter(e=>N.some(t=>t.imovel_id===e.id));return t.length===0?i:u`
    <kk-select
      class="visitas__relatorio"
      name="relatorio"
      label=${e.visitas.relatorioDe}
      placeholder=${e.visitas.relatorioSelecione}
      .value=${``}
      @kk-change=${e=>{let t=Number(O(e));t>0&&a(`visitas/imovel/${t}`)}}
    >
      ${t.map(e=>u`<kk-option value=${String(e.id)}>${B(e.id??0)} · ${e.titulo}</kk-option>`)}
    </kk-select>
  `}function ne(){if(N.length===0)return u`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="door-enter"></kk-icon>
        <strong>${e.visitas.vazio}</strong>
        <p>${e.visitas.vazioTexto}</p>
        <kk-button variant="primary" @click=${()=>M(G())}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${e.visitas.nova}
        </kk-button>
      </div>
    `;let n=c(),r=_(N,I,n),a=N.filter(e=>T(e,n)),o=b(N,n,7),s=new Set(o.map(e=>e.id)),l=N.filter(e=>e.status===`agendada`&&!T(e,n)&&!s.has(e.id)).sort((e,n)=>t(e.quando,n.quando)),d=N.filter(e=>e.status!==`agendada`);return u`
    <p class="contagem" data-resumo>
      ${e.visitas.resumo(r.agendadas,r.realizadasNoMes,r.conversaoPct)}
    </p>
    ${r.motivoCampeao===``?i:u`<p class="contagem">${e.visitas.campeao(e.feedbacks[r.motivoCampeao])}</p>`}
    ${te()} ${Q(e.visitas.paraFechar,a,e.visitas.paraFecharAjuda)}
    ${Q(e.visitas.proximos,o)} ${Q(e.visitas.maisAdiante,l)}
    ${d.length===0?i:u`
          <details class="visitas__fechadas">
            <summary class="secao">${e.visitas.feitas} (${d.length})</summary>
            <div class="lista">${d.map(Z)}</div>
          </details>
        `}
  `}function $(t){let n=y(N,t.id??0),r=w.flatMap(t=>{let r=n.porMotivo.get(t)??0;return r>0?[e.visitas.linhaDoMotivo(e.feedbacks[t],r)]:[]}),i=[L.nome,L.telefone].filter(e=>e!==``).join(` · `);return e.visitas.texto(i,`${B(t.id??0)} · ${t.titulo}`,e.visitas.totais(n.total,n.realizadas),r)}async function re(t){let n=await E($(t));n===`copiado`&&o(e.visitas.copiado),n===`falhou`&&o(e.visitas.semCaminho,`danger`)}function ie(t){let n=y(N,t.id??0);return u`
    <div class="visitas">
      <p class="visitas__resumo" data-totais>${e.visitas.totais(n.total,n.realizadas)}</p>
      ${n.realizadas===0?u`<p class="contagem">${e.visitas.semFeedback}</p>`:u`
            <ul class="visitas__motivos">
              ${w.map(t=>{let r=n.porMotivo.get(t)??0;return r===0?i:u`<li data-motivo=${t}><strong>${e.feedbacks[t]}</strong> ${r}</li>`})}
            </ul>
          `}
      <pre class="visitas__texto">${$(t)}</pre>
      <div class="visitas__acoes">
        <kk-button variant="primary" @click=${()=>void re(t)}>
          <kk-icon slot="prefix" name="share"></kk-icon>${e.visitas.compartilhar}
        </kk-button>
      </div>
    </div>
  `}function ae(){return u`
    <div class="vazio">
      <kk-icon class="vazio__icone" name="alert-triangle"></kk-icon>
      <strong>${e.visitas.relatorioVazio}</strong>
      <kk-button @click=${()=>a(`visitas`)}>${e.visitas.voltarAsVisitas}</kk-button>
    </div>
  `}var oe={titulo(t){if(t.args.length===0||!z.terminou)return;let n=W(t);return n===void 0?void 0:`${e.visitas.relatorio} · ${B(n.id??0)}`},voltarPara(e){return e.args.length===0?`home`:`visitas`},aoVoltar(){return k()?(j(),!0):!1},acoes(t){if(!(!z.terminou||t.args.length>0))return u`
      <kk-icon-button name="plus" label=${e.visitas.nova} @click=${()=>M(G())}></kk-icon-button>
    `},conteudo(e){let t=z.espera();if(t!==null)return t;let n=e.args.length===0?ne():(()=>{let t=W(e);return t===void 0?ae():ie(t)})();return u`${n} ${k()?A(K):i}`}};export{oe as telaVisitas};