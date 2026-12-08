import{A as e,M as t,dt as n,et as r,m as i,mt as a,tt as o}from"./index-BzhAS1Z3.js";import{t as s}from"./chunk.UPMWBJLC-D9ubzPg5.js";import{K as c,P as l,V as u,Z as d,dn as f,in as p,k as m,rn as h}from"./dados-D4uE4RIf.js";import{n as g,r as _,t as v}from"./campos-Ja55mrpf.js";import{t as y}from"./dialogo-dvkNtwiS.js";var b=[],x=50,S=``,C=``,w=null,T=``,E=new Set;async function D(){let[e,t]=await Promise.all([m(),l()]);b=e,x=t.divisaoParceiroPct}var O=new s(`Pessoas`,D);a(`pessoas`,()=>{O.esquecer(),w=null,S=``,C=``});function k(e){return{...e.id===void 0?{}:{id:e.id},nome:e.nome,telefone:e.telefone,email:e.email,documento:e.documento,papeis:[...e.papeis],parceiro_tipo:e.parceiro_tipo===``?`corretor`:e.parceiro_tipo,parceiro_creci:e.parceiro_creci,divisao_pct:_(e.divisao_pct),pix:e.pix,observacoes:e.observacoes}}function A(e){w=e,T=``,E.clear(),n()}function j(){A({nome:``,telefone:``,email:``,documento:``,papeis:C===``?[`cliente`]:[C],parceiro_tipo:`corretor`,parceiro_creci:``,divisao_pct:C===`parceiro`?_(x):``,pix:``,observacoes:``})}function M(){w=null,T=``,n()}function N(e){w!==null&&(w={...w,...e})}async function P(t){if(t.nome.trim()===``)T=e.pessoas.semNome,n();else{try{await c({...t.id===void 0?{}:{id:t.id},nome:t.nome,telefone:t.telefone,email:t.email,documento:t.documento,papeis:t.papeis,parceiro_tipo:t.parceiro_tipo,parceiro_creci:t.parceiro_creci,divisao_pct:t.divisao_pct.trim()===``?x:g(t.divisao_pct),pix:t.pix,observacoes:t.observacoes})}catch(t){console.error(`Pessoas: a gravação falhou.`,t),i(e.pessoas.naoSalva,`danger`);return}w=null,i(e.pessoas.salva),await D(),n()}}async function F(t,r){let a=await d(t);if(a>0)T=e.pessoas.emUso(r,a),n();else if(await y({titulo:e.pessoas.excluirTitulo,texto:e.pessoas.excluirTexto(r),rotuloConfirmar:e.acoes.excluir,variante:`danger`})){try{if(await u(t,...h)===`em-uso`){T=e.pessoas.emUso(r,await d(t)),n();return}}catch(t){console.error(`Pessoas: a exclusão falhou.`,t),i(e.pessoas.naoExcluida,`danger`);return}w=null,i(e.pessoas.excluida),await D(),n()}}function I(e){return e.target.value}function L(t){return o`
    <fieldset class="caixas" data-grupo="papeis">
      <legend class="caixas__titulo">${e.pessoas.papeis}</legend>
      ${h.map(r=>o`
          <kk-checkbox
            value=${r}
            ?checked=${t.papeis.includes(r)}
            @kk-change=${e=>{if(w===null)return;let t=e.target.checked;N({papeis:h.filter(e=>e===r?t:w?.papeis.includes(e)),divisao_pct:r===`parceiro`&&t&&w.divisao_pct===``?_(x):w.divisao_pct}),n()}}
          >
            ${e.papeis[r]}
          </kk-checkbox>
        `)}
      <p class="caixas__ajuda">${e.pessoas.papeisAjuda}</p>
    </fieldset>
  `}function R(t){return t.papeis.includes(`parceiro`)?o`
    <fieldset class="caixas pessoa__parceiro">
      <legend class="caixas__titulo">${e.papeis.parceiro}</legend>
      <div class="formulario__par">
        <kk-select
          name="parceiro_tipo"
          label=${e.pessoas.parceiroTipo}
          .value=${t.parceiro_tipo}
          @kk-change=${e=>N({parceiro_tipo:I(e)})}
        >
          ${p.map(t=>o`<kk-option value=${t}>${e.tiposDeParceiro[t]}</kk-option>`)}
        </kk-select>
        ${v(`parceiro_creci`,{rotulo:e.pessoas.creci,valor:t.parceiro_creci,conferidos:E,aoMudar:e=>N({parceiro_creci:e})})}
      </div>
      ${v(`divisao_pct`,{rotulo:e.pessoas.divisao,ajuda:e.pessoas.divisaoAjuda,modo:`decimal`,valor:t.divisao_pct,conferidos:E,aoMudar:e=>N({divisao_pct:e})})}
    </fieldset>
  `:r}function z(t){return o`
    <kk-dialog
      open
      class="pessoa-form"
      label=${t.id===void 0?e.pessoas.nova:e.pessoas.editar}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&M()}}
    >
      <div class="formulario">
        ${v(`nome`,{rotulo:e.pessoas.nome,obrigatorio:!0,palavras:!0,valor:t.nome,conferidos:E,aoMudar:e=>N({nome:e})})}

        <div class="formulario__par">
          ${v(`telefone`,{rotulo:e.pessoas.telefone,tipo:`tel`,valor:t.telefone,conferidos:E,aoMudar:e=>N({telefone:e})})}
          ${v(`email`,{rotulo:e.pessoas.email,tipo:`email`,valor:t.email,conferidos:E,aoMudar:e=>N({email:e})})}
        </div>

        <div class="formulario__par">
          ${v(`documento`,{rotulo:e.pessoas.documento,ajuda:e.pessoas.documentoAjuda,modo:`numeric`,valor:t.documento,conferidos:E,aoMudar:e=>N({documento:e})})}
          ${v(`pix`,{rotulo:e.pessoas.pix,ajuda:e.pessoas.pixAjuda,valor:t.pix,conferidos:E,aoMudar:e=>N({pix:e})})}
        </div>

        ${L(t)} ${R(t)}

        ${v(`observacoes`,{rotulo:e.pessoas.observacoes,linhas:3,valor:t.observacoes,conferidos:E,aoMudar:e=>N({observacoes:e})})}

        ${T===``?r:o`<p class="erro" role="alert">${T}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${t.id===void 0?r:o`
              <kk-button
                class="dialogo__excluir"
                variant="danger"
                outline
                @click=${()=>{w?.id!==void 0&&F(w.id,w.nome)}}
              >
                <kk-icon slot="prefix" name="trash"></kk-icon>${e.acoes.excluir}
              </kk-button>
            `}
        <kk-button @click=${M}>${e.acoes.cancelar}</kk-button>
        <kk-button
          variant="primary"
          @click=${()=>{w!==null&&P(w)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${e.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function B(t){let n=t.papeis.length===0?[e.pessoas.semPapel]:t.papeis.map(t=>e.papeis[t]),r=t.papeis.includes(`parceiro`)&&t.divisao_pct>0?[e.pessoas.fica(t.divisao_pct)]:[];return[...n,...r,t.telefone].filter(e=>e!==``).join(` · `)}function V(e){return o`
    <button class="linha" data-pessoa=${e.id??0} @click=${()=>A(k(e))}>
      <kk-icon
        class="linha__icone"
        name=${e.papeis.includes(`parceiro`)?`heart-handshake`:`user`}
      ></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${e.nome}</span>
        <span class="linha__sub">${B(e)}</span>
      </span>
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function H(){return b.filter(e=>(C===``||e.papeis.includes(C))&&t(S,e.nome,e.telefone,e.email,e.documento))}function U(){return o`
    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        label=${e.pessoas.buscar}
        clearable
        .value=${S}
        @kk-input=${e=>{S=I(e),n()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>

      <kk-select
        name="filtro-papel"
        label=${e.pessoas.filtroPapel}
        .value=${C===``?`todos`:C}
        @kk-change=${e=>{let t=I(e);C=f(t)?t:``,n()}}
      >
        <kk-option value="todos">${e.pessoas.filtroTodos}</kk-option>
        ${h.map(t=>o`<kk-option value=${t}>${e.papeis[t]}</kk-option>`)}
      </kk-select>
    </div>
  `}function W(){if(b.length===0)return o`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="users"></kk-icon>
        <strong>${e.pessoas.vazio}</strong>
        <p>${e.pessoas.vazioTexto}</p>
        <kk-button variant="primary" @click=${j}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${e.pessoas.nova}
        </kk-button>
      </div>
    `;let t=H();return o`
    ${U()}
    <p class="contagem" aria-live="polite">${e.pessoas.contagem(t.length)}</p>
    ${t.length===0?o`<p class="vazio">${e.pessoas.nenhumaAchada}</p>`:o`<div class="lista">${t.map(V)}</div>`}
  `}var G={aoVoltar(){return w!==null&&(M(),!0)},acoes(){if(O.terminou)return o`<kk-icon-button name="plus" label=${e.pessoas.nova} @click=${j}></kk-icon-button>`},conteudo(){let e=O.espera();return e===null?o`${W()} ${w===null?r:z(w)}`:e}};export{G as telaPessoas};