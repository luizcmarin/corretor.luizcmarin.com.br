import{A as e,I as t,M as n,V as r,W as i,dt as a,et as o,ht as s,m as c,mt as ee,tt as l}from"./index-BzhAS1Z3.js";import{t as te}from"./dinheiro-Dqsv8I51.js";import{t as ne}from"./chunk.UPMWBJLC-D9ubzPg5.js";import{A as re,E as u,M as d,N as ie,O as ae,Ot as oe,P as f,Q as se,T as ce,U as p,Vt as le,h as ue,ht as de,k as fe,lt as m,nn as h,rt as g,tt as pe}from"./dados-D4uE4RIf.js";import{t as me}from"./dialogo-dvkNtwiS.js";import{i as _,n as v,r as he,t as ge}from"./ficha-h4iwbQjg.js";import{i as y,n as _e,r as b,t as ve}from"./formulario-DGds-qP2.js";import{n as x,r as S,t as C}from"./campos-Ja55mrpf.js";var w=null,T=``,E=new Set;function D(){return w!==null}function O(){w=null,T=``,a()}function k(e,n){w=n===void 0?{cliente_id:e,ativo:!0,finalidade:`venda`,tipos:[],quartos_min:``,vagas_min:``,hospedes_min:``,preco_max:``,local:``,comodidades:[],observacoes:``}:{...n.id===void 0?{}:{id:n.id},cliente_id:n.cliente_id,ativo:n.ativo,finalidade:n.finalidade,tipos:[...n.tipos],quartos_min:S(n.quartos_min),vagas_min:S(n.vagas_min),hospedes_min:S(n.hospedes_min),preco_max:t(n.preco_max),local:n.local,comodidades:[...n.comodidades],observacoes:n.observacoes},T=``,E.clear(),a()}function A(e){w!==null&&(w={...w,...e})}function j(e,t,n,r){return e.filter(e=>e===n?r:t.includes(e))}function M(e,t,n,r,i,a,o){return l`
    <fieldset class="caixas" data-grupo=${e}>
      <legend class="caixas__titulo">${t}</legend>
      ${r.map(e=>l`
          <kk-checkbox
            value=${e}
            ?checked=${i.includes(e)}
            @kk-change=${t=>o(j(r,i,e,he(t)))}
          >
            ${a(e)}
          </kk-checkbox>
        `)}
      <p class="caixas__ajuda">${n}</p>
    </fieldset>
  `}async function N(t){let n=w;if(n!==null){try{await p({...n.id===void 0?{}:{id:n.id},cliente_id:n.cliente_id,finalidade:n.finalidade,tipos:n.tipos,quartos_min:x(n.quartos_min),vagas_min:x(n.vagas_min),hospedes_min:n.finalidade===`temporada`?x(n.hospedes_min):0,preco_max:te(n.preco_max),local:n.local,comodidades:n.comodidades,observacoes:n.observacoes,ativo:n.ativo})}catch(t){console.error(`Clientes: a busca não foi gravada.`,t),T=e.clientes.buscaNaoSalva,a();return}w=null,c(e.clientes.buscaSalva),await t()}}function P(t){let n=w;return n===null?l``:l`
    <kk-dialog
      open
      class="busca-form"
      label=${n.id===void 0?e.clientes.registrarBusca:e.clientes.editarBusca}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&O()}}
    >
      <div class="formulario">
        <kk-select
          name="finalidade"
          label=${e.clientes.finalidade}
          help-text=${e.clientes.finalidadeAjuda}
          .value=${n.finalidade}
          @kk-change=${e=>{let t=g.find(t=>t===_(e));t!==void 0&&(A({finalidade:t}),a())}}
        >
          ${g.map(t=>l`<kk-option value=${t}>${e.finalidades[t]}</kk-option>`)}
        </kk-select>

        ${C(`preco_max`,{rotulo:e.clientes.precoMax,ajuda:e.clientes.precoMaxAjuda,modo:`decimal`,valor:n.preco_max,conferidos:E,aoMudar:e=>A({preco_max:e})})}
        ${C(`local`,{rotulo:e.clientes.local,ajuda:e.clientes.localAjuda,palavras:!0,valor:n.local,conferidos:E,aoMudar:e=>A({local:e})})}

        <div class="formulario__par">
          ${C(`quartos_min`,{rotulo:e.clientes.quartos,modo:`numeric`,valor:n.quartos_min,conferidos:E,aoMudar:e=>A({quartos_min:e})})}
          ${C(`vagas_min`,{rotulo:e.clientes.vagas,modo:`numeric`,valor:n.vagas_min,conferidos:E,aoMudar:e=>A({vagas_min:e})})}
        </div>

        ${n.finalidade===`temporada`?C(`hospedes_min`,{rotulo:e.clientes.hospedes,modo:`numeric`,valor:n.hospedes_min,conferidos:E,aoMudar:e=>A({hospedes_min:e})}):o}

        ${M(`tipos`,e.clientes.tipos,e.clientes.tiposAjuda,m,n.tipos,t=>e.tiposDeImovel[t],e=>A({tipos:e}))}
        ${M(`comodidades`,e.clientes.comodidades,e.clientes.comodidadesAjuda,pe,n.comodidades,t=>e.comodidades[t],e=>A({comodidades:e}))}

        ${C(`observacoes`,{rotulo:e.clientes.observacoes,linhas:3,valor:n.observacoes,conferidos:E,aoMudar:e=>A({observacoes:e})})}

        ${T===``?o:l`<p class="erro" role="alert">${T}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        <kk-button @click=${O}>${e.acoes.cancelar}</kk-button>
        <kk-button variant="primary" @click=${()=>void N(t)}>
          <kk-icon slot="prefix" name="check"></kk-icon>${e.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}var F=[],I=[],L=[],R=[],z={},B=se,V=``;async function H(){let[e,t,n,r,i,a,o,s]=await Promise.all([fe(),u(),ce(),ie(),re(),ae(),d(),f()]);F=e,I=t,L=n,R=r,z={reservas:i,locacoes:a,vendas:o},B=s}var U=new ne(`Clientes`,H);ee(`clientes`,()=>{U.esquecer(),O(),b(),V=``});var W=e=>de({id:e},B.prefixo),G=e=>I.find(t=>t.id===e),K=()=>F.filter(e=>e.papeis.includes(`cliente`));function q(e){let t=Number(e.args[0]);return Number.isInteger(t)&&t>0?K().find(e=>e.id===t):void 0}var J=e=>L.find(t=>t.cliente_id===e);function Y(e){return e===void 0||!e.ativo?[]:oe(e,I,z,R)}async function X(){await H(),a()}async function Z(e,t,n){try{await e()}catch(e){console.error(`Clientes: a operação falhou.`,e),c(n,`danger`);return}c(t),await H(),a()}function ye(t){return Z(()=>p({...t,ativo:!t.ativo}),t.ativo?e.clientes.buscaPausada:e.clientes.buscaRetomada,e.clientes.buscaNaoSalva)}async function be(t){let n=t.id;n!==void 0&&await me({titulo:e.clientes.excluirBuscaTitulo,texto:e.clientes.excluirBuscaTexto,rotuloConfirmar:e.acoes.excluir,variante:`danger`})&&await Z(()=>ue(n),e.clientes.buscaExcluida,e.clientes.buscaNaoExcluida)}function Q(e,t){ve({imoveis:I.filter(e=>!e.inativo),clientes:K(),prefixo:B.prefixo},{cliente_id:e.id??0,...t?.id===void 0?{}:{imovel_id:t.id}})}function xe(t){if(t===void 0)return e.clientes.semBusca;let n=[e.finalidades[t.finalidade]];return t.preco_max>0&&n.push(e.clientes.ateValor(r(t.preco_max))),t.local!==``&&n.push(t.local),n.push(t.ativo?e.clientes.servem(Y(t).length):e.clientes.pausada),n.join(` · `)}function Se(e){return l`
    <button class="linha" data-cliente=${e.id??0} @click=${()=>s(`clientes/${e.id??0}`)}>
      <kk-icon class="linha__icone" name="user-search"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${e.nome}</span>
        <span class="linha__sub">${xe(J(e.id??0))}</span>
      </span>
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function $(){let t=K();if(t.length===0)return l`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="user-search"></kk-icon>
        <strong>${e.clientes.vazio}</strong>
        <p>${e.clientes.vazioTexto}</p>
        <kk-button variant="primary" @click=${()=>s(`pessoas`)}>
          <kk-icon slot="prefix" name="users"></kk-icon>${e.clientes.irParaPessoas}
        </kk-button>
      </div>
    `;let r=t.filter(e=>n(V,e.nome,e.telefone)).sort((e,t)=>Number(J(t.id??0)?.ativo===!0)-Number(J(e.id??0)?.ativo===!0));return l`
    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        label=${e.clientes.buscar}
        clearable
        .value=${V}
        @kk-input=${e=>{V=_(e),a()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>
    <p class="contagem" aria-live="polite">${e.clientes.contagem(r.length)}</p>
    ${r.length===0?l`<p class="vazio">${e.clientes.nenhumAchado}</p>`:l`<div class="lista">${r.map(Se)}</div>`}
  `}function Ce(t){return l`
    <dl class="clientes__dados">
      ${v(e.clientes.finalidade,e.finalidades[t.finalidade])}
      ${v(e.clientes.precoMax,t.preco_max>0?r(t.preco_max):``)}
      ${v(e.clientes.local,t.local)}
      ${v(e.clientes.procuraTipos,t.tipos.map(t=>e.tiposDeImovel[t]).join(`, `))}
      ${v(e.clientes.quartos,t.quartos_min>0?String(t.quartos_min):``)}
      ${v(e.clientes.vagas,t.vagas_min>0?String(t.vagas_min):``)}
      ${v(e.clientes.hospedes,t.hospedes_min>0?String(t.hospedes_min):``)}
      ${v(e.clientes.procuraComodidades,t.comodidades.map(t=>e.comodidades[t]).join(`, `))}
      ${v(e.clientes.observacoes,t.observacoes)}
    </dl>
  `}function we(t,n){return n===void 0?l`
      <h2 class="secao">${e.clientes.secaoBusca}</h2>
      <p class="contagem">${e.clientes.semBuscaAtiva}</p>
      <div class="clientes__acoes">
        <kk-button variant="primary" @click=${()=>k(t.id??0,void 0)}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${e.clientes.registrarBusca}
        </kk-button>
      </div>
    `:l`
    <h2 class="secao">${e.clientes.secaoBusca}</h2>
    ${n.ativo?o:l`<p class="clientes__alerta" role="status"><kk-icon name="player-pause"></kk-icon>${e.clientes.pausadaAviso}</p>`}
    ${Ce(n)}
    <div class="clientes__acoes">
      <kk-button @click=${()=>k(t.id??0,n)}>
        <kk-icon slot="prefix" name="pencil"></kk-icon>${e.clientes.editarBusca}
      </kk-button>
      <kk-button @click=${()=>void ye(n)}>
        <kk-icon slot="prefix" name=${n.ativo?`player-pause`:`player-play`}></kk-icon>${n.ativo?e.clientes.pausar:e.clientes.retomar}
      </kk-button>
      <kk-button variant="danger" outline @click=${()=>void be(n)}>
        <kk-icon slot="prefix" name="trash"></kk-icon>${e.clientes.excluirBusca}
      </kk-button>
    </div>
  `}function Te(t,n){if(n===void 0||!n.ativo)return o;let i=Y(n);return l`
    <h2 class="secao">${e.clientes.secaoMatch}</h2>
    ${i.length===0?l`<p class="contagem" data-match-vazio>${e.clientes.matchVazio}</p>`:l`
          <div class="lista" data-match>
            ${i.map(i=>{let a=le(i,n.finalidade);return l`
                <div class="clientes__match">
                  <button class="linha" data-imovel=${i.id??0} @click=${()=>s(`imoveis/${i.id??0}`)}>
                    <kk-icon class="linha__icone" name="building-community"></kk-icon>
                    <span class="linha__texto">
                      <span class="linha__rotulo">${W(i.id??0)} · ${i.titulo}</span>
                      <span class="linha__sub">${e.clientes.preco(a>0?r(a):``)}${i.bairro===``?``:` · ${i.bairro}`}</span>
                    </span>
                    <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
                  </button>
                  <kk-button size="small" @click=${()=>Q(t,i)}>
                    <kk-icon slot="prefix" name="door-enter"></kk-icon>${e.clientes.agendar}
                  </kk-button>
                </div>
              `})}
          </div>
        `}
  `}function Ee(t){let n=h(R,t.id??0);return l`
    <h2 class="secao">${e.clientes.secaoVisitas}</h2>
    <div class="clientes__acoes">
      <kk-button @click=${()=>Q(t)}>
        <kk-icon slot="prefix" name="door-enter"></kk-icon>${e.clientes.agendar}
      </kk-button>
    </div>
    ${n.length===0?l`<p class="contagem">${e.clientes.semVisitas}</p>`:l`
          <ol class="clientes__visitas">
            ${n.map(t=>l`
                <li data-status=${t.status}>
                  <strong>${i(t.quando)}</strong> · ${W(t.imovel_id)}${G(t.imovel_id)?.titulo===void 0?``:` · ${G(t.imovel_id)?.titulo}`}
                  <span class="linha__selo">${e.statusVisita[t.status]}${t.feedback===``?``:` · ${e.feedbacks[t.feedback]}`}</span>
                </li>
              `)}
          </ol>
        `}
  `}function De(t){let n=J(t.id??0);return l`
    <div class="clientes">
      <dl class="clientes__dados">
        ${v(e.clientes.contato,ge(t))}
        ${v(e.pessoas.email,t.email)}
        ${v(e.pessoas.observacoes,t.observacoes)}
      </dl>

      ${we(t,n)} ${Te(t,n)} ${Ee(t)}
    </div>
  `}function Oe(){return l`
    <div class="vazio">
      <kk-icon class="vazio__icone" name="alert-triangle"></kk-icon>
      <strong>${e.clientes.naoAchado}</strong>
      <kk-button @click=${()=>s(`clientes`)}>${e.clientes.voltarAosClientes}</kk-button>
    </div>
  `}var ke={titulo(e){if(e.args.length!==0&&U.terminou)return q(e)?.nome},voltarPara(e){return e.args.length===0?`home`:`clientes`},aoVoltar(){return D()?(O(),!0):y()?(b(),!0):!1},conteudo(e){let t=U.espera();if(t!==null)return t;let n=e.args.length===0?$():(()=>{let t=q(e);return t===void 0?Oe():De(t)})();return l`
      ${n} ${D()?P(X):o}
      ${y()?_e(X):o}
    `}};export{ke as telaClientes};