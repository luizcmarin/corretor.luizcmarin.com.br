import{A as e,I as t,R as n,V as r,dt as i,et as a,ht as o,m as s,mt as ee,q as te,tt as c,z as l}from"./index-BzhAS1Z3.js";import{t as u}from"./dinheiro-Dqsv8I51.js";import{t as d}from"./chunk.UPMWBJLC-D9ubzPg5.js";import{$ as f,A as ne,B as re,E as ie,Et as p,J as ae,M as oe,O as se,P as ce,Q as le,Tt as ue,W as de,Zt as m,b as fe,en as h,et as pe,g as me,gt as he,ht as g,j as _,k as v,lt as y,mt as b,pt as x,rt as ge,st as S,tt as _e}from"./dados-D4uE4RIf.js";import{n as C,r as w,t as T}from"./campos-Ja55mrpf.js";import{n as ve,t as E}from"./dialogo-dvkNtwiS.js";var D=[],O=[],k=[],A={},j=le,M=``,N=``,P=null,F=null,I=``,L=new Set;async function R(){let[e,t,n,r,i,a,o]=await Promise.all([ie(),_(),v(),ne(),se(),oe(),ce()]);D=e,O=t,k=n,A={reservas:r,locacoes:i,vendas:a},j=o}var z=new d(`Imóveis`,R);ee(`imoveis`,()=>{z.esquecer(),P=null,F=null,M=``,N=``});var B=e=>g(e,j.prefixo);function ye(e){return e===void 0?``:k.find(t=>t.id===e)?.nome??``}function V(e){let t=Number(e.args[0]);return Number.isInteger(t)&&t>0?D.find(e=>e.id===t):void 0}function be(e){return{...e.id===void 0?{}:{id:e.id},criado_em:e.criado_em,titulo:e.titulo,tipo:e.tipo,finalidades:[...e.finalidades],proprietario_id:e.proprietario_id??0,endereco:e.endereco,bairro:e.bairro,cidade:e.cidade,uf:e.uf,cep:e.cep,quartos:w(e.quartos),suites:w(e.suites),banheiros:w(e.banheiros),vagas:w(e.vagas),hospedes:w(e.hospedes),area:w(e.area),distancia_mar:w(e.distancia_mar),comodidades:[...e.comodidades],preco_venda:e.preco_venda===0?``:t(e.preco_venda),aluguel_mensal:e.aluguel_mensal===0?``:t(e.aluguel_mensal),diaria_padrao:e.diaria_padrao===0?``:t(e.diaria_padrao),condominio:e.condominio===0?``:t(e.condominio),iptu:e.iptu===0?``:t(e.iptu),descricao:e.descricao,fotos:e.fotos.join(`
`),inativo:e.inativo,autorizacao:e.autorizacao,captado_em:e.captado_em,autorizacao_ate:e.autorizacao_ate,prazoAMao:!0,captador_id:e.captador_id??0,chaves:e.chaves}}function H(){let e=te();return{titulo:``,tipo:`apartamento`,finalidades:[`venda`],proprietario_id:0,endereco:``,bairro:``,cidade:``,uf:``,cep:``,quartos:``,suites:``,banheiros:``,vagas:``,hospedes:``,area:``,distancia_mar:``,comodidades:[],preco_venda:``,aluguel_mensal:``,diaria_padrao:``,condominio:``,iptu:``,descricao:``,fotos:``,inativo:!1,autorizacao:`aberta`,captado_em:e,autorizacao_ate:h(e,j.prazoAutorizacaoDias),prazoAMao:!1,captador_id:0,chaves:`proprietario`}}function U(e){P=e,I=``,L.clear(),i()}function W(){P=null,F=null,I=``,i()}function G(e){P!==null&&(P={...P,...e})}function K(e){return e.target.value}function q(e){return e.target.checked}function xe(e,t,n,r){return e.filter(e=>e===n?r:t.includes(e))}async function Se(t){if(t.titulo.trim()===``){I=e.imoveis.semTitulo,i();return}if(t.finalidades.length===0){I=e.imoveis.semFinalidade,i();return}let n;try{n=await de({...t.id===void 0?{}:{id:t.id},...t.criado_em===void 0?{}:{criado_em:t.criado_em},titulo:t.titulo,tipo:t.tipo,finalidades:t.finalidades,proprietario_id:t.proprietario_id,endereco:t.endereco,bairro:t.bairro,cidade:t.cidade,uf:t.uf,cep:t.cep,quartos:C(t.quartos),suites:C(t.suites),banheiros:C(t.banheiros),vagas:C(t.vagas),hospedes:C(t.hospedes),area:C(t.area),distancia_mar:C(t.distancia_mar),comodidades:t.comodidades,preco_venda:u(t.preco_venda),aluguel_mensal:u(t.aluguel_mensal),diaria_padrao:u(t.diaria_padrao),condominio:u(t.condominio),iptu:u(t.iptu),descricao:t.descricao,fotos:t.fotos.split(`
`).map(e=>e.trim()).filter(e=>e!==``),inativo:t.inativo,autorizacao:t.autorizacao,captado_em:t.captado_em,autorizacao_ate:t.autorizacao===`sem`?``:t.autorizacao_ate,captador_id:t.captador_id,chaves:t.chaves})}catch(t){console.error(`Imóveis: a gravação falhou.`,t),s(e.imoveis.naoSalvo,`danger`);return}let r=t.id===void 0;P=null,s(e.imoveis.salvo),await R(),r&&n.id!==void 0?o(`imoveis/${n.id}`):i()}function Ce(e){let t=t=>t.imovel_id===e;return(A.reservas??[]).some(t)||(A.locacoes??[]).some(t)||(A.vendas??[]).some(t)}async function we(t){if(Ce(t))I=e.imoveis.comNegocio,i();else if(await E({titulo:e.imoveis.excluirTitulo,texto:e.imoveis.excluirTexto(B({id:t})),rotuloConfirmar:e.acoes.excluir,variante:`danger`})){try{await me(t)}catch(t){console.error(`Imóveis: a exclusão falhou.`,t),I=e.imoveis.comNegocio,i();return}P=null,s(e.imoveis.excluido),await R(),o(`imoveis`)}}async function Te(t){let n=t.id;if(n===void 0)return;let r=j.prazoAutorizacaoDias;await ve({titulo:e.imoveis.renovar,texto:e.imoveis.renovarTexto(B(t),r),rotuloConfirmar:e.imoveis.renovar,operacao:()=>re(n,r),feito:e.imoveis.renovada,falha:e.imoveis.naoSalvo})&&(await R(),i())}function J(e,t,n,r,i,a){return c`
    <fieldset class="caixas" data-grupo=${e}>
      <legend class="caixas__titulo">${t}</legend>
      ${n.map(e=>c`
          <kk-checkbox
            value=${e}
            ?checked=${r.includes(e)}
            @kk-change=${t=>a(xe(n,r,e,q(t)))}
          >
            ${i(e)}
          </kk-checkbox>
        `)}
    </fieldset>
  `}function Ee(t){let n=k.filter(e=>e.papeis.includes(`proprietario`)||e.id===t.proprietario_id);return c`
    ${T(`titulo`,{rotulo:e.imoveis.titulo,placeholder:e.imoveis.tituloPlaceholder,obrigatorio:!0,valor:t.titulo,conferidos:L,aoMudar:e=>G({titulo:e})})}

    <div class="formulario__par">
      <kk-select
        name="tipo"
        label=${e.imoveis.tipo}
        .value=${t.tipo}
        @kk-change=${e=>G({tipo:K(e)})}
      >
        ${y.map(t=>c`<kk-option value=${t}>${e.tiposDeImovel[t]}</kk-option>`)}
      </kk-select>
      <kk-select
        name="proprietario_id"
        label=${e.imoveis.proprietario}
        help-text=${n.length===0?e.imoveis.semProprietarios:``}
        .value=${String(t.proprietario_id)}
        @kk-change=${e=>G({proprietario_id:Number(K(e))||0})}
      >
        <kk-option value="0">${e.imoveis.proprietarioNenhum}</kk-option>
        ${n.map(e=>c`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
      </kk-select>
    </div>

    ${J(`finalidades`,e.imoveis.finalidades,ge,t.finalidades,t=>e.finalidades[t],e=>{G({finalidades:e}),i()})}

    ${T(`endereco`,{rotulo:e.imoveis.endereco,valor:t.endereco,conferidos:L,aoMudar:e=>G({endereco:e})})}
    <div class="formulario__par">
      ${T(`bairro`,{rotulo:e.imoveis.bairro,valor:t.bairro,conferidos:L,aoMudar:e=>G({bairro:e})})}
      ${T(`cidade`,{rotulo:e.imoveis.cidade,valor:t.cidade,conferidos:L,aoMudar:e=>G({cidade:e})})}
    </div>
    <div class="formulario__par">
      ${T(`uf`,{rotulo:e.imoveis.uf,maximo:2,valor:t.uf,conferidos:L,aoMudar:e=>G({uf:e})})}
      ${T(`cep`,{rotulo:e.imoveis.cep,modo:`numeric`,valor:t.cep,conferidos:L,aoMudar:e=>G({cep:e})})}
    </div>
  `}function De(t){return c`
    <h3 class="formulario__secao">${e.imoveis.secaoMedidas}</h3>
    <div class="formulario__par">
      ${T(`quartos`,{rotulo:e.imoveis.quartos,modo:`numeric`,valor:t.quartos,conferidos:L,aoMudar:e=>G({quartos:e})})}
      ${T(`suites`,{rotulo:e.imoveis.suites,modo:`numeric`,valor:t.suites,conferidos:L,aoMudar:e=>G({suites:e})})}
    </div>
    <div class="formulario__par">
      ${T(`banheiros`,{rotulo:e.imoveis.banheiros,modo:`numeric`,valor:t.banheiros,conferidos:L,aoMudar:e=>G({banheiros:e})})}
      ${T(`vagas`,{rotulo:e.imoveis.vagas,modo:`numeric`,valor:t.vagas,conferidos:L,aoMudar:e=>G({vagas:e})})}
    </div>
    <div class="formulario__par">
      ${T(`hospedes`,{rotulo:e.imoveis.hospedes,modo:`numeric`,valor:t.hospedes,conferidos:L,aoMudar:e=>G({hospedes:e})})}
      ${T(`area`,{rotulo:e.imoveis.area,modo:`decimal`,valor:t.area,conferidos:L,aoMudar:e=>G({area:e})})}
    </div>
    ${T(`distancia_mar`,{rotulo:e.imoveis.distanciaMar,modo:`numeric`,valor:t.distancia_mar,conferidos:L,aoMudar:e=>G({distancia_mar:e})})}

    ${J(`comodidades`,e.imoveis.comodidades,_e,t.comodidades,t=>e.comodidades[t],e=>G({comodidades:e}))}
  `}function Oe(t){return c`
    <h3 class="formulario__secao">${e.imoveis.secaoPrecos}</h3>
    <div class="formulario__par">
      ${T(`preco_venda`,{rotulo:e.imoveis.precoVenda,modo:`decimal`,valor:t.preco_venda,conferidos:L,aoMudar:e=>G({preco_venda:e})})}
      ${T(`aluguel_mensal`,{rotulo:e.imoveis.aluguelMensal,modo:`decimal`,valor:t.aluguel_mensal,conferidos:L,aoMudar:e=>G({aluguel_mensal:e})})}
    </div>
    <div class="formulario__par">
      ${T(`diaria_padrao`,{rotulo:e.imoveis.diariaPadrao,ajuda:e.imoveis.diariaPadraoAjuda,modo:`decimal`,valor:t.diaria_padrao,conferidos:L,aoMudar:e=>G({diaria_padrao:e})})}
      ${T(`condominio`,{rotulo:e.imoveis.condominio,modo:`decimal`,valor:t.condominio,conferidos:L,aoMudar:e=>G({condominio:e})})}
    </div>
    ${T(`iptu`,{rotulo:e.imoveis.iptu,ajuda:e.imoveis.iptuAjuda,modo:`decimal`,valor:t.iptu,conferidos:L,aoMudar:e=>G({iptu:e})})}
  `}function ke(t){let n=k.filter(e=>e.papeis.includes(`parceiro`)||e.id===t.captador_id);return c`
    <h3 class="formulario__secao">${e.imoveis.secaoCaptacao}</h3>
    <p class="formulario__dica">${e.imoveis.captacaoDica}</p>

    <kk-select
      name="autorizacao"
      label=${e.imoveis.autorizacao}
      .value=${t.autorizacao}
      @kk-change=${e=>{G({autorizacao:K(e)}),i()}}
    >
      ${f.map(t=>c`<kk-option value=${t}>${e.autorizacoes[t]}</kk-option>`)}
    </kk-select>

    <div class="formulario__par">
      <kk-date-picker
        .valueFormatter=${l}
        name="captado_em"
        label=${e.imoveis.captadoEm}
        .value=${t.captado_em}
        @kk-change=${e=>{let t=K(e);P!==null&&(G({captado_em:t,...P.prazoAMao||t===``?{}:{autorizacao_ate:h(t,j.prazoAutorizacaoDias)}}),i())}}
      ></kk-date-picker>
      ${t.autorizacao===`sem`?a:c`
            <kk-date-picker
        .valueFormatter=${l}
              name="autorizacao_ate"
              label=${e.imoveis.autorizacaoAte}
              help-text=${e.imoveis.autorizacaoAteAjuda(j.prazoAutorizacaoDias)}
              .value=${t.autorizacao_ate}
              @kk-change=${e=>G({autorizacao_ate:K(e),prazoAMao:!0})}
            ></kk-date-picker>
          `}
    </div>

    <div class="formulario__par">
      <kk-select
        name="chaves"
        label=${e.imoveis.chaves}
        .value=${t.chaves}
        @kk-change=${e=>G({chaves:K(e)})}
      >
        ${pe.map(t=>c`<kk-option value=${t}>${e.chaves[t]}</kk-option>`)}
      </kk-select>
      <kk-select
        name="captador_id"
        label=${e.imoveis.captador}
        help-text=${n.length===0?e.imoveis.semParceiros:``}
        .value=${String(t.captador_id)}
        @kk-change=${e=>G({captador_id:Number(K(e))||0})}
      >
        <kk-option value="0">${e.imoveis.captadoPorMim}</kk-option>
        ${n.map(e=>c`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
      </kk-select>
    </div>
  `}function Ae(t){return c`
    <kk-dialog
      open
      class="imovel-form"
      label=${t.id===void 0?e.imoveis.novo:e.imoveis.editar}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&W()}}
    >
      <div class="formulario">
        ${Ee(t)} ${De(t)} ${Oe(t)} ${ke(t)}

        <h3 class="formulario__secao">${e.imoveis.secaoAnuncio}</h3>
        ${T(`descricao`,{rotulo:e.imoveis.descricao,linhas:3,valor:t.descricao,conferidos:L,aoMudar:e=>G({descricao:e})})}
        ${T(`fotos`,{rotulo:e.imoveis.fotos,ajuda:e.imoveis.fotosAjuda,linhas:3,valor:t.fotos,conferidos:L,aoMudar:e=>G({fotos:e})})}

        <kk-switch
          name="inativo"
          help-text=${e.imoveis.inativoAjuda}
          ?checked=${t.inativo}
          @kk-change=${e=>G({inativo:q(e)})}
        >
          ${e.imoveis.inativo}
        </kk-switch>

        ${I===``?a:c`<p class="erro" role="alert">${I}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${t.id===void 0?a:c`
              <kk-button
                class="dialogo__excluir"
                variant="danger"
                outline
                @click=${()=>{P?.id!==void 0&&we(P.id)}}
              >
                <kk-icon slot="prefix" name="trash"></kk-icon>${e.acoes.excluir}
              </kk-button>
            `}
        <kk-button @click=${W}>${e.acoes.cancelar}</kk-button>
        <kk-button
          variant="primary"
          @click=${()=>{P!==null&&Se(P)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${e.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function Y(e){F=e,I=``,L.clear(),i()}function je(e){return{imovel_id:e,nome:``,inicio:``,fim:``,diaria:``,minimo_noites:String(Math.max(1,j.minimoNoites))}}function Me(e){return{...e.id===void 0?{}:{id:e.id},criado_em:e.criado_em,imovel_id:e.imovel_id,nome:e.nome,inicio:e.inicio,fim:e.fim,diaria:t(e.diaria),minimo_noites:w(e.minimo_noites)}}function X(e){F!==null&&(F={...F,...e})}async function Ne(t){let n=u(t.diaria);if(I=t.nome.trim()===``?e.tarifas.semNome:t.inicio===``||t.fim===``||t.fim<t.inicio?e.tarifas.semPeriodo:n<=0?e.tarifas.semDiaria:``,I!==``)i();else{try{await ae({...t.id===void 0?{}:{id:t.id},...t.criado_em===void 0?{}:{criado_em:t.criado_em},imovel_id:t.imovel_id,nome:t.nome,inicio:t.inicio,fim:t.fim,diaria:n,minimo_noites:C(t.minimo_noites)})}catch(t){console.error(`Imóveis: a temporada não foi gravada.`,t),s(e.tarifas.naoSalva,`danger`);return}F=null,s(e.tarifas.salva),await R(),i()}}async function Pe(t){t.id!==void 0&&await E({titulo:e.tarifas.excluirTitulo,texto:e.tarifas.excluirTexto(t.nome),rotuloConfirmar:e.acoes.excluir,variante:`danger`})&&(await fe(t.id),F=null,s(e.tarifas.excluida),await R(),i())}function Fe(t){let n=O.find(e=>e.id!==void 0&&e.id===t.id);return c`
    <kk-dialog
      open
      class="tarifa-form"
      label=${t.id===void 0?e.tarifas.nova:e.tarifas.editar}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&W()}}
    >
      <div class="formulario">
        ${T(`nome`,{rotulo:e.tarifas.nome,placeholder:e.tarifas.nomePlaceholder,obrigatorio:!0,valor:t.nome,conferidos:L,aoMudar:e=>X({nome:e})})}
        <div class="formulario__par">
          <kk-date-picker
            .valueFormatter=${l}
            name="inicio"
            label=${e.tarifas.inicio}
            required
            .value=${t.inicio}
            @kk-change=${e=>X({inicio:K(e)})}
          ></kk-date-picker>
          <kk-date-picker
            .valueFormatter=${l}
            name="fim"
            label=${e.tarifas.fim}
            required
            .value=${t.fim}
            @kk-change=${e=>X({fim:K(e)})}
          ></kk-date-picker>
        </div>
        <div class="formulario__par">
          ${T(`diaria`,{rotulo:e.tarifas.diaria,modo:`decimal`,obrigatorio:!0,valor:t.diaria,conferidos:L,aoMudar:e=>X({diaria:e})})}
          ${T(`minimo_noites`,{rotulo:e.tarifas.minimoNoites,modo:`numeric`,valor:t.minimo_noites,conferidos:L,aoMudar:e=>X({minimo_noites:e})})}
        </div>
        <p class="formulario__dica">${e.tarifas.explicacao}</p>
        ${I===``?a:c`<p class="erro" role="alert">${I}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${n===void 0?a:c`
              <kk-button class="dialogo__excluir" variant="danger" outline @click=${()=>void Pe(n)}>
                <kk-icon slot="prefix" name="trash"></kk-icon>${e.acoes.excluir}
              </kk-button>
            `}
        <kk-button @click=${W}>${e.acoes.cancelar}</kk-button>
        <kk-button
          variant="primary"
          @click=${()=>{F!==null&&Ne(F)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${e.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function Ie(t){let i=O.filter(e=>e.imovel_id===t.id),a=t.diaria_padrao===0?``:r(t.diaria_padrao);return c`
    <div class="imovel__cabeca">
      <h2 class="secao">${e.tarifas.titulo}</h2>
      <kk-button size="small" @click=${()=>Y(je(t.id??0))}>
        <kk-icon slot="prefix" name="plus"></kk-icon>${e.tarifas.nova}
      </kk-button>
    </div>
    ${i.length===0?c`<p class="contagem">${e.tarifas.vazio(a)}</p>`:c`
          <div class="lista">
            ${i.map(t=>c`
                <button class="linha" data-tarifa=${t.id??0} @click=${()=>Y(Me(t))}>
                  <kk-icon class="linha__icone" name="calendar-event"></kk-icon>
                  <span class="linha__texto">
                    <span class="linha__rotulo">${t.nome}</span>
                    <span class="linha__sub">
                      ${e.tarifas.linha(n(t.inicio),n(t.fim),r(t.diaria),t.minimo_noites)}
                    </span>
                  </span>
                  <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
                </button>
              `)}
          </div>
        `}
  `}function Z(t){return b(t)?c`<span class="linha__selo imovel__selo" data-alerta="vencida">${e.imoveis.vencida}</span>`:x(t)?c`<span class="linha__selo imovel__selo" data-alerta="vencendo">${e.imoveis.vencendo}</span>`:a}function Q(t){let n=t.bairro===``?t.cidade:t.bairro;return[e.tiposDeImovel[t.tipo],t.quartos===0?``:e.imoveis.quartosN(t.quartos),n,t.finalidades.map(t=>e.finalidades[t]).join(`, `)].filter(e=>e!==``).join(` · `)}function Le(t){let n=m(t,A);return c`
    <button class="linha" data-imovel=${t.id??0} @click=${()=>o(`imoveis/${t.id??0}`)}>
      <kk-icon class="linha__icone" name="home"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${B(t)} · ${t.titulo}</span>
        <span class="linha__sub">${Q(t)}</span>
      </span>
      ${Z(t)}
      <span class="linha__selo" data-situacao=${n}>${e.situacoes[n]}</span>
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function Re(){return D.filter(e=>he(e,M,B(e))&&(N===``||m(e,A)===N))}function ze(){if(D.length===0)return c`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="building-community"></kk-icon>
        <strong>${e.imoveis.vazio}</strong>
        <p>${e.imoveis.vazioTexto}</p>
        <kk-button variant="primary" @click=${()=>U(H())}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${e.imoveis.novo}
        </kk-button>
      </div>
    `;let t=Re(),n=D.filter(e=>b(e)||x(e));return c`
    ${n.length===0?a:c`
          <p class="imovel__alerta" role="status">
            <kk-icon name="clock-exclamation"></kk-icon>${e.imoveis.aRenovar(n.length)}
          </p>
        `}
    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        label=${e.imoveis.buscar}
        placeholder=${e.imoveis.buscarPlaceholder}
        clearable
        .value=${M}
        @kk-input=${e=>{M=K(e),i()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
      <kk-select
        name="filtro-situacao"
        label=${e.imoveis.situacao}
        .value=${N===``?`todas`:N}
        @kk-change=${e=>{let t=K(e);N=S.find(e=>e===t)??``,i()}}
      >
        <kk-option value="todas">${e.imoveis.todasSituacoes}</kk-option>
        ${S.map(t=>c`<kk-option value=${t}>${e.situacoes[t]}</kk-option>`)}
      </kk-select>
    </div>
    <p class="contagem" aria-live="polite">${e.imoveis.contagem(t.length,D.length)}</p>
    ${t.length===0?c`<p class="vazio">${e.imoveis.semResultado}</p>`:c`<div class="lista">${t.map(Le)}</div>`}
  `}function $(e,t){return t===``?a:c`<dt>${e}</dt><dd>${t}</dd>`}function Be(e){let t=k.find(t=>t.id===e);return t===void 0?``:t.telefone===``?t.nome:c`${t.nome} · <a href=${`tel:${t.telefone.replace(/[^\d+]/g,``)}`}>${t.telefone}</a>`}function Ve(t){let r=e.autorizacoes[t.autorizacao];return t.autorizacao===`sem`||t.autorizacao_ate===``?r:e.imoveis.autorizacaoAteData(r,n(t.autorizacao_ate))}function He(t){return[t.preco_venda===0?``:e.imoveis.precoVendaDe(r(t.preco_venda)),t.aluguel_mensal===0?``:e.imoveis.aluguelDe(r(t.aluguel_mensal)),t.diaria_padrao===0?``:e.imoveis.diariaDe(r(t.diaria_padrao))].filter(e=>e!==``).join(` · `)}function Ue(t){return[t.condominio===0?``:e.imoveis.condominioDe(r(t.condominio)),t.iptu===0?``:e.imoveis.iptuDe(r(t.iptu))].filter(e=>e!==``).join(` · `)}function We(t){return[t.quartos===0?``:e.imoveis.quartosN(t.quartos),t.suites===0?``:e.imoveis.suitesN(t.suites),t.banheiros===0?``:e.imoveis.banheirosN(t.banheiros),t.vagas===0?``:e.imoveis.vagasN(t.vagas),t.hospedes===0?``:e.imoveis.hospedesN(t.hospedes),t.area===0?``:e.imoveis.areaDe(t.area),t.distancia_mar===0?``:e.imoveis.marA(t.distancia_mar)].filter(e=>e!==``).join(` · `)}function Ge(t){return t.fotos.length===0?a:c`
    <h2 class="secao">${e.imoveis.fotos}</h2>
    <div class="imovel__fotos">
      ${t.fotos.map((n,r)=>c`
          <a class="imovel__foto" href=${n} target="_blank" rel="noopener noreferrer">
            <img
              src=${n}
              alt=${e.imoveis.fotoN(r+1,t.titulo)}
              loading="lazy"
              referrerpolicy="no-referrer"
              @error=${e=>{e.target.hidden=!0}}
            />
            <kk-icon name="photo"></kk-icon>
          </a>
        `)}
    </div>
  `}function Ke(t){let r=m(t,A),i=b(t)||x(t);return c`
    <div class="imovel">
      <p class="imovel__selos">
        <span class="linha__selo" data-situacao=${r}>${e.situacoes[r]}</span>
        ${Z(t)}
      </p>
      <p class="imovel__resumo">${Q(t)}</p>

      <div class="imovel__acoes">
        <kk-button @click=${()=>U(be(t))}>
          <kk-icon slot="prefix" name="pencil"></kk-icon>${e.acoes.editar}
        </kk-button>
        ${t.autorizacao===`sem`?a:c`
              <kk-button variant=${i?`primary`:`default`} @click=${()=>void Te(t)}>
                <kk-icon slot="prefix" name="refresh"></kk-icon>${e.imoveis.renovar}
              </kk-button>
            `}
      </div>

      <h2 class="secao">${e.imoveis.secaoCaptacao}</h2>
      <dl class="imovel__dados">
        ${$(e.imoveis.autorizacao,Ve(t))}
        ${$(e.imoveis.captadoEm,t.captado_em===``?``:n(t.captado_em))}
        ${$(e.imoveis.captador,t.captador_id===void 0?e.imoveis.captadoPorMim:ye(t.captador_id))}
        ${$(e.imoveis.chaves,e.chaves[t.chaves])}
        ${$(e.imoveis.proprietario,Be(t.proprietario_id))}
      </dl>

      <h2 class="secao">${e.imoveis.secaoImovel}</h2>
      <dl class="imovel__dados">
        ${$(e.imoveis.endereco,p(t))}
        ${$(e.imoveis.cep,t.cep)}
        ${$(e.imoveis.secaoMedidas,We(t))}
        ${$(e.imoveis.secaoPrecos,He(t))}
        ${$(e.imoveis.encargos,Ue(t))}
        ${$(e.imoveis.comodidades,t.comodidades.map(t=>e.comodidades[t]).join(`, `))}
        ${$(e.imoveis.descricao,t.descricao)}
      </dl>

      ${ue(t,`temporada`)?Ie(t):a} ${Ge(t)}
    </div>
  `}function qe(){return c`
    <div class="vazio">
      <kk-icon class="vazio__icone" name="alert-triangle"></kk-icon>
      <strong>${e.imoveis.naoAchado}</strong>
      <kk-button @click=${()=>o(`imoveis`)}>${e.imoveis.voltarACarteira}</kk-button>
    </div>
  `}var Je={titulo(e){if(e.args.length===0||!z.terminou)return;let t=V(e);return t===void 0?void 0:`${B(t)} · ${t.titulo}`},voltarPara(e){return e.args.length===0?`home`:`imoveis`},aoVoltar(){return P===null&&F===null?!1:(W(),!0)},acoes(t){if(!(!z.terminou||t.args.length>0))return c`
      <kk-icon-button name="plus" label=${e.imoveis.novo} @click=${()=>U(H())}></kk-icon-button>
    `},conteudo(e){let t=z.espera();if(t!==null)return t;let n=e.args.length===0?ze():(()=>{let t=V(e);return t===void 0?qe():Ke(t)})();return c`
      ${n} ${P===null?a:Ae(P)}
      ${F===null?a:Fe(F)}
    `}};export{Je as telaImoveis};