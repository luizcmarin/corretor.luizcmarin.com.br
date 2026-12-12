import{$ as e,J as t,j as n,nt as r,tt as i}from"./index-DMS_dTZa.js";import{Y as a,ht as o}from"./dados-r9WBATI0.js";import{c as s,t as c}from"./cadastro-D-BDvkgp.js";import{a as l,t as u}from"./campos-j7V2WXhg.js";var d=c(`Visitas, a visita`),{alterar:f,conferidos:p}=d,m=null;function h(n,r={}){m=n;let{visita:i}=r;d.abrir({...i===void 0?{}:{original:i},imovel_id:i?.imovel_id??r.imovel_id??0,cliente_id:i?.cliente_id??r.cliente_id??0,quando:i?.quando??`${e(t(),1)}T10:00`,observacoes:i?.observacoes??``})}async function g(e,t){if(e.imovel_id<=0)return d.recusar(n.visitas.semImovel);if(e.cliente_id<=0)return d.recusar(n.visitas.semCliente);if(e.quando===``)return d.recusar(n.visitas.semData);let{original:r}=e,i=r!==void 0&&[`cancelada`,`faltou`].includes(r.status);await d.gravar({operacao:()=>a({...r?.id===void 0?{}:{id:r.id},imovel_id:e.imovel_id,cliente_id:e.cliente_id,quando:e.quando,status:r===void 0||i?`agendada`:r.status,feedback:r===void 0||i?``:r.feedback,observacoes:e.observacoes,...r===void 0?{}:{criado_em:r.criado_em}}),feito:n.visitas.salva,falha:n.visitas.naoSalva,depois:t})}function _(e){let t=m;return t===null?i:d.desenhar(i=>({classe:`visita-form`,titulo:i.original===void 0?n.visitas.nova:n.visitas.editar,salvar:t=>g(t,e),corpo:r`
      <kk-select
        name="imovel_id"
        ?searchable=${l(t.imoveis)}
        label=${n.visitas.imovel}
        required
        help-text=${t.imoveis.length===0?n.visitas.semImoveis:``}
        .value=${i.imovel_id===0?``:String(i.imovel_id)}
        @kk-change=${e=>f({imovel_id:Number(s(e))||0})}
      >
        ${t.imoveis.map(e=>r`
            <kk-option value=${String(e.id)}>${o(e,t.prefixo)} · ${e.titulo}</kk-option>
          `)}
      </kk-select>

      <kk-select
        name="cliente_id"
        ?searchable=${l(t.clientes)}
        label=${n.visitas.cliente}
        required
        help-text=${t.clientes.length===0?n.visitas.semClientes:``}
        .value=${i.cliente_id===0?``:String(i.cliente_id)}
        @kk-change=${e=>f({cliente_id:Number(s(e))||0})}
      >
        ${t.clientes.map(e=>r`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
      </kk-select>

      <kk-input
        name="quando"
        type="datetime-local"
        label=${n.visitas.quando}
        required
        .value=${i.quando}
        @kk-input=${e=>f({quando:s(e)})}
      ></kk-input>

      ${u(`observacoes`,{rotulo:n.visitas.observacoes,linhas:3,valor:i.observacoes,conferidos:p,aoMudar:e=>f({observacoes:e})})}
    `}))}export{_ as n,d as r,h as t};