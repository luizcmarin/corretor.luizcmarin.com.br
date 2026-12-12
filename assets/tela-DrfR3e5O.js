import{B as e,H as t,J as n,L as r,ht as i,j as a,mt as o,nt as s,pt as c,tt as l,z as u}from"./index-DMS_dTZa.js";import{$ as d,A as f,B as ee,E as te,Et as ne,J as re,M as ie,O as ae,P as oe,Q as se,Sn as p,Tt as m,W as h,Zt as g,b as _,en as v,et as ce,g as le,gt as ue,ht as de,j as fe,k as pe,lt as y,mt as b,pt as x,rt as S,st as C,tt as me}from"./dados-r9WBATI0.js";import{t as he}from"./chunk.UPMWBJLC-CN-IzUJW.js";import{t as w}from"./cadastro-D-BDvkgp.js";import{n as T,r as E,t as D}from"./campos-j7V2WXhg.js";import{n as ge}from"./dialogo-BQkhnses.js";import{i as _e}from"./negocio-DTqYkRhx.js";var O=[],k=[],A=[],j={},M=se,N=``,P=``;async function F(){let[e,t,n,r,i,a,o]=await Promise.all([te(),fe(),pe(),f(),ae(),ie(),oe()]);O=e,k=t,A=n,j={reservas:r,locacoes:i,vendas:a},M=o}var I=new he(`Imóveis`,F),L=w(`Imóveis, o imóvel`,F),{abrir:R,alterar:z,conferidos:B}=L,V=w(`Imóveis, a temporada`,F),{abrir:H,alterar:U}=V;o(`imoveis`,()=>{I.esquecer(),L.esquecer(),V.esquecer(),N=``,P=``});var W=e=>de(e,M.prefixo);function G(e){return e===void 0?``:A.find(t=>t.id===e)?.nome??``}function K(e){let t=Number(e.args[0]);return Number.isInteger(t)&&t>0?O.find(e=>e.id===t):void 0}function ve(e){return{...e.id===void 0?{}:{id:e.id},criado_em:e.criado_em,titulo:e.titulo,tipo:e.tipo,finalidades:[...e.finalidades],proprietario_id:e.proprietario_id??0,endereco:e.endereco,bairro:e.bairro,cidade:e.cidade,uf:e.uf,cep:e.cep,quartos:E(e.quartos),suites:E(e.suites),banheiros:E(e.banheiros),vagas:E(e.vagas),hospedes:E(e.hospedes),area:E(e.area),distancia_mar:E(e.distancia_mar),comodidades:[...e.comodidades],preco_venda:e.preco_venda===0?``:r(e.preco_venda),aluguel_mensal:e.aluguel_mensal===0?``:r(e.aluguel_mensal),diaria_padrao:e.diaria_padrao===0?``:r(e.diaria_padrao),condominio:e.condominio===0?``:r(e.condominio),iptu:e.iptu===0?``:r(e.iptu),descricao:e.descricao,fotos:e.fotos.join(`
`),inativo:e.inativo,autorizacao:e.autorizacao,captado_em:e.captado_em,autorizacao_ate:e.autorizacao_ate,prazoAMao:!0,captador_id:e.captador_id??0,chaves:e.chaves}}function q(){let e=n();return{titulo:``,tipo:`apartamento`,finalidades:[`venda`],proprietario_id:0,endereco:``,bairro:``,cidade:``,uf:``,cep:``,quartos:``,suites:``,banheiros:``,vagas:``,hospedes:``,area:``,distancia_mar:``,comodidades:[],preco_venda:``,aluguel_mensal:``,diaria_padrao:``,condominio:``,iptu:``,descricao:``,fotos:``,inativo:!1,autorizacao:`aberta`,captado_em:e,autorizacao_ate:v(e,M.prazoAutorizacaoDias),prazoAMao:!1,captador_id:0,chaves:`proprietario`}}function J(e){return e.target.value}function Y(e){return e.target.checked}function ye(e,t,n,r){return e.filter(e=>e===n?r:t.includes(e))}async function be(e){if(e.titulo.trim()===``)return L.recusar(a.imoveis.semTitulo);if(e.finalidades.length===0)return L.recusar(a.imoveis.semFinalidade);await L.gravar({operacao:()=>h({...e.id===void 0?{}:{id:e.id},...e.criado_em===void 0?{}:{criado_em:e.criado_em},titulo:e.titulo,tipo:e.tipo,finalidades:e.finalidades,proprietario_id:e.proprietario_id,endereco:e.endereco,bairro:e.bairro,cidade:e.cidade,uf:e.uf,cep:e.cep,quartos:T(e.quartos),suites:T(e.suites),banheiros:T(e.banheiros),vagas:T(e.vagas),hospedes:T(e.hospedes),area:T(e.area),distancia_mar:T(e.distancia_mar),comodidades:e.comodidades,preco_venda:p(e.preco_venda),aluguel_mensal:p(e.aluguel_mensal),diaria_padrao:p(e.diaria_padrao),condominio:p(e.condominio),iptu:p(e.iptu),descricao:e.descricao,fotos:e.fotos.split(`
`).map(e=>e.trim()).filter(e=>e!==``),inativo:e.inativo,autorizacao:e.autorizacao,captado_em:e.captado_em,autorizacao_ate:e.autorizacao===`sem`?``:e.autorizacao_ate,captador_id:e.captador_id,chaves:e.chaves}),feito:a.imoveis.salvo,falha:a.imoveis.naoSalvo,depois:async({id:t})=>{await F(),e.id===void 0&&t!==void 0&&i(`imoveis/${t}`)}})}function xe(e){let t=t=>t.imovel_id===e;return(j.reservas??[]).some(t)||(j.locacoes??[]).some(t)||(j.vendas??[]).some(t)}async function Se({id:e}){if(e!==void 0){if(xe(e))return L.recusar(a.imoveis.comNegocio);await L.excluir({titulo:a.imoveis.excluirTitulo,texto:a.imoveis.excluirTexto(W({id:e})),operacao:()=>le(e),feito:a.imoveis.excluido,falha:a.imoveis.naoExcluido,depois:async()=>{await F(),i(`imoveis`)}})}}async function Ce(e){let t=e.id;if(t===void 0)return;let n=M.prazoAutorizacaoDias;await ge({titulo:a.imoveis.renovar,texto:a.imoveis.renovarTexto(W(e),n),rotuloConfirmar:a.imoveis.renovar,operacao:()=>ee(t,n),feito:a.imoveis.renovada,falha:a.imoveis.naoSalvo})&&(await F(),c())}function X(e,t,n,r,i,a){return s`
    <fieldset class="caixas" data-grupo=${e}>
      <legend class="caixas__titulo">${t}</legend>
      ${n.map(e=>s`
          <kk-checkbox
            value=${e}
            ?checked=${r.includes(e)}
            @kk-change=${t=>a(ye(n,r,e,Y(t)))}
          >
            ${i(e)}
          </kk-checkbox>
        `)}
    </fieldset>
  `}function we(e){let t=A.filter(t=>t.papeis.includes(`proprietario`)||t.id===e.proprietario_id);return s`
    ${D(`titulo`,{rotulo:a.imoveis.titulo,placeholder:a.imoveis.tituloPlaceholder,obrigatorio:!0,valor:e.titulo,conferidos:B,aoMudar:e=>z({titulo:e})})}

    <div class="formulario__par">
      <kk-select
        name="tipo"
        label=${a.imoveis.tipo}
        .value=${e.tipo}
        @kk-change=${e=>z({tipo:J(e)})}
      >
        ${y.map(e=>s`<kk-option value=${e}>${a.tiposDeImovel[e]}</kk-option>`)}
      </kk-select>
      <kk-select
        name="proprietario_id"
        label=${a.imoveis.proprietario}
        help-text=${t.length===0?a.imoveis.semProprietarios:``}
        .value=${String(e.proprietario_id)}
        @kk-change=${e=>z({proprietario_id:Number(J(e))||0})}
      >
        <kk-option value="0">${a.imoveis.proprietarioNenhum}</kk-option>
        ${t.map(e=>s`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
      </kk-select>
    </div>

    ${X(`finalidades`,a.imoveis.finalidades,S,e.finalidades,e=>a.finalidades[e],e=>{z({finalidades:e}),c()})}

    ${D(`endereco`,{rotulo:a.imoveis.endereco,valor:e.endereco,conferidos:B,aoMudar:e=>z({endereco:e})})}
    <div class="formulario__par">
      ${D(`bairro`,{rotulo:a.imoveis.bairro,valor:e.bairro,conferidos:B,aoMudar:e=>z({bairro:e})})}
      ${D(`cidade`,{rotulo:a.imoveis.cidade,valor:e.cidade,conferidos:B,aoMudar:e=>z({cidade:e})})}
    </div>
    <div class="formulario__par">
      ${D(`uf`,{rotulo:a.imoveis.uf,maximo:2,valor:e.uf,conferidos:B,aoMudar:e=>z({uf:e})})}
      ${D(`cep`,{rotulo:a.imoveis.cep,modo:`numeric`,valor:e.cep,conferidos:B,aoMudar:e=>z({cep:e})})}
    </div>
  `}function Te(e){return s`
    <h3 class="formulario__secao">${a.imoveis.secaoMedidas}</h3>
    <div class="formulario__par">
      ${D(`quartos`,{rotulo:a.imoveis.quartos,modo:`numeric`,valor:e.quartos,conferidos:B,aoMudar:e=>z({quartos:e})})}
      ${D(`suites`,{rotulo:a.imoveis.suites,modo:`numeric`,valor:e.suites,conferidos:B,aoMudar:e=>z({suites:e})})}
    </div>
    <div class="formulario__par">
      ${D(`banheiros`,{rotulo:a.imoveis.banheiros,modo:`numeric`,valor:e.banheiros,conferidos:B,aoMudar:e=>z({banheiros:e})})}
      ${D(`vagas`,{rotulo:a.imoveis.vagas,modo:`numeric`,valor:e.vagas,conferidos:B,aoMudar:e=>z({vagas:e})})}
    </div>
    <div class="formulario__par">
      ${D(`hospedes`,{rotulo:a.imoveis.hospedes,modo:`numeric`,valor:e.hospedes,conferidos:B,aoMudar:e=>z({hospedes:e})})}
      ${D(`area`,{rotulo:a.imoveis.area,modo:`decimal`,valor:e.area,conferidos:B,aoMudar:e=>z({area:e})})}
    </div>
    ${D(`distancia_mar`,{rotulo:a.imoveis.distanciaMar,modo:`numeric`,valor:e.distancia_mar,conferidos:B,aoMudar:e=>z({distancia_mar:e})})}

    ${X(`comodidades`,a.imoveis.comodidades,me,e.comodidades,e=>a.comodidades[e],e=>z({comodidades:e}))}
  `}function Ee(e){return s`
    <h3 class="formulario__secao">${a.imoveis.secaoPrecos}</h3>
    <div class="formulario__par">
      ${D(`preco_venda`,{rotulo:a.imoveis.precoVenda,modo:`decimal`,valor:e.preco_venda,conferidos:B,aoMudar:e=>z({preco_venda:e})})}
      ${D(`aluguel_mensal`,{rotulo:a.imoveis.aluguelMensal,modo:`decimal`,valor:e.aluguel_mensal,conferidos:B,aoMudar:e=>z({aluguel_mensal:e})})}
    </div>
    <div class="formulario__par">
      ${D(`diaria_padrao`,{rotulo:a.imoveis.diariaPadrao,ajuda:a.imoveis.diariaPadraoAjuda,modo:`decimal`,valor:e.diaria_padrao,conferidos:B,aoMudar:e=>z({diaria_padrao:e})})}
      ${D(`condominio`,{rotulo:a.imoveis.condominio,modo:`decimal`,valor:e.condominio,conferidos:B,aoMudar:e=>z({condominio:e})})}
    </div>
    ${D(`iptu`,{rotulo:a.imoveis.iptu,ajuda:a.imoveis.iptuAjuda,modo:`decimal`,valor:e.iptu,conferidos:B,aoMudar:e=>z({iptu:e})})}
  `}function De(t){let n=A.filter(e=>e.papeis.includes(`parceiro`)||e.id===t.captador_id);return s`
    <h3 class="formulario__secao">${a.imoveis.secaoCaptacao}</h3>
    <p class="formulario__dica">${a.imoveis.captacaoDica}</p>

    <kk-select
      name="autorizacao"
      label=${a.imoveis.autorizacao}
      .value=${t.autorizacao}
      @kk-change=${e=>{z({autorizacao:J(e)}),c()}}
    >
      ${d.map(e=>s`<kk-option value=${e}>${a.autorizacoes[e]}</kk-option>`)}
    </kk-select>

    <div class="formulario__par">
      <kk-date-picker
        .valueFormatter=${e}
        name="captado_em"
        label=${a.imoveis.captadoEm}
        .value=${t.captado_em}
        @kk-change=${e=>{let t=J(e),n=L.atual;n!==null&&(z({captado_em:t,...n.prazoAMao||t===``?{}:{autorizacao_ate:v(t,M.prazoAutorizacaoDias)}}),c())}}
      ></kk-date-picker>
      ${t.autorizacao===`sem`?l:s`
            <kk-date-picker
        .valueFormatter=${e}
              name="autorizacao_ate"
              label=${a.imoveis.autorizacaoAte}
              help-text=${a.imoveis.autorizacaoAteAjuda(M.prazoAutorizacaoDias)}
              .value=${t.autorizacao_ate}
              @kk-change=${e=>z({autorizacao_ate:J(e),prazoAMao:!0})}
            ></kk-date-picker>
          `}
    </div>

    <div class="formulario__par">
      <kk-select
        name="chaves"
        label=${a.imoveis.chaves}
        .value=${t.chaves}
        @kk-change=${e=>z({chaves:J(e)})}
      >
        ${ce.map(e=>s`<kk-option value=${e}>${a.chaves[e]}</kk-option>`)}
      </kk-select>
      <kk-select
        name="captador_id"
        label=${a.imoveis.captador}
        help-text=${n.length===0?a.imoveis.semParceiros:``}
        .value=${String(t.captador_id)}
        @kk-change=${e=>z({captador_id:Number(J(e))||0})}
      >
        <kk-option value="0">${a.imoveis.captadoPorMim}</kk-option>
        ${n.map(e=>s`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
      </kk-select>
    </div>
  `}function Oe(e){return{classe:`imovel-form`,titulo:e.id===void 0?a.imoveis.novo:a.imoveis.editar,salvar:be,excluir:e.id===void 0?void 0:Se,corpo:s`
      ${we(e)} ${Te(e)} ${Ee(e)} ${De(e)}

      <h3 class="formulario__secao">${a.imoveis.secaoAnuncio}</h3>
      ${D(`descricao`,{rotulo:a.imoveis.descricao,linhas:3,valor:e.descricao,conferidos:B,aoMudar:e=>z({descricao:e})})}
      ${D(`fotos`,{rotulo:a.imoveis.fotos,ajuda:a.imoveis.fotosAjuda,linhas:3,valor:e.fotos,conferidos:B,aoMudar:e=>z({fotos:e})})}

      <kk-switch
        name="inativo"
        help-text=${a.imoveis.inativoAjuda}
        ?checked=${e.inativo}
        @kk-change=${e=>z({inativo:Y(e)})}
      >
        ${a.imoveis.inativo}
      </kk-switch>
    `}}function ke(e){return{imovel_id:e,nome:``,inicio:``,fim:``,diaria:``,minimo_noites:String(Math.max(1,M.minimoNoites))}}function Ae(e){return{...e.id===void 0?{}:{id:e.id},criado_em:e.criado_em,imovel_id:e.imovel_id,nome:e.nome,inicio:e.inicio,fim:e.fim,diaria:r(e.diaria),minimo_noites:E(e.minimo_noites)}}async function je(e){let t=p(e.diaria),n=e.nome.trim()===``?a.tarifas.semNome:e.inicio===``||e.fim===``||e.fim<e.inicio?a.tarifas.semPeriodo:t<=0?a.tarifas.semDiaria:``;if(n!==``)return V.recusar(n);await V.gravar({operacao:()=>re({...e.id===void 0?{}:{id:e.id},...e.criado_em===void 0?{}:{criado_em:e.criado_em},imovel_id:e.imovel_id,nome:e.nome,inicio:e.inicio,fim:e.fim,diaria:t,minimo_noites:T(e.minimo_noites)}),feito:a.tarifas.salva,falha:a.tarifas.naoSalva})}async function Me({id:e}){let t=k.find(t=>t.id===e);e!==void 0&&t!==void 0&&await V.excluir({titulo:a.tarifas.excluirTitulo,texto:a.tarifas.excluirTexto(t.nome),operacao:()=>_(e),feito:a.tarifas.excluida,falha:a.tarifas.naoExcluida})}function Ne(t){return{classe:`tarifa-form`,titulo:t.id===void 0?a.tarifas.nova:a.tarifas.editar,salvar:je,excluir:t.id===void 0?void 0:Me,corpo:s`
      ${D(`nome`,{rotulo:a.tarifas.nome,placeholder:a.tarifas.nomePlaceholder,obrigatorio:!0,valor:t.nome,conferidos:V.conferidos,aoMudar:e=>U({nome:e})})}
      <div class="formulario__par">
        <kk-date-picker
          .valueFormatter=${e}
          name="inicio"
          label=${a.tarifas.inicio}
          required
          .value=${t.inicio}
          @kk-change=${e=>U({inicio:J(e)})}
        ></kk-date-picker>
        <kk-date-picker
          .valueFormatter=${e}
          name="fim"
          label=${a.tarifas.fim}
          required
          .value=${t.fim}
          @kk-change=${e=>U({fim:J(e)})}
        ></kk-date-picker>
      </div>
      <div class="formulario__par">
        ${D(`diaria`,{rotulo:a.tarifas.diaria,modo:`decimal`,obrigatorio:!0,valor:t.diaria,conferidos:V.conferidos,aoMudar:e=>U({diaria:e})})}
        ${D(`minimo_noites`,{rotulo:a.tarifas.minimoNoites,modo:`numeric`,valor:t.minimo_noites,conferidos:V.conferidos,aoMudar:e=>U({minimo_noites:e})})}
      </div>
      <p class="formulario__dica">${a.tarifas.explicacao}</p>
    `}}function Pe(e){let n=k.filter(t=>t.imovel_id===e.id),r=e.diaria_padrao===0?``:t(e.diaria_padrao);return s`
    <div class="imovel__cabeca">
      <h2 class="secao">${a.tarifas.titulo}</h2>
      <kk-button size="small" @click=${()=>H(ke(e.id??0))}>
        <kk-icon slot="prefix" name="plus"></kk-icon>${a.tarifas.nova}
      </kk-button>
    </div>
    ${n.length===0?s`<p class="contagem">${a.tarifas.vazio(r)}</p>`:s`
          <div class="lista">
            ${n.map(e=>s`
                <button class="linha" data-tarifa=${e.id??0} @click=${()=>H(Ae(e))}>
                  <kk-icon class="linha__icone" name="calendar-event"></kk-icon>
                  <span class="linha__texto">
                    <span class="linha__rotulo">${e.nome}</span>
                    <span class="linha__sub">
                      ${a.tarifas.linha(u(e.inicio),u(e.fim),t(e.diaria),e.minimo_noites)}
                    </span>
                  </span>
                  <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
                </button>
              `)}
          </div>
        `}
  `}function Z(e){return b(e)?s`<span class="linha__selo imovel__selo" data-alerta="vencida">${a.imoveis.vencida}</span>`:x(e)?s`<span class="linha__selo imovel__selo" data-alerta="vencendo">${a.imoveis.vencendo}</span>`:l}function Q(e){let t=e.bairro===``?e.cidade:e.bairro;return[a.tiposDeImovel[e.tipo],e.quartos===0?``:a.imoveis.quartosN(e.quartos),t,e.finalidades.map(e=>a.finalidades[e]).join(`, `)].filter(e=>e!==``).join(` · `)}function Fe(e){let t=g(e,j);return s`
    <button class="linha" data-imovel=${e.id??0} @click=${()=>i(`imoveis/${e.id??0}`)}>
      <kk-icon class="linha__icone" name="home"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${W(e)} · ${e.titulo}</span>
        <span class="linha__sub">${Q(e)}</span>
      </span>
      ${Z(e)}
      <span class="linha__selo" data-situacao=${t}>${a.situacoes[t]}</span>
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function Ie(){return O.filter(e=>ue(e,N,W(e))&&(P===``||g(e,j)===P))}function Le(){if(O.length===0)return s`
      <kk-empty-state icon="building-community" heading=${a.imoveis.vazio}>
        ${a.imoveis.vazioTexto}
        <kk-button slot="action" variant="primary" @click=${()=>R(q())}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${a.imoveis.novo}
        </kk-button>
      </kk-empty-state>
    `;let e=Ie(),t=O.filter(e=>b(e)||x(e));return s`
    ${t.length===0?l:s`
          <p class="imovel__alerta" role="status">
            <kk-icon name="clock-exclamation"></kk-icon>${a.imoveis.aRenovar(t.length)}
          </p>
        `}
    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        label=${a.imoveis.buscar}
        placeholder=${a.imoveis.buscarPlaceholder}
        clearable
        .value=${N}
        @kk-input=${e=>{N=J(e),c()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
      <kk-select
        name="filtro-situacao"
        label=${a.imoveis.situacao}
        .value=${P===``?`todas`:P}
        @kk-change=${e=>{let t=J(e);P=C.find(e=>e===t)??``,c()}}
      >
        <kk-option value="todas">${a.imoveis.todasSituacoes}</kk-option>
        ${C.map(e=>s`<kk-option value=${e}>${a.situacoes[e]}</kk-option>`)}
      </kk-select>
    </div>
    <p class="contagem" aria-live="polite">${a.imoveis.contagem(e.length,O.length)}</p>
    ${e.length===0?s`<kk-empty-state>${a.imoveis.semResultado}</kk-empty-state>`:s`<div class="lista">${e.map(Fe)}</div>`}
  `}function $(e,t){return t===``?l:s`<dt>${e}</dt><dd>${t}</dd>`}function Re(e){let t=A.find(t=>t.id===e);return t===void 0?``:t.telefone===``?t.nome:s`${t.nome} · <a href=${`tel:${t.telefone.replace(/[^\d+]/g,``)}`}>${t.telefone}</a>`}function ze(e){let t=a.autorizacoes[e.autorizacao];return e.autorizacao===`sem`||e.autorizacao_ate===``?t:a.imoveis.autorizacaoAteData(t,u(e.autorizacao_ate))}function Be(e){return[e.preco_venda===0?``:a.imoveis.precoVendaDe(t(e.preco_venda)),e.aluguel_mensal===0?``:a.imoveis.aluguelDe(t(e.aluguel_mensal)),e.diaria_padrao===0?``:a.imoveis.diariaDe(t(e.diaria_padrao))].filter(e=>e!==``).join(` · `)}function Ve(e){return[e.condominio===0?``:a.imoveis.condominioDe(t(e.condominio)),e.iptu===0?``:a.imoveis.iptuDe(t(e.iptu))].filter(e=>e!==``).join(` · `)}function He(e){return[e.quartos===0?``:a.imoveis.quartosN(e.quartos),e.suites===0?``:a.imoveis.suitesN(e.suites),e.banheiros===0?``:a.imoveis.banheirosN(e.banheiros),e.vagas===0?``:a.imoveis.vagasN(e.vagas),e.hospedes===0?``:a.imoveis.hospedesN(e.hospedes),e.area===0?``:a.imoveis.areaDe(e.area),e.distancia_mar===0?``:a.imoveis.marA(e.distancia_mar)].filter(e=>e!==``).join(` · `)}function Ue(e){return e.fotos.length===0?l:s`
    <h2 class="secao">${a.imoveis.fotos}</h2>
    <div class="imovel__fotos">
      ${e.fotos.map((t,n)=>s`
          <a class="imovel__foto" href=${t} target="_blank" rel="noopener noreferrer">
            <img
              src=${t}
              alt=${a.imoveis.fotoN(n+1,e.titulo)}
              loading="lazy"
              referrerpolicy="no-referrer"
              @error=${e=>{e.target.hidden=!0}}
            />
            <kk-icon name="photo"></kk-icon>
          </a>
        `)}
    </div>
  `}function We(e){let t=g(e,j),n=b(e)||x(e);return s`
    <div class="imovel">
      <p class="imovel__selos">
        <span class="linha__selo" data-situacao=${t}>${a.situacoes[t]}</span>
        ${Z(e)}
      </p>
      <p class="imovel__resumo">${Q(e)}</p>

      <div class="imovel__acoes">
        <kk-button name="editar" @click=${()=>R(ve(e))}>
          <kk-icon slot="prefix" name="pencil"></kk-icon>${a.acoes.editar}
        </kk-button>
        ${e.autorizacao===`sem`?l:s`
              <kk-button variant=${n?`primary`:`default`} @click=${()=>void Ce(e)}>
                <kk-icon slot="prefix" name="refresh"></kk-icon>${a.imoveis.renovar}
              </kk-button>
            `}
      </div>

      <h2 class="secao">${a.imoveis.secaoCaptacao}</h2>
      <dl class="imovel__dados">
        ${$(a.imoveis.autorizacao,ze(e))}
        ${$(a.imoveis.captadoEm,e.captado_em===``?``:u(e.captado_em))}
        ${$(a.imoveis.captador,e.captador_id===void 0?a.imoveis.captadoPorMim:G(e.captador_id))}
        ${$(a.imoveis.chaves,a.chaves[e.chaves])}
        ${$(a.imoveis.proprietario,Re(e.proprietario_id))}
      </dl>

      <h2 class="secao">${a.imoveis.secaoImovel}</h2>
      <dl class="imovel__dados">
        ${$(a.imoveis.endereco,ne(e))}
        ${$(a.imoveis.cep,e.cep)}
        ${$(a.imoveis.secaoMedidas,He(e))}
        ${$(a.imoveis.secaoPrecos,Be(e))}
        ${$(a.imoveis.encargos,Ve(e))}
        ${$(a.imoveis.comodidades,e.comodidades.map(e=>a.comodidades[e]).join(`, `))}
        ${$(a.imoveis.descricao,e.descricao)}
      </dl>

      ${m(e,`temporada`)?Pe(e):l} ${Ue(e)}
    </div>
  `}var Ge={titulo(e){if(e.args.length===0||!I.terminou)return;let t=K(e);return t===void 0?void 0:`${W(t)} · ${t.titulo}`},voltarPara(e){return e.args.length===0?`home`:`imoveis`},aoVoltar:()=>L.aoVoltar()||V.aoVoltar(),acoes(e){if(!(!I.terminou||e.args.length>0))return s`
      <kk-icon-button name="plus" label=${a.imoveis.novo} @click=${()=>R(q())}></kk-icon-button>
    `},conteudo(e){let t=I.espera();if(t!==null)return t;let n=e.args.length===0?Le():(()=>{let t=K(e);return t===void 0?_e(a.imoveis.naoAchado,a.imoveis.voltarACarteira,`imoveis`):We(t)})();return s`
      ${n} ${L.desenhar(Oe)}
      ${V.desenhar(Ne)}
    `}};export{Ge as telaImoveis};