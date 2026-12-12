import{N as e,j as t,mt as n,nt as r,pt as i,tt as a}from"./index-DMS_dTZa.js";import{c as o,i as s,n as c,r as l,t as u}from"./cadastro-D-BDvkgp.js";import{t as d}from"./chunk.UPMWBJLC-CN-IzUJW.js";import{K as f,P as p,V as m,Z as h,dn as g,in as _,k as v,rn as y}from"./dados-r9WBATI0.js";import{n as b,r as x,t as S}from"./campos-j7V2WXhg.js";var C=[],w=50,T=``,E=``;async function D(){let[e,t]=await Promise.all([v(),p()]);C=e,w=t.divisaoParceiroPct}var O=new d(`Pessoas`,D),k=u(`Pessoas`,D),{abrir:A,alterar:j,conferidos:M}=k;n(`pessoas`,()=>{O.esquecer(),k.esquecer(),T=``,E=``});function N(e){return{...e.id===void 0?{}:{id:e.id},nome:e.nome,telefone:e.telefone,email:e.email,documento:e.documento,papeis:[...e.papeis],parceiro_tipo:e.parceiro_tipo===``?`corretor`:e.parceiro_tipo,parceiro_creci:e.parceiro_creci,divisao_pct:x(e.divisao_pct),pix:e.pix,observacoes:e.observacoes}}function P(){A({nome:``,telefone:``,email:``,documento:``,papeis:E===``?[`cliente`]:[E],parceiro_tipo:`corretor`,parceiro_creci:``,divisao_pct:E===`parceiro`?x(w):``,pix:``,observacoes:``})}async function F(e){if(e.nome.trim()===``)return k.recusar(t.pessoas.semNome);await k.gravar({operacao:()=>f({...e.id===void 0?{}:{id:e.id},nome:e.nome,telefone:e.telefone,email:e.email,documento:e.documento,papeis:e.papeis,parceiro_tipo:e.parceiro_tipo,parceiro_creci:e.parceiro_creci,divisao_pct:e.divisao_pct.trim()===``?w:b(e.divisao_pct),pix:e.pix,observacoes:e.observacoes}),feito:t.pessoas.salva,falha:t.pessoas.naoSalva})}async function I({id:e,nome:n}){if(e===void 0)return;let r=await h(e);if(r>0)return k.recusar(t.pessoas.emUso(n,r));await k.excluir({titulo:t.pessoas.excluirTitulo,texto:t.pessoas.excluirTexto(n),operacao:async()=>{if(await m(e,...y)===`em-uso`)throw Error(`pessoa em uso`)},feito:t.pessoas.excluida,falha:t.pessoas.naoExcluida})}function L(e){return r`
    <fieldset class="caixas" data-grupo="papeis">
      <legend class="caixas__titulo">${t.pessoas.papeis}</legend>
      ${y.map(n=>r`
          <kk-checkbox
            value=${n}
            ?checked=${e.papeis.includes(n)}
            @kk-change=${e=>{let t=k.atual;if(t===null)return;let r=e.target.checked;j({papeis:y.filter(e=>e===n?r:t.papeis.includes(e)),divisao_pct:n===`parceiro`&&r&&t.divisao_pct===``?x(w):t.divisao_pct}),i()}}
          >
            ${t.papeis[n]}
          </kk-checkbox>
        `)}
      <p class="caixas__ajuda">${t.pessoas.papeisAjuda}</p>
    </fieldset>
  `}function R(e){return e.papeis.includes(`parceiro`)?r`
    <fieldset class="caixas pessoa__parceiro">
      <legend class="caixas__titulo">${t.papeis.parceiro}</legend>
      <div class="formulario__par">
        <kk-select
          name="parceiro_tipo"
          label=${t.pessoas.parceiroTipo}
          .value=${e.parceiro_tipo}
          @kk-change=${e=>j({parceiro_tipo:o(e)})}
        >
          ${_.map(e=>r`<kk-option value=${e}>${t.tiposDeParceiro[e]}</kk-option>`)}
        </kk-select>
        ${S(`parceiro_creci`,{rotulo:t.pessoas.creci,valor:e.parceiro_creci,conferidos:M,aoMudar:e=>j({parceiro_creci:e})})}
      </div>
      ${S(`divisao_pct`,{rotulo:t.pessoas.divisao,ajuda:t.pessoas.divisaoAjuda,modo:`decimal`,valor:e.divisao_pct,conferidos:M,aoMudar:e=>j({divisao_pct:e})})}
    </fieldset>
  `:a}function z(e){return{classe:`pessoa-form`,titulo:e.id===void 0?t.pessoas.nova:t.pessoas.editar,salvar:F,excluir:e.id===void 0?void 0:I,corpo:r`
      ${S(`nome`,{rotulo:t.pessoas.nome,obrigatorio:!0,palavras:!0,valor:e.nome,conferidos:M,aoMudar:e=>j({nome:e})})}

      <div class="formulario__par">
        ${S(`telefone`,{rotulo:t.pessoas.telefone,tipo:`tel`,valor:e.telefone,conferidos:M,aoMudar:e=>j({telefone:e})})}
        ${S(`email`,{rotulo:t.pessoas.email,tipo:`email`,valor:e.email,conferidos:M,aoMudar:e=>j({email:e})})}
      </div>

      <div class="formulario__par">
        ${S(`documento`,{rotulo:t.pessoas.documento,ajuda:t.pessoas.documentoAjuda,modo:`numeric`,valor:e.documento,conferidos:M,aoMudar:e=>j({documento:e})})}
        ${S(`pix`,{rotulo:t.pessoas.pix,ajuda:t.pessoas.pixAjuda,valor:e.pix,conferidos:M,aoMudar:e=>j({pix:e})})}
      </div>

      ${L(e)} ${R(e)}

      ${S(`observacoes`,{rotulo:t.pessoas.observacoes,linhas:3,valor:e.observacoes,conferidos:M,aoMudar:e=>j({observacoes:e})})}
    `}}function B(e){let n=e.papeis.length===0?[t.pessoas.semPapel]:e.papeis.map(e=>t.papeis[e]),r=e.papeis.includes(`parceiro`)&&e.divisao_pct>0?[t.pessoas.fica(e.divisao_pct)]:[];return[...n,...r,e.telefone].filter(e=>e!==``).join(` · `)}function V(e){return r`
    <button class="linha" data-pessoa=${e.id??0} @click=${()=>A(N(e))}>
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
  `}function H(){return C.filter(t=>(E===``||t.papeis.includes(E))&&e(T,t.nome,t.telefone,t.email,t.documento))}function U(){return r`
    <div class="filtros">
      ${c({rotulo:t.pessoas.buscar,valor:T,aoMudar:e=>{T=e}})}

      <kk-select
        name="filtro-papel"
        label=${t.pessoas.filtroPapel}
        .value=${E===``?`todos`:E}
        @kk-change=${e=>{let t=o(e);E=g(t)?t:``,i()}}
      >
        <kk-option value="todos">${t.pessoas.filtroTodos}</kk-option>
        ${y.map(e=>r`<kk-option value=${e}>${t.papeis[e]}</kk-option>`)}
      </kk-select>
    </div>
  `}function W(){let e=H();return r`
    ${U()}
    ${s({contagem:t.pessoas.contagem(e.length),linhas:e.map(V),nenhum:t.pessoas.nenhumaAchada})}
  `}var G=l({carga:O,ficha:k,icone:`users`,frases:()=>({novo:t.pessoas.nova,vazio:t.pessoas.vazio,vazioTexto:t.pessoas.vazioTexto}),vazio:()=>C.length===0,novo:P,lista:W,dialogo:()=>k.desenhar(z)});export{G as telaPessoas};