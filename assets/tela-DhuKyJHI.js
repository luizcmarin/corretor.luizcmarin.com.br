import{L as e,R as t,S as n,_ as r,_t as i,ft as a,g as o,gt as s,h as c,j as l,mt as u,nt as d,pt as f,v as p,x as m,y as h}from"./index-DMS_dTZa.js";import{H as g,P as _,Q as v,Sn as y}from"./dados-r9WBATI0.js";import{t as b}from"./chunk.UPMWBJLC-CN-IzUJW.js";import{n as x,o as S,r as C,t as w}from"./campos-j7V2WXhg.js";function T(e,t,n){let r=e.indexOf(t);if(n===`ArrowRight`)return e[(r+1)%e.length];if(n===`ArrowLeft`)return e[(r-1+e.length)%e.length];if(n===`Home`)return e[0];if(n===`End`)return e[e.length-1]}function E(e){let{abas:t,atual:n,prefixo:r,ir:i}=e,a=e=>{let r=T(t,n,e.key);r!==void 0&&(e.preventDefault(),i(r,!0))};return s`
    <div class=${e.classe?`chips ${e.classe}`:`chips`} role="tablist" aria-label=${e.rotulo}>
      ${t.map(t=>s`
          <button
            type="button"
            class="chip"
            role="tab"
            id=${`${r}-aba-${t}`}
            aria-controls=${`${r}-painel`}
            aria-selected=${n===t}
            tabindex=${n===t?0:-1}
            ?data-ativo=${n===t}
            @click=${()=>i(t)}
            @keydown=${a}
          >
            <kk-icon name=${e.icones[t]}></kk-icon>
            ${e.nome(t)}
          </button>
        `)}
    </div>
  `}function D({acessibilidade:e,tema:t,notificar:n,frases:a}){let{lerAcessibilidade:o,mudarAcessibilidade:c}=e;function l(e){c(e),f()}function u(e,t,n){return s`
      <kk-switch
        class="kk-acessibilidade__opcao"
        name=${e}
        help-text=${n}
        ?checked=${o()[e]}
        @kk-change=${t=>{l({[e]:t.target.checked})}}
      >
        ${t}
      </kk-switch>
    `}function d(){let e=o().texto;return s`
      <div class="kk-acessibilidade__opcao">
        <span class="kk-acessibilidade__rotulo" id="a11y-texto">${a.texto}</span>
        <div class="kk-acessibilidade__graus" role="radiogroup" aria-labelledby="a11y-texto">
          ${p.map(t=>s`
              <button
                type="button"
                class="chip kk-acessibilidade__grau"
                role="radio"
                aria-checked=${t===e}
                ?data-ativo=${t===e}
                data-grau=${t}
                style="font-size: ${t/100}em"
                @click=${()=>l({texto:t})}
              >
                ${a.grau(t)}
              </button>
            `)}
        </div>
        <p class="kk-acessibilidade__ajuda">${a.textoAjuda}</p>
      </div>
    `}function m(){return s`
      <kk-switch
        class="kk-acessibilidade__opcao"
        help-text=${a.temaAjuda}
        ?checked=${t.temaAtual()===`escuro`}
        @kk-change=${e=>{t.aplicarTema(e.target.checked?`escuro`:`claro`),f()}}
      >
        ${a.tema}
      </kk-switch>
    `}function g(e,t,n){return s`
      <div class="kk-acessibilidade__sistema">
        <kk-icon name=${e}></kk-icon>
        <div>
          <strong>${t}</strong>
          <p>${n}</p>
        </div>
      </div>
    `}let _=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return s`
    <div class="kk-acessibilidade">
      <p class="kk-acessibilidade__intro">${a.intro}</p>

      <h3 class="secao"><kk-icon name="eye"></kk-icon>${a.visao}</h3>
      ${d()} ${m()}
      ${u(`contraste`,a.contraste,a.contrasteAjuda)}
      ${u(`sublinhar`,a.sublinhar,a.sublinharAjuda)}
      ${u(`espacamento`,a.espacamento,a.espacamentoAjuda)}

      <h3 class="secao"><kk-icon name="player-pause"></kk-icon>${a.movimentoSecao}</h3>
      ${u(`movimento`,a.movimento,a.movimentoAjuda)}
      ${_?s`<p class="kk-acessibilidade__nota">${a.movimentoSistema}</p>`:i}

      <h3 class="secao"><kk-icon name="hand-finger"></kk-icon>${a.toqueSecao}</h3>
      ${u(`alvos`,a.alvos,a.alvosAjuda)} ${u(`foco`,a.foco,a.focoAjuda)}

      <h3 class="secao"><kk-icon name="ear"></kk-icon>${a.avisosSecao}</h3>
      ${h()?u(`vibrar`,a.vibrar,a.vibrarAjuda):s`<p class="kk-acessibilidade__nota">${a.semVibracao}</p>`}

      <h3 class="secao"><kk-icon name="device-mobile"></kk-icon>${a.sistemaSecao}</h3>
      ${g(`speakerphone`,a.leitorTitulo,a.leitorTexto)}
      ${g(`typography`,a.fonteTitulo,a.fonteTexto)}
      ${g(`zoom-in`,a.zoomTitulo,a.zoomTexto)}

      <div class="kk-acessibilidade__normas">
        <kk-icon name="accessible"></kk-icon>
        <p>${a.normas}</p>
      </div>

      <kk-button
        class="kk-acessibilidade__restaurar"
        variant="neutral"
        outline
        @click=${()=>{l(r),n(a.restaurado,`neutral`)}}
      >
        <kk-icon slot="prefix" name="refresh"></kk-icon>
        ${a.restaurar}
      </kk-button>
    </div>
  `}function O(){return D({acessibilidade:o,tema:{temaAtual:n,aplicarTema:m},notificar:c,frases:l.acessibilidade})}var k=800,A=[`nome`,`creci`,`telefone`,`pix`,`prefixo`],j=[`comissaoVendaPct`,`taxaAdminPct`,`comissaoTemporadaPct`,`divisaoParceiroPct`,`prazoAutorizacaoDias`,`sinalPct`,`minimoNoites`,`diasRepasse`],M=[`taxaLimpeza`],N=L(v),P=``,F,I=new Set;function L(t){let n={};for(let e of A)n[e]=t[e];for(let e of j)n[e]=C(t[e]);for(let r of M)n[r]=t[r]===0?``:e(t[r]);return n}var R=new b(`Ajustes`,async()=>{N=L(await _()),P=``,I.clear()});u(`ajustes`,()=>{R.esquecer(),Y=null});function z(){let e={},t=0;for(let t of A)e[t]=N[t];for(let n of[...j,...M]){let r=N[n];r.trim()!==``&&(S(n,r)===void 0?e[n]=n===`taxaLimpeza`?y(r):x(r):t+=1)}return{dados:e,tortos:t}}async function B(){let{dados:e,tortos:n}=z();try{await g(e);let r=t(Date.now());P=n===0?l.ajustes.salvoAs(r):l.ajustes.salvoComAviso(r,n)}catch(e){console.error(`Ajustes: a gravação falhou.`,e),P=a(e)}f()}function V(e,t){N={...N,[e]:t},P=l.ajustes.salvando,clearTimeout(F),F=setTimeout(()=>void B(),k)}function H(){return d`
    <div class="formulario">
      <p class="ajustes__status" aria-live="polite">${P}</p>
      <p class="ajustes__intro">${l.ajustes.voceIntro}</p>

      ${w(`nome`,{rotulo:l.ajustes.nome,palavras:!0,valor:N.nome,conferidos:I,aoMudar:e=>V(`nome`,e)})}
      <div class="formulario__par">
        ${w(`creci`,{rotulo:l.ajustes.creci,ajuda:l.ajustes.creciAjuda,valor:N.creci,conferidos:I,aoMudar:e=>V(`creci`,e)})}
        ${w(`telefone`,{rotulo:l.ajustes.telefone,tipo:`tel`,valor:N.telefone,conferidos:I,aoMudar:e=>V(`telefone`,e)})}
      </div>
      ${w(`pix`,{rotulo:l.ajustes.pix,ajuda:l.ajustes.pixAjuda,valor:N.pix,conferidos:I,aoMudar:e=>V(`pix`,e)})}
      ${w(`prefixo`,{rotulo:l.ajustes.prefixo,ajuda:l.ajustes.prefixoAjuda(v.prefixo),maximo:8,valor:N.prefixo,conferidos:I,aoMudar:e=>V(`prefixo`,e)})}
    </div>
  `}function U(){return d`
    <div class="formulario">
      <p class="ajustes__status" aria-live="polite">${P}</p>
      <p class="ajustes__intro">${l.ajustes.padroesIntro}</p>

      <h2 class="secao">${l.ajustes.secaoComissoes}</h2>
      <div class="formulario__par">
        ${w(`comissaoVendaPct`,{rotulo:l.ajustes.comissaoVenda,ajuda:l.ajustes.comissaoVendaAjuda,modo:`decimal`,valor:N.comissaoVendaPct,conferidos:I,aoMudar:e=>V(`comissaoVendaPct`,e)})}
        ${w(`divisaoParceiroPct`,{rotulo:l.ajustes.divisaoParceiro,ajuda:l.ajustes.divisaoParceiroAjuda,modo:`decimal`,valor:N.divisaoParceiroPct,conferidos:I,aoMudar:e=>V(`divisaoParceiroPct`,e)})}
      </div>
      <div class="formulario__par">
        ${w(`comissaoTemporadaPct`,{rotulo:l.ajustes.comissaoTemporada,ajuda:l.ajustes.comissaoTemporadaAjuda,modo:`decimal`,valor:N.comissaoTemporadaPct,conferidos:I,aoMudar:e=>V(`comissaoTemporadaPct`,e)})}
        ${w(`taxaAdminPct`,{rotulo:l.ajustes.taxaAdmin,ajuda:l.ajustes.taxaAdminAjuda,modo:`decimal`,valor:N.taxaAdminPct,conferidos:I,aoMudar:e=>V(`taxaAdminPct`,e)})}
      </div>

      <h2 class="secao">${l.ajustes.secaoTemporada}</h2>
      <div class="formulario__par">
        ${w(`sinalPct`,{rotulo:l.ajustes.sinal,ajuda:l.ajustes.sinalAjuda,modo:`decimal`,valor:N.sinalPct,conferidos:I,aoMudar:e=>V(`sinalPct`,e)})}
        ${w(`taxaLimpeza`,{rotulo:l.ajustes.taxaLimpeza,ajuda:l.ajustes.taxaLimpezaAjuda,modo:`decimal`,valor:N.taxaLimpeza,conferidos:I,aoMudar:e=>V(`taxaLimpeza`,e)})}
      </div>
      <div class="formulario__par">
        ${w(`minimoNoites`,{rotulo:l.ajustes.minimoNoites,ajuda:l.ajustes.minimoNoitesAjuda,modo:`numeric`,valor:N.minimoNoites,conferidos:I,aoMudar:e=>V(`minimoNoites`,e)})}
        ${w(`diasRepasse`,{rotulo:l.ajustes.diasRepasse,ajuda:l.ajustes.diasRepasseAjuda,modo:`numeric`,valor:N.diasRepasse,conferidos:I,aoMudar:e=>V(`diasRepasse`,e)})}
      </div>

      <h2 class="secao">${l.ajustes.secaoCaptacao}</h2>
      ${w(`prazoAutorizacaoDias`,{rotulo:l.ajustes.prazoAutorizacao,ajuda:l.ajustes.prazoAutorizacaoAjuda,modo:`numeric`,valor:N.prazoAutorizacaoDias,conferidos:I,aoMudar:e=>V(`prazoAutorizacaoDias`,e)})}
    </div>
  `}var W=[`voce`,`padroes`,`acessibilidade`],G={voce:`#/ajustes`,padroes:`#/ajustes/padroes`,acessibilidade:`#/ajustes/acessibilidade`},K={voce:`id-badge-2`,padroes:`adjustments`,acessibilidade:`accessible`};function q(e){return e===`padroes`?l.ajustes.abaPadroes:e===`acessibilidade`?l.ajustes.abaAcessibilidade:l.ajustes.abaVoce}var J=`voce`,Y=null;function X(e,t=!1){J=e,history.replaceState(history.state,``,G[e]),f(),t&&document.querySelector(`#ajustes-aba-${e}`)?.focus()}function Z(){return E({abas:W,atual:J,prefixo:`ajustes`,rotulo:l.ajustes.abas,icones:K,nome:q,ir:X,classe:`ajustes__abas`})}function Q(e){let t=e.args[0];return W.find(e=>e===t)??`voce`}var $={conteudo(e){let t=e.args.join(`/`);t!==Y&&(J=Q(e),Y=t);let n=J===`acessibilidade`?null:R.espera();return d`
      ${Z()}
      <div id="ajustes-painel" role="tabpanel" aria-labelledby=${`ajustes-aba-${J}`}>
        ${n??(J===`acessibilidade`?O():J===`padroes`?U():H())}
      </div>
    `}};export{$ as telaAjustes};