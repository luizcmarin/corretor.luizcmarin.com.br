import{A as e,I as t,L as n,_ as r,b as i,dt as a,ft as o,g as s,h as c,m as l,mt as u,pt as d,tt as f,ut as p,v as m,x as h}from"./index-BzhAS1Z3.js";import{t as g}from"./dinheiro-Dqsv8I51.js";import{t as _}from"./chunk.UPMWBJLC-D9ubzPg5.js";import{H as v,P as y,Q as b}from"./dados-D4uE4RIf.js";import{i as x,n as S,r as C,t as w}from"./campos-Ja55mrpf.js";function T(e,t,n){let r=e.indexOf(t);if(n===`ArrowRight`)return e[(r+1)%e.length];if(n===`ArrowLeft`)return e[(r-1+e.length)%e.length];if(n===`Home`)return e[0];if(n===`End`)return e[e.length-1]}function E(e){let{abas:t,atual:n,prefixo:r,ir:i}=e,a=e=>{let r=T(t,n,e.key);r!==void 0&&(e.preventDefault(),i(r,!0))};return o`
    <div class=${e.classe?`chips ${e.classe}`:`chips`} role="tablist" aria-label=${e.rotulo}>
      ${t.map(t=>o`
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
  `}function D({acessibilidade:e,tema:t,notificar:n,frases:i}){let{lerAcessibilidade:c,mudarAcessibilidade:l}=e;function u(e){l(e),a()}function f(e,t,n){return o`
      <kk-switch
        class="kk-acessibilidade__opcao"
        name=${e}
        help-text=${n}
        ?checked=${c()[e]}
        @kk-change=${t=>{u({[e]:t.target.checked})}}
      >
        ${t}
      </kk-switch>
    `}function p(){let e=c().texto;return o`
      <div class="kk-acessibilidade__opcao">
        <span class="kk-acessibilidade__rotulo" id="a11y-texto">${i.texto}</span>
        <div class="kk-acessibilidade__graus" role="radiogroup" aria-labelledby="a11y-texto">
          ${r.map(t=>o`
              <button
                type="button"
                class="chip kk-acessibilidade__grau"
                role="radio"
                aria-checked=${t===e}
                ?data-ativo=${t===e}
                data-grau=${t}
                style="font-size: ${t/100}em"
                @click=${()=>u({texto:t})}
              >
                ${i.grau(t)}
              </button>
            `)}
        </div>
        <p class="kk-acessibilidade__ajuda">${i.textoAjuda}</p>
      </div>
    `}function h(){return o`
      <kk-switch
        class="kk-acessibilidade__opcao"
        help-text=${i.temaAjuda}
        ?checked=${t.temaAtual()===`escuro`}
        @kk-change=${e=>{t.aplicarTema(e.target.checked?`escuro`:`claro`),a()}}
      >
        ${i.tema}
      </kk-switch>
    `}function g(e,t,n){return o`
      <div class="kk-acessibilidade__sistema">
        <kk-icon name=${e}></kk-icon>
        <div>
          <strong>${t}</strong>
          <p>${n}</p>
        </div>
      </div>
    `}let _=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return o`
    <div class="kk-acessibilidade">
      <p class="kk-acessibilidade__intro">${i.intro}</p>

      <h3 class="secao"><kk-icon name="eye"></kk-icon>${i.visao}</h3>
      ${p()} ${h()}
      ${f(`contraste`,i.contraste,i.contrasteAjuda)}
      ${f(`sublinhar`,i.sublinhar,i.sublinharAjuda)}
      ${f(`espacamento`,i.espacamento,i.espacamentoAjuda)}

      <h3 class="secao"><kk-icon name="player-pause"></kk-icon>${i.movimentoSecao}</h3>
      ${f(`movimento`,i.movimento,i.movimentoAjuda)}
      ${_?o`<p class="kk-acessibilidade__nota">${i.movimentoSistema}</p>`:d}

      <h3 class="secao"><kk-icon name="hand-finger"></kk-icon>${i.toqueSecao}</h3>
      ${f(`alvos`,i.alvos,i.alvosAjuda)} ${f(`foco`,i.foco,i.focoAjuda)}

      <h3 class="secao"><kk-icon name="ear"></kk-icon>${i.avisosSecao}</h3>
      ${m()?f(`vibrar`,i.vibrar,i.vibrarAjuda):o`<p class="kk-acessibilidade__nota">${i.semVibracao}</p>`}

      <h3 class="secao"><kk-icon name="device-mobile"></kk-icon>${i.sistemaSecao}</h3>
      ${g(`speakerphone`,i.leitorTitulo,i.leitorTexto)}
      ${g(`typography`,i.fonteTitulo,i.fonteTexto)}
      ${g(`zoom-in`,i.zoomTitulo,i.zoomTexto)}

      <div class="kk-acessibilidade__normas">
        <kk-icon name="accessible"></kk-icon>
        <p>${i.normas}</p>
      </div>

      <kk-button
        class="kk-acessibilidade__restaurar"
        variant="neutral"
        outline
        @click=${()=>{u(s),n(i.restaurado,`neutral`)}}
      >
        <kk-icon slot="prefix" name="refresh"></kk-icon>
        ${i.restaurar}
      </kk-button>
    </div>
  `}function O(){return D({acessibilidade:c,tema:{temaAtual:h,aplicarTema:i},notificar:l,frases:e.acessibilidade})}var k=800,A=[`nome`,`creci`,`telefone`,`pix`,`prefixo`],j=[`comissaoVendaPct`,`taxaAdminPct`,`comissaoTemporadaPct`,`divisaoParceiroPct`,`prazoAutorizacaoDias`,`sinalPct`,`minimoNoites`,`diasRepasse`],M=[`taxaLimpeza`],N=L(b),P=``,F,I=new Set;function L(e){let n={};for(let t of A)n[t]=e[t];for(let t of j)n[t]=C(e[t]);for(let r of M)n[r]=e[r]===0?``:t(e[r]);return n}var R=new _(`Ajustes`,async()=>{N=L(await y()),P=``,I.clear()});u(`ajustes`,()=>{R.esquecer(),Y=null});function z(){let e={},t=0;for(let t of A)e[t]=N[t];for(let n of[...j,...M]){let r=N[n];r.trim()!==``&&(x(n,r)===void 0?e[n]=n===`taxaLimpeza`?g(r):S(r):t+=1)}return{dados:e,tortos:t}}async function B(){let{dados:t,tortos:r}=z();try{await v(t);let i=n(Date.now());P=r===0?e.ajustes.salvoAs(i):e.ajustes.salvoComAviso(i,r)}catch(e){console.error(`Ajustes: a gravação falhou.`,e),P=p(e)}a()}function V(t,n){N={...N,[t]:n},P=e.ajustes.salvando,clearTimeout(F),F=setTimeout(()=>void B(),k)}function H(){return f`
    <div class="formulario">
      <p class="ajustes__status" aria-live="polite">${P}</p>
      <p class="ajustes__intro">${e.ajustes.voceIntro}</p>

      ${w(`nome`,{rotulo:e.ajustes.nome,palavras:!0,valor:N.nome,conferidos:I,aoMudar:e=>V(`nome`,e)})}
      <div class="formulario__par">
        ${w(`creci`,{rotulo:e.ajustes.creci,ajuda:e.ajustes.creciAjuda,valor:N.creci,conferidos:I,aoMudar:e=>V(`creci`,e)})}
        ${w(`telefone`,{rotulo:e.ajustes.telefone,tipo:`tel`,valor:N.telefone,conferidos:I,aoMudar:e=>V(`telefone`,e)})}
      </div>
      ${w(`pix`,{rotulo:e.ajustes.pix,ajuda:e.ajustes.pixAjuda,valor:N.pix,conferidos:I,aoMudar:e=>V(`pix`,e)})}
      ${w(`prefixo`,{rotulo:e.ajustes.prefixo,ajuda:e.ajustes.prefixoAjuda(b.prefixo),maximo:8,valor:N.prefixo,conferidos:I,aoMudar:e=>V(`prefixo`,e)})}
    </div>
  `}function U(){return f`
    <div class="formulario">
      <p class="ajustes__status" aria-live="polite">${P}</p>
      <p class="ajustes__intro">${e.ajustes.padroesIntro}</p>

      <h2 class="secao">${e.ajustes.secaoComissoes}</h2>
      <div class="formulario__par">
        ${w(`comissaoVendaPct`,{rotulo:e.ajustes.comissaoVenda,ajuda:e.ajustes.comissaoVendaAjuda,modo:`decimal`,valor:N.comissaoVendaPct,conferidos:I,aoMudar:e=>V(`comissaoVendaPct`,e)})}
        ${w(`divisaoParceiroPct`,{rotulo:e.ajustes.divisaoParceiro,ajuda:e.ajustes.divisaoParceiroAjuda,modo:`decimal`,valor:N.divisaoParceiroPct,conferidos:I,aoMudar:e=>V(`divisaoParceiroPct`,e)})}
      </div>
      <div class="formulario__par">
        ${w(`comissaoTemporadaPct`,{rotulo:e.ajustes.comissaoTemporada,ajuda:e.ajustes.comissaoTemporadaAjuda,modo:`decimal`,valor:N.comissaoTemporadaPct,conferidos:I,aoMudar:e=>V(`comissaoTemporadaPct`,e)})}
        ${w(`taxaAdminPct`,{rotulo:e.ajustes.taxaAdmin,ajuda:e.ajustes.taxaAdminAjuda,modo:`decimal`,valor:N.taxaAdminPct,conferidos:I,aoMudar:e=>V(`taxaAdminPct`,e)})}
      </div>

      <h2 class="secao">${e.ajustes.secaoTemporada}</h2>
      <div class="formulario__par">
        ${w(`sinalPct`,{rotulo:e.ajustes.sinal,ajuda:e.ajustes.sinalAjuda,modo:`decimal`,valor:N.sinalPct,conferidos:I,aoMudar:e=>V(`sinalPct`,e)})}
        ${w(`taxaLimpeza`,{rotulo:e.ajustes.taxaLimpeza,ajuda:e.ajustes.taxaLimpezaAjuda,modo:`decimal`,valor:N.taxaLimpeza,conferidos:I,aoMudar:e=>V(`taxaLimpeza`,e)})}
      </div>
      <div class="formulario__par">
        ${w(`minimoNoites`,{rotulo:e.ajustes.minimoNoites,ajuda:e.ajustes.minimoNoitesAjuda,modo:`numeric`,valor:N.minimoNoites,conferidos:I,aoMudar:e=>V(`minimoNoites`,e)})}
        ${w(`diasRepasse`,{rotulo:e.ajustes.diasRepasse,ajuda:e.ajustes.diasRepasseAjuda,modo:`numeric`,valor:N.diasRepasse,conferidos:I,aoMudar:e=>V(`diasRepasse`,e)})}
      </div>

      <h2 class="secao">${e.ajustes.secaoCaptacao}</h2>
      ${w(`prazoAutorizacaoDias`,{rotulo:e.ajustes.prazoAutorizacao,ajuda:e.ajustes.prazoAutorizacaoAjuda,modo:`numeric`,valor:N.prazoAutorizacaoDias,conferidos:I,aoMudar:e=>V(`prazoAutorizacaoDias`,e)})}
    </div>
  `}var W=[`voce`,`padroes`,`acessibilidade`],G={voce:`#/ajustes`,padroes:`#/ajustes/padroes`,acessibilidade:`#/ajustes/acessibilidade`},K={voce:`id-badge-2`,padroes:`adjustments`,acessibilidade:`accessible`};function q(t){return t===`padroes`?e.ajustes.abaPadroes:t===`acessibilidade`?e.ajustes.abaAcessibilidade:e.ajustes.abaVoce}var J=`voce`,Y=null;function X(e,t=!1){J=e,history.replaceState(history.state,``,G[e]),a(),t&&document.querySelector(`#ajustes-aba-${e}`)?.focus()}function Z(){return E({abas:W,atual:J,prefixo:`ajustes`,rotulo:e.ajustes.abas,icones:K,nome:q,ir:X,classe:`ajustes__abas`})}function Q(e){let t=e.args[0];return W.find(e=>e===t)??`voce`}var $={conteudo(e){let t=e.args.join(`/`);t!==Y&&(J=Q(e),Y=t);let n=J===`acessibilidade`?null:R.espera();return f`
      ${Z()}
      <div id="ajustes-painel" role="tabpanel" aria-labelledby=${`ajustes-aba-${J}`}>
        ${n??(J===`acessibilidade`?O():J===`padroes`?U():H())}
      </div>
    `}};export{$ as telaAjustes};