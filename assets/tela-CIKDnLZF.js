import{F as e,G as t,H as n,J as r,Q as i,U as a,et as o,ht as s,j as c,mt as l,nt as u,q as d,tt as f,z as p}from"./index-DMS_dTZa.js";import{A as m,Bt as h,E as g,Ft as _,Ht as v,It as y,Lt as b,M as ee,N as te,O as x,P as S,Q as C,Rt as w,Ut as ne,dt as T,ht as E,k as D,mt as O,nt as k,pt as A,qt as j,ut as M,xt as N,yt as P}from"./dados-r9WBATI0.js";import{t as F}from"./chunk.UPMWBJLC-CN-IzUJW.js";var I=[],L=[],R=[],z=[],B=[],V=[],H=C;async function U(){let[e,t,n,r,i,a,o]=await Promise.all([g(),m(),x(),ee(),te(),D(),S()]);I=e,L=t,R=n,z=r,B=i,V=a,H=o}var W=new F(`Painel`,U);l(`painel`,()=>W.esquecer());var G=e=>E({id:e},H.prefixo),K=e=>V.find(t=>t.id===e)?.nome??``;function q(e,t){return{temporada:_(L,N(I).length,d(e),t),locacao:y(R,t),venda:b(z,t),visita:w(B,z.length,t)}}function J(e,t,n){return u`
    <li class="painel__cobranca">
      <span>${e}</span>
      <kk-button size="small" @click=${()=>s(t)}>${n}</kk-button>
    </li>
  `}function Y(e,t){let n=I.filter(e=>!e.inativo),r=n.filter(t=>O(t,e)),i=n.filter(t=>A(t,e)),a=R.filter(t=>ne(t,e)),o=R.reduce((t,n)=>t+P(n,e).length,0),s=t.visita.pendentes,l=t.locacao.vencendo;if(r.length===0&&i.length===0&&a.length===0&&o===0&&s===0&&l===0)return u`<kk-alert variant="success" open data-nada-cobrando>${c.painel.nadaCobrando}</kk-alert>`;let d=e=>e.map(e=>G(e.id??0)).join(`, `);return u`
    <kk-card variant="warning" data-cobrancas>
      <span slot="header">${c.painel.cobrancas}</span>
      <ul class="painel__cobrancas">
        ${r.length===0?f:J(c.painel.autorizacoesVencidas(r.length,d(r)),`imoveis`,c.painel.abrirImoveis)}
        ${i.length===0?f:J(c.painel.autorizacoesVencendo(i.length,d(i)),`imoveis`,c.painel.abrirImoveis)}
        ${o===0?f:J(c.painel.mensalidadesPendentes(o),`locacao`,c.painel.abrirLocacoes)}
        ${a.map(e=>J(c.painel.reajusteDevido(G(e.imovel_id),p(v(e))),`locacao/${e.id??0}`,c.painel.abrirLocacoes))}
        ${l===0?f:J(c.painel.contratosVencendo(l),`locacao`,c.painel.abrirLocacoes)}
        ${s===0?f:J(c.painel.visitasSemRetorno(s),`visitas`,c.painel.abrirVisitas)}
      </ul>
    </kk-card>
  `}function X(e){let t=Math.max(1,...e.map(e=>e.valor));return u`
    <div class="painel__barras">
      ${e.map(e=>u`
          <span class="painel__rotulo">${e.rotulo}</span>
          <kk-progress-bar
            value=${Math.round(e.valor/t*100)}
            label=${`${e.rotulo}: ${e.texto}`}
          ></kk-progress-bar>
          <span class="painel__valor">${e.texto}</span>
        `)}
    </div>
  `}function Z(e){let t=new Map(j(L)),n=Array.from({length:12},(t,n)=>o(e,n-11));return t.size===0?u`<kk-empty-state>${c.painel.semTemporada}</kk-empty-state>`:X(n.map(e=>{let n=t.get(e)?.noites??0;return{rotulo:a(Number(e.slice(0,4)),Number(e.slice(5,7))),valor:n,texto:c.painel.noites(n)}}))}function re(e){return k.filter(e=>e!==`gostou`).map(t=>({rotulo:c.feedbacks[t],valor:e.get(t)??0,texto:String(e.get(t)??0)})).filter(e=>e.valor>0).sort((e,t)=>t.valor-e.valor)}function ie(n){let r=M(L,n).map(e=>({chave:`${e.data}T${e.tipo===`checkout`?`00:00`:`12:00`}`,quando:p(e.data),texto:e.tipo===`checkin`?c.painel.entrada(G(e.reserva.imovel_id)):c.painel.saida(G(e.reserva.imovel_id)),destino:`temporada/${e.reserva.id??0}`})),i=T(B,n,7).map(e=>({chave:e.quando,quando:t(e.quando),texto:c.painel.visita(K(e.cliente_id),G(e.imovel_id)),destino:`visitas`}));return[...r,...i].sort((t,n)=>e(t.chave,n.chave))}function ae(e){let t=ie(e);return t.length===0?u`<kk-empty-state>${c.painel.semanaVazia}</kk-empty-state>`:u`
      <ul class="painel__semana">
        ${t.map(e=>u`
            <li>
              <a href=${`#/${e.destino}`}>${e.texto}</a>
              <span class="painel__valor">${e.quando}</span>
            </li>
          `)}
      </ul>
    `}function Q(e,t,n=``){return u`
    <kk-card>
      <span slot="header">${e}</span>
      ${n===``?f:u`<p class="painel__ajuda">${n}</p>`} ${t}
    </kk-card>
  `}function $(e,t,n,r=`neutral`){return u`<kk-stat label=${e} value=${t} icon=${n} variant=${r}></kk-stat>`}function oe(){let e=r(),t=i(),a=q(t,e),{temporada:o,locacao:s,venda:l,visita:d}=a,f=h(z);return u`
    <div class="painel">
      <div class="painel__faixa">
        ${$(c.painel.minhaComissaoAno,n(l.minhaComissaoNoAno),`businessplan`,`success`)}
        ${$(c.painel.naMesa,n(l.comissaoNaMesa),`report-money`,`primary`)}
        ${$(c.painel.taxaMensal,n(s.taxaMensal),`key`)}
        ${$(c.painel.comissaoTemporada,n(o.comissao),`sun`)}
      </div>

      <div class="painel__faixa">
        ${$(c.painel.ocupacao,`${o.ocupacaoPct}%`,`percentage`,o.ocupacaoPct>=50?`success`:`neutral`)}
        ${$(c.painel.diariaMedia,n(o.diariaMedia),`cash`)}
        ${$(c.painel.conversao,`${d.conversaoPct}%`,`user-search`)}
        ${$(c.painel.visitasPendentes,String(d.pendentes),`alert-triangle`,d.pendentes>0?`warning`:`neutral`)}
      </div>

      ${Y(e,a)}
      ${Q(c.painel.sazonalidade,Z(t),c.painel.sazonalidadeAjuda)}
      ${Q(c.painel.porQueNaoCompraram,d.realizadas===0?u`<kk-empty-state>${c.painel.semVisitas}</kk-empty-state>`:X(re(d.porMotivo)),c.painel.porQueDica)}
      ${Q(c.painel.parcerias,f.length===0?u`<kk-empty-state>${c.painel.semParcerias}</kk-empty-state>`:u`
            <ul class="painel__semana">
              ${f.map(e=>u`
                  <li>
                    <strong>${K(e.parceiro_id)}</strong>
                    <span class="painel__valor">${c.painel.parceriaLinha(e.vendas,n(e.minha),n(e.dele))}</span>
                  </li>
                `)}
            </ul>
          `)}
      ${Q(c.painel.semana,ae(e))}
    </div>
  `}var se={conteudo(){return W.espera()??oe()}};export{se as telaPainel};