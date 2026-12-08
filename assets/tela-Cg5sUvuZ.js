import{$ as e,A as t,B as n,G as r,H as i,K as a,Q as o,R as s,V as c,Z as l,dt as u,et as d,ht as f,j as p,m,mt as h,q as g,tt as _,z as v}from"./index-BzhAS1Z3.js";import{t as y}from"./dinheiro-Dqsv8I51.js";import{t as ee}from"./chunk.UPMWBJLC-D9ubzPg5.js";import{A as te,Ct as b,E as x,Ft as S,Mt as ne,O as re,P as ie,Pt as ae,Q as oe,St as se,Tt as ce,bt as le,ht as C,j as ue,k as de,t as w,xt as fe}from"./dados-D4uE4RIf.js";import{n as T}from"./compartilhar-C8L0mJx3.js";import{a as E,i as D,r as pe,t as O}from"./formulario-9KNDdmxI.js";import{n as k}from"./campos-Ja55mrpf.js";var A={de:``,ate:``,hospedes:``,quartos:``,diariaMax:``};function j(e){return e.de!==``&&e.ate!==``&&e.ate>e.de}function M(e,t){if(!j(e))return[];let{de:n,ate:r}=e,i=Math.max(0,k(e.hospedes)),a=Math.max(0,k(e.quartos)),o=Math.max(0,y(e.diariaMax)),s=[];for(let e of t.imoveis){if(e.inativo||!ce(e,`temporada`)||i>0&&e.hospedes>0&&e.hospedes<i||a>0&&e.quartos<a)continue;let c=t.tarifasPorImovel.get(e.id??0)??[],l=b(e,c,n,r),u=l.map(e=>e.valor),d=u.length===0?0:Math.min(...u),f=u.length===0?0:Math.max(...u);if(o>0&&f>o)continue;let p=ne(c,n,r,t.minimoNoites),m=le(e.id??0,n,r,{reservas:t.reservas,locacoes:t.locacoes}),h=l.some(e=>e.valor<=0),g=l.length<p;s.push({imovel:e,codigo:C(e,t.prefixo),noites:l.length,diarias:l,hospedagem:u.reduce((e,t)=>e+t,0),menorDiaria:d,maiorDiaria:f,minimo:p,abaixoDoMinimo:g,semPreco:h,conflito:m,livre:m===void 0&&!h&&!g})}return s.sort((e,t)=>Number(t.livre)-Number(e.livre)||e.hospedagem-t.hospedagem)}function N(e){return e.menorDiaria===e.maiorDiaria?t.consulta.diariaUnica(c(e.menorDiaria)):t.consulta.diariaFaixa(c(e.menorDiaria),c(e.maiorDiaria))}function P(e,n){return`${t.consulta.linhaLivre(e.codigo,s(n.de),s(n.ate),e.noites)}, ${N(e)}, ${t.consulta.minimoNoites(e.minimo)}`}function F(e){let{conflito:n}=e;return n===void 0?e.semPreco?t.consulta.semPreco:e.abaixoDoMinimo?t.consulta.abaixoDoMinimo(e.minimo):``:n.tipo===`locacao`?t.consulta.ocupadaPorContrato(s(n.locacao.fim)):t.consulta.ocupadaPorReserva(s(n.reserva.checkin),s(n.reserva.checkout))}function I(e,n,r){let i=t.consulta;return[i.propostaAbertura(e.imovel.titulo,e.codigo),i.propostaPeriodo(s(n.de),s(n.ate),e.noites),i.propostaDiaria(N(e)),i.propostaTotal(c(e.hospedagem)),...r>0?[i.propostaLimpeza(c(r))]:[],``,i.propostaFecho].join(`
`)}var L=[],R=[],z=[],B=new Map,V=[],H=oe,U=l(),W=A;async function G(){let[e,t,n,r,i,a]=await Promise.all([x(),te(),re(),ue(),de(),ie()]);L=e,R=t,z=n,B=w(r),V=i,H=a}var K=new ee(`Mapa`,G);h(`mapa`,()=>{K.esquecer(),D()});function q(){return fe(L).filter(e=>!e.inativo)}function J(){return{imoveis:q(),pessoas:V,ajustes:H}}function Y(e){return V.find(t=>t.id===e)?.nome??``}async function me(e){e.id===void 0?(await G(),u()):f(`temporada/${e.id}`)}function X(e,t){W={...W,[e]:t},u()}function Z(e){return e.target.value}async function he(e){let n=await T(I(e,W,H.taxaLimpeza));n===`copiado`&&m(t.consulta.copiada),n===`falhou`&&m(t.consulta.semCaminho,`danger`)}function ge(){return _`
    <div class="mapa__consulta">
      <h2 class="secao">${t.consulta.titulo}</h2>
      <div class="mapa__campos">
        <kk-date-picker
          .valueFormatter=${v}
          name="de"
          label=${t.consulta.de}
          .value=${W.de}
          @kk-change=${e=>{let t=Z(e);W={...W,de:t,...W.ate!==``&&W.ate<=t?{ate:``}:{}},u()}}
        ></kk-date-picker>
        <kk-date-picker
          .valueFormatter=${v}
          name="ate"
          label=${t.consulta.ate}
          .value=${W.ate}
          @kk-change=${e=>X(`ate`,Z(e))}
        ></kk-date-picker>
        <kk-input
          name="hospedes"
          inputmode="numeric"
          label=${t.consulta.hospedes}
          .value=${W.hospedes}
          @kk-input=${e=>X(`hospedes`,Z(e))}
        ></kk-input>
        <kk-input
          name="quartos"
          inputmode="numeric"
          label=${t.consulta.quartos}
          .value=${W.quartos}
          @kk-input=${e=>X(`quartos`,Z(e))}
        ></kk-input>
        <kk-input
          name="diariaMax"
          inputmode="decimal"
          label=${t.consulta.diariaMax}
          .value=${W.diariaMax}
          @kk-input=${e=>X(`diariaMax`,Z(e))}
        ></kk-input>
        <kk-button
          class="mapa__limpar"
          ?disabled=${W===A}
          @click=${()=>{W=A,u()}}
        >
          ${t.consulta.limpar}
        </kk-button>
      </div>
      ${Q()}
    </div>
  `}function Q(){if(!j(W))return _`<p class="contagem">${t.consulta.dica}</p>`;let e=M(W,{imoveis:L,tarifasPorImovel:B,reservas:R,locacoes:z,prefixo:H.prefixo,minimoNoites:H.minimoNoites});if(e.length===0)return _`<p class="contagem">${t.consulta.semResultado}</p>`;let n=e.filter(e=>e.livre).length;return _`
    <p class="contagem" aria-live="polite">${t.consulta.livres(n)}</p>
    <ul class="mapa__respostas">
      ${e.map(_e)}
    </ul>
  `}function _e(e){return e.livre?_`
    <li class="mapa__resposta" data-livre="sim">
      <span class="mapa__resposta-texto">
        <span>${P(e,W)}</span>
        <span class="mapa__resposta-sub">
          ${e.imovel.titulo} · ${t.consulta.total(c(e.hospedagem))}
        </span>
      </span>
      <span class="mapa__resposta-acoes">
        <kk-button size="small" variant="primary" @click=${()=>void he(e)}>
          <kk-icon slot="prefix" name="brand-whatsapp"></kk-icon>${t.consulta.enviarProposta}
        </kk-button>
        <kk-button
          size="small"
          @click=${()=>O(J(),{...e.imovel.id===void 0?{}:{imovelId:e.imovel.id},checkin:W.de,checkout:W.ate})}
        >
          <kk-icon slot="prefix" name="plus"></kk-icon>${t.consulta.reservar}
        </kk-button>
      </span>
    </li>
  `:_`
      <li class="mapa__resposta" data-livre="nao">
        <span class="mapa__resposta-texto">
          <span>${e.codigo} · ${e.imovel.titulo}</span>
          <span class="mapa__resposta-sub">${F(e)}</span>
        </span>
        <span class="linha__selo">${t.consulta.ocupada}</span>
      </li>
    `}function $(){let[e=0,t=1]=U.split(`-`).map(Number);return i(e,t)}function ve(e){let t=r(e);return n(t===0?7:t).charAt(0).toUpperCase()}function ye(e,t){return z.find(n=>n.imovel_id===e&&n.status===`ativa`&&se(t,n.inicio,n.fim))}function be(e,n,i,a){let c=C(e,H.prefixo),l=s(n),u=r(n)===0||r(n)===6;if(i!==void 0){let e=i.checkin===n||n===`${U}-01`;return _`
      <button
        type="button"
        class="mapa__noite"
        data-status=${i.status}
        ?data-hoje=${n===a}
        aria-label=${t.mapa.ocupadaPor(c,l,Y(i.cliente_id),t.statusReserva[i.status])}
        title=${t.mapa.ocupadaPor(c,l,Y(i.cliente_id),t.statusReserva[i.status])}
        @click=${()=>f(`temporada/${i.id??0}`)}
      >
        ${e?p(Y(i.cliente_id)).charAt(0):d}
      </button>
    `}return ye(e.id??0,n)===void 0?_`
    <button
      type="button"
      class="mapa__noite"
      data-status="livre"
      ?data-fim-de-semana=${u}
      ?data-hoje=${n===a}
      ?disabled=${n<a}
      aria-label=${t.mapa.livreEm(c,l)}
      title=${t.mapa.livreEm(c,l)}
      @click=${()=>O(J(),{...e.id===void 0?{}:{imovelId:e.id},checkin:n,checkout:o(n,Math.max(1,H.minimoNoites))})}
    ></button>
  `:_`
      <span
        class="mapa__noite"
        data-status="contrato"
        ?data-hoje=${n===a}
        role="img"
        aria-label=${t.mapa.contratoEm(c,l)}
        title=${t.mapa.contratoEm(c,l)}
      ></span>
    `}function xe(){let e=[[`livre`,t.mapa.legendaLivre],[`pre`,t.mapa.legendaPre],[`confirmada`,t.mapa.legendaConfirmada],[`hospedada`,t.mapa.legendaHospedada],[`concluida`,t.statusReserva.concluida],[`contrato`,t.mapa.legendaContrato]];return _`
    <ul class="mapa__legenda">
      ${e.map(([e,t])=>_`
          <li><span class="mapa__amostra" data-status=${e}></span>${t}</li>
        `)}
    </ul>
  `}function Se(){let n=q();if(n.length===0)return _`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="calendar-month"></kk-icon>
        <strong>${t.mapa.semTemporada}</strong>
        <p>${t.mapa.semTemporadaTexto}</p>
        <kk-button variant="primary" @click=${()=>f(`imoveis`)}>${t.mapa.irAosImoveis}</kk-button>
      </div>
    `;let r=a(U),i=g(),o=ae(R,r),s=S(R,n.length,r,i);return _`
    <div class="mapa__mes">
      <kk-icon-button
        name="chevron-left"
        label=${t.mapa.mesAnterior}
        @click=${()=>{U=e(U,-1),u()}}
      ></kk-icon-button>
      <h2 class="mapa__titulo" aria-live="polite">${$()}</h2>
      <kk-icon-button
        name="chevron-right"
        label=${t.mapa.mesSeguinte}
        @click=${()=>{U=e(U,1),u()}}
      ></kk-icon-button>
      ${U===l()?d:_`
            <kk-button
              size="small"
              @click=${()=>{U=l(),u()}}
            >
              ${t.mapa.hoje}
            </kk-button>
          `}
    </div>
    <p class="contagem">
      ${t.mapa.ocupacaoDoMes(s.ocupacaoPct,s.noitesVendidas,s.noitesDisponiveis)}
    </p>

    <div class="mapa__rolagem" tabindex="0" role="region" aria-label=${$()}>
      <table class="mapa__grade">
        <thead>
          <tr>
            <th scope="col" class="mapa__casa">${t.mapa.imovel}</th>
            ${r.map(e=>_`
                <th scope="col" class="mapa__dia" ?data-hoje=${e===i}>
                  <span>${ve(e)}</span>${Number(e.slice(8))}
                </th>
              `)}
          </tr>
        </thead>
        <tbody>
          ${n.map(e=>{let t=o.get(e.id??0);return _`
              <tr>
                <th scope="row" class="mapa__casa">
                  <a href=${`#/imoveis/${e.id??0}`} title=${e.titulo}>
                    ${C(e,H.prefixo)}
                  </a>
                </th>
                ${r.map(n=>_`<td>${be(e,n,t?.get(n),i)}</td>`)}
              </tr>
            `})}
        </tbody>
      </table>
    </div>
    ${xe()}
    <p class="formulario__dica">${t.mapa.explicacao}</p>
  `}var Ce={aoVoltar(){return E()?(D(),!0):!1},acoes(){if(K.terminou)return _`
      <kk-icon-button name="plus" label=${t.reservas.nova} @click=${()=>O(J())}></kk-icon-button>
    `},conteudo(){let e=K.espera();return e===null?_`
      ${ge()} ${Se()} ${E()?pe(me):d}
    `:e}};export{Ce as telaMapa};