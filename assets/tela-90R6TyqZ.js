import{$ as e,A as t,H as n,K as r,P as i,R as a,V as o,W as s,Z as c,et as l,ht as u,mt as d,q as f,tt as p}from"./index-BzhAS1Z3.js";import{t as m}from"./chunk.UPMWBJLC-D9ubzPg5.js";import{A as h,Bt as g,E as _,Ft as v,Ht as y,It as b,Lt as x,M as ee,N as te,O as S,P as C,Q as w,Rt as ne,Ut as T,dt as E,ht as D,k as O,mt as k,nt as A,pt as j,qt as M,ut as N,xt as P,yt as F}from"./dados-D4uE4RIf.js";var I=[],L=[],R=[],z=[],B=[],V=[],H=w;async function U(){let[e,t,n,r,i,a,o]=await Promise.all([_(),h(),S(),ee(),te(),O(),C()]);I=e,L=t,R=n,z=r,B=i,V=a,H=o}var W=new m(`Painel`,U);d(`painel`,()=>W.esquecer());var G=e=>D({id:e},H.prefixo),K=e=>V.find(t=>t.id===e)?.nome??``;function q(e,t){return{temporada:v(L,P(I).length,r(e),t),locacao:b(R,t),venda:x(z,t),visita:ne(B,z.length,t)}}function J(e,t,n){return p`
    <li class="painel__cobranca">
      <span>${e}</span>
      <kk-button size="small" @click=${()=>u(t)}>${n}</kk-button>
    </li>
  `}function Y(e,n){let r=I.filter(e=>!e.inativo),i=r.filter(t=>k(t,e)),o=r.filter(t=>j(t,e)),s=R.filter(t=>T(t,e)),c=R.reduce((t,n)=>t+F(n,e).length,0),u=n.visita.pendentes,d=n.locacao.vencendo;if(i.length===0&&o.length===0&&s.length===0&&c===0&&u===0&&d===0)return p`<kk-alert variant="success" open data-nada-cobrando>${t.painel.nadaCobrando}</kk-alert>`;let f=e=>e.map(e=>G(e.id??0)).join(`, `);return p`
    <kk-card variant="warning" data-cobrancas>
      <span slot="header">${t.painel.cobrancas}</span>
      <ul class="painel__cobrancas">
        ${i.length===0?l:J(t.painel.autorizacoesVencidas(i.length,f(i)),`imoveis`,t.painel.abrirImoveis)}
        ${o.length===0?l:J(t.painel.autorizacoesVencendo(o.length,f(o)),`imoveis`,t.painel.abrirImoveis)}
        ${c===0?l:J(t.painel.mensalidadesPendentes(c),`locacao`,t.painel.abrirLocacoes)}
        ${s.map(e=>J(t.painel.reajusteDevido(G(e.imovel_id),a(y(e))),`locacao/${e.id??0}`,t.painel.abrirLocacoes))}
        ${d===0?l:J(t.painel.contratosVencendo(d),`locacao`,t.painel.abrirLocacoes)}
        ${u===0?l:J(t.painel.visitasSemRetorno(u),`visitas`,t.painel.abrirVisitas)}
      </ul>
    </kk-card>
  `}function X(e){let t=Math.max(1,...e.map(e=>e.valor));return p`
    <div class="painel__barras">
      ${e.map(e=>p`
          <span class="painel__rotulo">${e.rotulo}</span>
          <kk-progress-bar
            value=${Math.round(e.valor/t*100)}
            label=${`${e.rotulo}: ${e.texto}`}
          ></kk-progress-bar>
          <span class="painel__valor">${e.texto}</span>
        `)}
    </div>
  `}function Z(r){let i=new Map(M(L)),a=Array.from({length:12},(t,n)=>e(r,n-11));return i.size===0?p`<p class="vazio">${t.painel.semTemporada}</p>`:X(a.map(e=>{let r=i.get(e)?.noites??0;return{rotulo:n(Number(e.slice(0,4)),Number(e.slice(5,7))),valor:r,texto:t.painel.noites(r)}}))}function re(e){return A.filter(e=>e!==`gostou`).map(n=>({rotulo:t.feedbacks[n],valor:e.get(n)??0,texto:String(e.get(n)??0)})).filter(e=>e.valor>0).sort((e,t)=>t.valor-e.valor)}function ie(e){let n=N(L,e).map(e=>({chave:`${e.data}T${e.tipo===`checkout`?`00:00`:`12:00`}`,quando:a(e.data),texto:e.tipo===`checkin`?t.painel.entrada(G(e.reserva.imovel_id)):t.painel.saida(G(e.reserva.imovel_id)),destino:`temporada/${e.reserva.id??0}`})),r=E(B,e,7).map(e=>({chave:e.quando,quando:s(e.quando),texto:t.painel.visita(K(e.cliente_id),G(e.imovel_id)),destino:`visitas`}));return[...n,...r].sort((e,t)=>i(e.chave,t.chave))}function ae(e){let n=ie(e);return n.length===0?p`<p class="vazio">${t.painel.semanaVazia}</p>`:p`
      <ul class="painel__semana">
        ${n.map(e=>p`
            <li>
              <a href=${`#/${e.destino}`}>${e.texto}</a>
              <span class="painel__valor">${e.quando}</span>
            </li>
          `)}
      </ul>
    `}function Q(e,t,n=``){return p`
    <kk-card>
      <span slot="header">${e}</span>
      ${n===``?l:p`<p class="painel__ajuda">${n}</p>`} ${t}
    </kk-card>
  `}function $(e,t,n,r=`neutral`){return p`<kk-stat label=${e} value=${t} icon=${n} variant=${r}></kk-stat>`}function oe(){let e=f(),n=c(),r=q(n,e),{temporada:i,locacao:a,venda:s,visita:l}=r,u=g(z);return p`
    <div class="painel">
      <div class="painel__faixa">
        ${$(t.painel.minhaComissaoAno,o(s.minhaComissaoNoAno),`businessplan`,`success`)}
        ${$(t.painel.naMesa,o(s.comissaoNaMesa),`report-money`,`primary`)}
        ${$(t.painel.taxaMensal,o(a.taxaMensal),`key`)}
        ${$(t.painel.comissaoTemporada,o(i.comissao),`sun`)}
      </div>

      <div class="painel__faixa">
        ${$(t.painel.ocupacao,`${i.ocupacaoPct}%`,`percentage`,i.ocupacaoPct>=50?`success`:`neutral`)}
        ${$(t.painel.diariaMedia,o(i.diariaMedia),`cash`)}
        ${$(t.painel.conversao,`${l.conversaoPct}%`,`user-search`)}
        ${$(t.painel.visitasPendentes,String(l.pendentes),`alert-triangle`,l.pendentes>0?`warning`:`neutral`)}
      </div>

      ${Y(e,r)}
      ${Q(t.painel.sazonalidade,Z(n),t.painel.sazonalidadeAjuda)}
      ${Q(t.painel.porQueNaoCompraram,l.realizadas===0?p`<p class="vazio">${t.painel.semVisitas}</p>`:X(re(l.porMotivo)),t.painel.porQueDica)}
      ${Q(t.painel.parcerias,u.length===0?p`<p class="vazio">${t.painel.semParcerias}</p>`:p`
            <ul class="painel__semana">
              ${u.map(e=>p`
                  <li>
                    <strong>${K(e.parceiro_id)}</strong>
                    <span class="painel__valor">${t.painel.parceriaLinha(e.vendas,o(e.minha),o(e.dele))}</span>
                  </li>
                `)}
            </ul>
          `)}
      ${Q(t.painel.semana,ae(e))}
    </div>
  `}var se={conteudo(){return W.espera()??oe()}};export{se as telaPainel};