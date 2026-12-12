import{$ as e,B as t,H as n,J as r,K as i,M as a,Q as o,U as s,V as c,a as l,et as u,h as d,ht as f,j as p,mt as m,nt as h,pt as g,q as ee,tt as _,z as v}from"./index-DMS_dTZa.js";import{A as te,Ct as ne,E as re,Ft as ie,Mt as y,O as b,P as x,Pt as S,Q as C,Sn as w,St as T,Tt as ae,bt as oe,ht as E,j as se,k as ce,t as le,xt as ue}from"./dados-r9WBATI0.js";import{t as de}from"./chunk.UPMWBJLC-CN-IzUJW.js";import{i as D,r as fe,t as O}from"./formulario-C8JkE4Mf.js";import{n as k}from"./campos-j7V2WXhg.js";var A={de:``,ate:``,hospedes:``,quartos:``,diariaMax:``};function j(e){return e.de!==``&&e.ate!==``&&e.ate>e.de}function M(e,t){if(!j(e))return[];let{de:n,ate:r}=e,i=Math.max(0,k(e.hospedes)),a=Math.max(0,k(e.quartos)),o=Math.max(0,w(e.diariaMax)),s=[];for(let e of t.imoveis){if(e.inativo||!ae(e,`temporada`)||i>0&&e.hospedes>0&&e.hospedes<i||a>0&&e.quartos<a)continue;let c=t.tarifasPorImovel.get(e.id??0)??[],l=ne(e,c,n,r),u=l.map(e=>e.valor),d=u.length===0?0:Math.min(...u),f=u.length===0?0:Math.max(...u);if(o>0&&f>o)continue;let p=y(c,n,r,t.minimoNoites),m=oe(e.id??0,n,r,{reservas:t.reservas,locacoes:t.locacoes}),h=l.some(e=>e.valor<=0),g=l.length<p;s.push({imovel:e,codigo:E(e,t.prefixo),noites:l.length,diarias:l,hospedagem:u.reduce((e,t)=>e+t,0),menorDiaria:d,maiorDiaria:f,minimo:p,abaixoDoMinimo:g,semPreco:h,conflito:m,livre:m===void 0&&!h&&!g})}return s.sort((e,t)=>Number(t.livre)-Number(e.livre)||e.hospedagem-t.hospedagem)}function N(e){return e.menorDiaria===e.maiorDiaria?p.consulta.diariaUnica(n(e.menorDiaria)):p.consulta.diariaFaixa(n(e.menorDiaria),n(e.maiorDiaria))}function P(e,t){return`${p.consulta.linhaLivre(e.codigo,v(t.de),v(t.ate),e.noites)}, ${N(e)}, ${p.consulta.minimoNoites(e.minimo)}`}function F(e){let{conflito:t}=e;return t===void 0?e.semPreco?p.consulta.semPreco:e.abaixoDoMinimo?p.consulta.abaixoDoMinimo(e.minimo):``:t.tipo===`locacao`?p.consulta.ocupadaPorContrato(v(t.locacao.fim)):p.consulta.ocupadaPorReserva(v(t.reserva.checkin),v(t.reserva.checkout))}function I(e,t,r){let i=p.consulta;return[i.propostaAbertura(e.imovel.titulo,e.codigo),i.propostaPeriodo(v(t.de),v(t.ate),e.noites),i.propostaDiaria(N(e)),i.propostaTotal(n(e.hospedagem)),...r>0?[i.propostaLimpeza(n(r))]:[],``,i.propostaFecho].join(`
`)}var L=[],R=[],z=[],B=new Map,V=[],H=C,U=o(),W=A;async function G(){let[e,t,n,r,i,a]=await Promise.all([re(),te(),b(),se(),ce(),x()]);L=e,R=t,z=n,B=le(r),V=i,H=a}var K=new de(`Mapa`,G);m(`mapa`,()=>{K.esquecer(),D.esquecer()});function q(){return ue(L).filter(e=>!e.inativo)}function J(){return{imoveis:q(),pessoas:V,ajustes:H}}function Y(e){return V.find(t=>t.id===e)?.nome??``}async function pe(e){e.id===void 0?await G():f(`temporada/${e.id}`)}function X(e,t){W={...W,[e]:t},g()}function Z(e){return e.target.value}async function me(e){let t=await l(I(e,W,H.taxaLimpeza));t===`copiado`&&d(p.consulta.copiada),t===`falhou`&&d(p.consulta.semCaminho,`danger`)}function Q(){return h`
    <div class="mapa__consulta">
      <h2 class="secao">${p.consulta.titulo}</h2>
      <div class="mapa__campos">
        <kk-date-picker
          .valueFormatter=${t}
          name="de"
          label=${p.consulta.de}
          .value=${W.de}
          @kk-change=${e=>{let t=Z(e);W={...W,de:t,...W.ate!==``&&W.ate<=t?{ate:``}:{}},g()}}
        ></kk-date-picker>
        <kk-date-picker
          .valueFormatter=${t}
          name="ate"
          label=${p.consulta.ate}
          .value=${W.ate}
          @kk-change=${e=>X(`ate`,Z(e))}
        ></kk-date-picker>
        <kk-input
          name="hospedes"
          inputmode="numeric"
          label=${p.consulta.hospedes}
          .value=${W.hospedes}
          @kk-input=${e=>X(`hospedes`,Z(e))}
        ></kk-input>
        <kk-input
          name="quartos"
          inputmode="numeric"
          label=${p.consulta.quartos}
          .value=${W.quartos}
          @kk-input=${e=>X(`quartos`,Z(e))}
        ></kk-input>
        <kk-input
          name="diariaMax"
          inputmode="decimal"
          label=${p.consulta.diariaMax}
          .value=${W.diariaMax}
          @kk-input=${e=>X(`diariaMax`,Z(e))}
        ></kk-input>
        <kk-button
          class="mapa__limpar"
          ?disabled=${W===A}
          @click=${()=>{W=A,g()}}
        >
          ${p.consulta.limpar}
        </kk-button>
      </div>
      ${he()}
    </div>
  `}function he(){if(!j(W))return h`<p class="contagem">${p.consulta.dica}</p>`;let e=M(W,{imoveis:L,tarifasPorImovel:B,reservas:R,locacoes:z,prefixo:H.prefixo,minimoNoites:H.minimoNoites});if(e.length===0)return h`<p class="contagem">${p.consulta.semResultado}</p>`;let t=e.filter(e=>e.livre).length;return h`
    <p class="contagem" aria-live="polite">${p.consulta.livres(t)}</p>
    <ul class="mapa__respostas">
      ${e.map(ge)}
    </ul>
  `}function ge(e){return e.livre?h`
    <li class="mapa__resposta" data-livre="sim">
      <span class="mapa__resposta-texto">
        <span>${P(e,W)}</span>
        <span class="mapa__resposta-sub">
          ${e.imovel.titulo} · ${p.consulta.total(n(e.hospedagem))}
        </span>
      </span>
      <span class="mapa__resposta-acoes">
        <kk-button size="small" variant="primary" @click=${()=>void me(e)}>
          <kk-icon slot="prefix" name="brand-whatsapp"></kk-icon>${p.consulta.enviarProposta}
        </kk-button>
        <kk-button
          size="small"
          @click=${()=>O(J(),{...e.imovel.id===void 0?{}:{imovelId:e.imovel.id},checkin:W.de,checkout:W.ate})}
        >
          <kk-icon slot="prefix" name="plus"></kk-icon>${p.consulta.reservar}
        </kk-button>
      </span>
    </li>
  `:h`
      <li class="mapa__resposta" data-livre="nao">
        <span class="mapa__resposta-texto">
          <span>${e.codigo} · ${e.imovel.titulo}</span>
          <span class="mapa__resposta-sub">${F(e)}</span>
        </span>
        <span class="linha__selo">${p.consulta.ocupada}</span>
      </li>
    `}function $(){let[e=0,t=1]=U.split(`-`).map(Number);return s(e,t)}function _e(e){let t=i(e);return c(t===0?7:t).charAt(0).toUpperCase()}function ve(e,t){return z.find(n=>n.imovel_id===e&&n.status===`ativa`&&T(t,n.inicio,n.fim))}function ye(t,n,r,o){let s=E(t,H.prefixo),c=v(n),l=i(n)===0||i(n)===6;if(r!==void 0){let e=r.checkin===n||n===`${U}-01`;return h`
      <button
        type="button"
        class="mapa__noite"
        data-status=${r.status}
        ?data-hoje=${n===o}
        aria-label=${p.mapa.ocupadaPor(s,c,Y(r.cliente_id),p.statusReserva[r.status])}
        title=${p.mapa.ocupadaPor(s,c,Y(r.cliente_id),p.statusReserva[r.status])}
        @click=${()=>f(`temporada/${r.id??0}`)}
      >
        ${e?a(Y(r.cliente_id)).charAt(0):_}
      </button>
    `}return ve(t.id??0,n)===void 0?h`
    <button
      type="button"
      class="mapa__noite"
      data-status="livre"
      ?data-fim-de-semana=${l}
      ?data-hoje=${n===o}
      ?disabled=${n<o}
      aria-label=${p.mapa.livreEm(s,c)}
      title=${p.mapa.livreEm(s,c)}
      @click=${()=>O(J(),{...t.id===void 0?{}:{imovelId:t.id},checkin:n,checkout:e(n,Math.max(1,H.minimoNoites))})}
    ></button>
  `:h`
      <span
        class="mapa__noite"
        data-status="contrato"
        ?data-hoje=${n===o}
        role="img"
        aria-label=${p.mapa.contratoEm(s,c)}
        title=${p.mapa.contratoEm(s,c)}
      ></span>
    `}function be(){let e=[[`livre`,p.mapa.legendaLivre],[`pre`,p.mapa.legendaPre],[`confirmada`,p.mapa.legendaConfirmada],[`hospedada`,p.mapa.legendaHospedada],[`concluida`,p.statusReserva.concluida],[`contrato`,p.mapa.legendaContrato]];return h`
    <ul class="mapa__legenda">
      ${e.map(([e,t])=>h`
          <li><span class="mapa__amostra" data-status=${e}></span>${t}</li>
        `)}
    </ul>
  `}function xe(){let e=q();if(e.length===0)return h`
      <kk-empty-state icon="calendar-month" heading=${p.mapa.semTemporada}>
        ${p.mapa.semTemporadaTexto}
        <kk-button slot="action" variant="primary" @click=${()=>f(`imoveis`)}>${p.mapa.irAosImoveis}</kk-button>
      </kk-empty-state>
    `;let t=ee(U),n=r(),i=S(R,t),a=ie(R,e.length,t,n);return h`
    <div class="mapa__mes">
      <kk-icon-button
        name="chevron-left"
        label=${p.mapa.mesAnterior}
        @click=${()=>{U=u(U,-1),g()}}
      ></kk-icon-button>
      <h2 class="mapa__titulo" aria-live="polite">${$()}</h2>
      <kk-icon-button
        name="chevron-right"
        label=${p.mapa.mesSeguinte}
        @click=${()=>{U=u(U,1),g()}}
      ></kk-icon-button>
      ${U===o()?_:h`
            <kk-button
              size="small"
              @click=${()=>{U=o(),g()}}
            >
              ${p.mapa.hoje}
            </kk-button>
          `}
    </div>
    <p class="contagem">
      ${p.mapa.ocupacaoDoMes(a.ocupacaoPct,a.noitesVendidas,a.noitesDisponiveis)}
    </p>

    <div class="mapa__rolagem" tabindex="0" role="region" aria-label=${$()}>
      <table class="mapa__grade">
        <thead>
          <tr>
            <th scope="col" class="mapa__casa">${p.mapa.imovel}</th>
            ${t.map(e=>h`
                <th scope="col" class="mapa__dia" ?data-hoje=${e===n}>
                  <span>${_e(e)}</span>${Number(e.slice(8))}
                </th>
              `)}
          </tr>
        </thead>
        <tbody>
          ${e.map(e=>{let r=i.get(e.id??0);return h`
              <tr>
                <th scope="row" class="mapa__casa">
                  <a href=${`#/imoveis/${e.id??0}`} title=${e.titulo}>
                    ${E(e,H.prefixo)}
                  </a>
                </th>
                ${t.map(t=>h`<td>${ye(e,t,r?.get(t),n)}</td>`)}
              </tr>
            `})}
        </tbody>
      </table>
    </div>
    ${be()}
    <p class="formulario__dica">${p.mapa.explicacao}</p>
  `}var Se={aoVoltar:()=>D.aoVoltar(),acoes(){if(K.terminou)return h`
      <kk-icon-button name="plus" label=${p.reservas.nova} @click=${()=>O(J())}></kk-icon-button>
    `},conteudo(){let e=K.espera();return e===null?h`
      ${Q()} ${xe()} ${fe(pe)}
    `:e}};export{Se as telaMapa};