import{G as e,H as t,L as n,N as r,ht as i,j as a,mt as o,nt as s,pt as c,tt as l}from"./index-DMS_dTZa.js";import{A as ee,E as u,M as d,N as f,O as p,Ot as m,P as h,Q as g,Sn as te,T as ne,U as _,Vt as re,h as v,ht as ie,k as ae,lt as y,nn as oe,rt as b,tt as x}from"./dados-r9WBATI0.js";import{t as se}from"./chunk.UPMWBJLC-CN-IzUJW.js";import{t as ce}from"./dialogo-BQkhnses.js";import{a as S,c as C,o as w,s as le,t as ue}from"./cadastro-D-BDvkgp.js";import{i as de,t as fe}from"./negocio-DTqYkRhx.js";import{n as pe,r as T,t as me}from"./formulario-CfKflruZ.js";import{n as E,r as D,t as O}from"./campos-j7V2WXhg.js";var k=ue(`Clientes, a busca`),{alterar:A,conferidos:j}=k;function M(e,t){k.abrir(t===void 0?{cliente_id:e,ativo:!0,finalidade:`venda`,tipos:[],quartos_min:``,vagas_min:``,hospedes_min:``,preco_max:``,local:``,comodidades:[],observacoes:``}:{...t.id===void 0?{}:{id:t.id},cliente_id:t.cliente_id,ativo:t.ativo,finalidade:t.finalidade,tipos:[...t.tipos],quartos_min:D(t.quartos_min),vagas_min:D(t.vagas_min),hospedes_min:D(t.hospedes_min),preco_max:n(t.preco_max),local:t.local,comodidades:[...t.comodidades],observacoes:t.observacoes})}function N(e,t,n,r){return e.filter(e=>e===n?r:t.includes(e))}function P(e,t,n,r,i,a,o){return s`
    <fieldset class="caixas" data-grupo=${e}>
      <legend class="caixas__titulo">${t}</legend>
      ${r.map(e=>s`
          <kk-checkbox
            value=${e}
            ?checked=${i.includes(e)}
            @kk-change=${t=>o(N(r,i,e,le(t)))}
          >
            ${a(e)}
          </kk-checkbox>
        `)}
      <p class="caixas__ajuda">${n}</p>
    </fieldset>
  `}async function F(e,t){await k.gravar({operacao:()=>_({...e.id===void 0?{}:{id:e.id},cliente_id:e.cliente_id,finalidade:e.finalidade,tipos:e.tipos,quartos_min:E(e.quartos_min),vagas_min:E(e.vagas_min),hospedes_min:e.finalidade===`temporada`?E(e.hospedes_min):0,preco_max:te(e.preco_max),local:e.local,comodidades:e.comodidades,observacoes:e.observacoes,ativo:e.ativo}),feito:a.clientes.buscaSalva,falha:a.clientes.buscaNaoSalva,depois:t})}function I(e){return k.desenhar(t=>({classe:`busca-form`,titulo:t.id===void 0?a.clientes.registrarBusca:a.clientes.editarBusca,salvar:t=>F(t,e),corpo:s`
      <kk-select
        name="finalidade"
        label=${a.clientes.finalidade}
        help-text=${a.clientes.finalidadeAjuda}
        .value=${t.finalidade}
        @kk-change=${e=>{let t=b.find(t=>t===C(e));t!==void 0&&(A({finalidade:t}),c())}}
      >
        ${b.map(e=>s`<kk-option value=${e}>${a.finalidades[e]}</kk-option>`)}
      </kk-select>

      ${O(`preco_max`,{rotulo:a.clientes.precoMax,ajuda:a.clientes.precoMaxAjuda,modo:`decimal`,valor:t.preco_max,conferidos:j,aoMudar:e=>A({preco_max:e})})}
      ${O(`local`,{rotulo:a.clientes.local,ajuda:a.clientes.localAjuda,palavras:!0,valor:t.local,conferidos:j,aoMudar:e=>A({local:e})})}

      <div class="formulario__par">
        ${O(`quartos_min`,{rotulo:a.clientes.quartos,modo:`numeric`,valor:t.quartos_min,conferidos:j,aoMudar:e=>A({quartos_min:e})})}
        ${O(`vagas_min`,{rotulo:a.clientes.vagas,modo:`numeric`,valor:t.vagas_min,conferidos:j,aoMudar:e=>A({vagas_min:e})})}
      </div>

      ${t.finalidade===`temporada`?O(`hospedes_min`,{rotulo:a.clientes.hospedes,modo:`numeric`,valor:t.hospedes_min,conferidos:j,aoMudar:e=>A({hospedes_min:e})}):l}

      ${P(`tipos`,a.clientes.tipos,a.clientes.tiposAjuda,y,t.tipos,e=>a.tiposDeImovel[e],e=>A({tipos:e}))}
      ${P(`comodidades`,a.clientes.comodidades,a.clientes.comodidadesAjuda,x,t.comodidades,e=>a.comodidades[e],e=>A({comodidades:e}))}

      ${O(`observacoes`,{rotulo:a.clientes.observacoes,linhas:3,valor:t.observacoes,conferidos:j,aoMudar:e=>A({observacoes:e})})}
    `}))}var L=[],R=[],z=[],B=[],V={},H=g,U=``;async function W(){let[e,t,n,r,i,a,o,s]=await Promise.all([ae(),u(),ne(),f(),ee(),p(),d(),h()]);L=e,R=t,z=n,B=r,V={reservas:i,locacoes:a,vendas:o},H=s}var G=new se(`Clientes`,W);o(`clientes`,()=>{G.esquecer(),k.esquecer(),T.esquecer(),U=``});var K=e=>ie({id:e},H.prefixo),q=e=>R.find(t=>t.id===e),J=()=>L.filter(e=>e.papeis.includes(`cliente`));function Y(e){let t=Number(e.args[0]);return Number.isInteger(t)&&t>0?J().find(e=>e.id===t):void 0}var X=e=>z.find(t=>t.cliente_id===e);function Z(e){return e===void 0||!e.ativo?[]:m(e,R,V,B)}var Q=fe({nome:`Clientes`,recarregar:W,falha:()=>a.clientes.buscaNaoSalva});function he(e){return Q(()=>_({...e,ativo:!e.ativo}),e.ativo?a.clientes.buscaPausada:a.clientes.buscaRetomada)}async function ge(e){let t=e.id;t!==void 0&&await ce({titulo:a.clientes.excluirBuscaTitulo,texto:a.clientes.excluirBuscaTexto,rotuloConfirmar:a.acoes.excluir,variante:`danger`})&&await Q(()=>v(t),a.clientes.buscaExcluida,{falha:()=>a.clientes.buscaNaoExcluida})}function $(e,t){me({imoveis:R.filter(e=>!e.inativo),clientes:J(),prefixo:H.prefixo},{cliente_id:e.id??0,...t?.id===void 0?{}:{imovel_id:t.id}})}function _e(e){if(e===void 0)return a.clientes.semBusca;let n=[a.finalidades[e.finalidade]];return e.preco_max>0&&n.push(a.clientes.ateValor(t(e.preco_max))),e.local!==``&&n.push(e.local),n.push(e.ativo?a.clientes.servem(Z(e).length):a.clientes.pausada),n.join(` · `)}function ve(e){return s`
    <button class="linha" data-cliente=${e.id??0} @click=${()=>i(`clientes/${e.id??0}`)}>
      <kk-icon class="linha__icone" name="user-search"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${e.nome}</span>
        <span class="linha__sub">${_e(X(e.id??0))}</span>
      </span>
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function ye(){let e=J();if(e.length===0)return s`
      <kk-empty-state icon="user-search" heading=${a.clientes.vazio}>
        ${a.clientes.vazioTexto}
        <kk-button slot="action" variant="primary" @click=${()=>i(`pessoas`)}>
          <kk-icon slot="prefix" name="users"></kk-icon>${a.clientes.irParaPessoas}
        </kk-button>
      </kk-empty-state>
    `;let t=e.filter(e=>r(U,e.nome,e.telefone)).sort((e,t)=>Number(X(t.id??0)?.ativo===!0)-Number(X(e.id??0)?.ativo===!0));return s`
    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        label=${a.clientes.buscar}
        clearable
        .value=${U}
        @kk-input=${e=>{U=C(e),c()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>
    <p class="contagem" aria-live="polite">${a.clientes.contagem(t.length)}</p>
    ${t.length===0?s`<kk-empty-state>${a.clientes.nenhumAchado}</kk-empty-state>`:s`<div class="lista">${t.map(ve)}</div>`}
  `}function be(e){return s`
    <dl class="clientes__dados">
      ${w(a.clientes.finalidade,a.finalidades[e.finalidade])}
      ${w(a.clientes.precoMax,e.preco_max>0?t(e.preco_max):``)}
      ${w(a.clientes.local,e.local)}
      ${w(a.clientes.procuraTipos,e.tipos.map(e=>a.tiposDeImovel[e]).join(`, `))}
      ${w(a.clientes.quartos,e.quartos_min>0?String(e.quartos_min):``)}
      ${w(a.clientes.vagas,e.vagas_min>0?String(e.vagas_min):``)}
      ${w(a.clientes.hospedes,e.hospedes_min>0?String(e.hospedes_min):``)}
      ${w(a.clientes.procuraComodidades,e.comodidades.map(e=>a.comodidades[e]).join(`, `))}
      ${w(a.clientes.observacoes,e.observacoes)}
    </dl>
  `}function xe(e,t){return t===void 0?s`
      <h2 class="secao">${a.clientes.secaoBusca}</h2>
      <p class="contagem">${a.clientes.semBuscaAtiva}</p>
      <div class="clientes__acoes">
        <kk-button variant="primary" @click=${()=>M(e.id??0,void 0)}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${a.clientes.registrarBusca}
        </kk-button>
      </div>
    `:s`
    <h2 class="secao">${a.clientes.secaoBusca}</h2>
    ${t.ativo?l:s`<p class="clientes__alerta" role="status"><kk-icon name="player-pause"></kk-icon>${a.clientes.pausadaAviso}</p>`}
    ${be(t)}
    <div class="clientes__acoes">
      <kk-button @click=${()=>M(e.id??0,t)}>
        <kk-icon slot="prefix" name="pencil"></kk-icon>${a.clientes.editarBusca}
      </kk-button>
      <kk-button @click=${()=>void he(t)}>
        <kk-icon slot="prefix" name=${t.ativo?`player-pause`:`player-play`}></kk-icon>${t.ativo?a.clientes.pausar:a.clientes.retomar}
      </kk-button>
      <kk-button variant="danger" outline @click=${()=>void ge(t)}>
        <kk-icon slot="prefix" name="trash"></kk-icon>${a.clientes.excluirBusca}
      </kk-button>
    </div>
  `}function Se(e,n){if(n===void 0||!n.ativo)return l;let r=Z(n);return s`
    <h2 class="secao">${a.clientes.secaoMatch}</h2>
    ${r.length===0?s`<p class="contagem" data-match-vazio>${a.clientes.matchVazio}</p>`:s`
          <div class="lista" data-match>
            ${r.map(r=>{let o=re(r,n.finalidade);return s`
                <div class="clientes__match">
                  <button class="linha" data-imovel=${r.id??0} @click=${()=>i(`imoveis/${r.id??0}`)}>
                    <kk-icon class="linha__icone" name="building-community"></kk-icon>
                    <span class="linha__texto">
                      <span class="linha__rotulo">${K(r.id??0)} · ${r.titulo}</span>
                      <span class="linha__sub">${a.clientes.preco(o>0?t(o):``)}${r.bairro===``?``:` · ${r.bairro}`}</span>
                    </span>
                    <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
                  </button>
                  <kk-button size="small" @click=${()=>$(e,r)}>
                    <kk-icon slot="prefix" name="door-enter"></kk-icon>${a.clientes.agendar}
                  </kk-button>
                </div>
              `})}
          </div>
        `}
  `}function Ce(t){let n=oe(B,t.id??0);return s`
    <h2 class="secao">${a.clientes.secaoVisitas}</h2>
    <div class="clientes__acoes">
      <kk-button @click=${()=>$(t)}>
        <kk-icon slot="prefix" name="door-enter"></kk-icon>${a.clientes.agendar}
      </kk-button>
    </div>
    ${n.length===0?s`<p class="contagem">${a.clientes.semVisitas}</p>`:s`
          <ol class="clientes__visitas">
            ${n.map(t=>s`
                <li data-status=${t.status}>
                  <strong>${e(t.quando)}</strong> · ${K(t.imovel_id)}${q(t.imovel_id)?.titulo===void 0?``:` · ${q(t.imovel_id)?.titulo}`}
                  <span class="linha__selo">${a.statusVisita[t.status]}${t.feedback===``?``:` · ${a.feedbacks[t.feedback]}`}</span>
                </li>
              `)}
          </ol>
        `}
  `}function we(e){let t=X(e.id??0);return s`
    <div class="clientes">
      <dl class="clientes__dados">
        ${w(a.clientes.contato,S(e))}
        ${w(a.pessoas.email,e.email)}
        ${w(a.pessoas.observacoes,e.observacoes)}
      </dl>

      ${xe(e,t)} ${Se(e,t)} ${Ce(e)}
    </div>
  `}var Te={titulo(e){if(e.args.length!==0&&G.terminou)return Y(e)?.nome},voltarPara(e){return e.args.length===0?`home`:`clientes`},aoVoltar:()=>k.aoVoltar()||T.aoVoltar(),conteudo(e){let t=G.espera();if(t!==null)return t;let n=e.args.length===0?ye():(()=>{let t=Y(e);return t===void 0?de(a.clientes.naoAchado,a.clientes.voltarAosClientes,`clientes`):we(t)})();return s`
      ${n} ${I(W)}
      ${pe(W)}
    `}};export{Te as telaClientes};