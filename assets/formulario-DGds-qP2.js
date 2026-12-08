import{A as e,Q as t,dt as n,et as r,m as i,q as a,tt as o}from"./index-BzhAS1Z3.js";import{Y as s,ht as c}from"./dados-D4uE4RIf.js";import{t as l}from"./campos-Ja55mrpf.js";import{i as u}from"./ficha-h4iwbQjg.js";var d=null,f=null,p=``,m=new Set;function h(){return d!==null}function g(){d=null,p=``,n()}function _(e,r={}){f=e;let{visita:i}=r;d={...i===void 0?{}:{original:i},imovel_id:i?.imovel_id??r.imovel_id??0,cliente_id:i?.cliente_id??r.cliente_id??0,quando:i?.quando??`${t(a(),1)}T10:00`,observacoes:i?.observacoes??``},p=``,m.clear(),n()}function v(e){d!==null&&(d={...d,...e})}function y(e){p=e,n()}async function b(t){let n=d;if(n===null)return;if(n.imovel_id<=0)return y(e.visitas.semImovel);if(n.cliente_id<=0)return y(e.visitas.semCliente);if(n.quando===``)return y(e.visitas.semData);let{original:r}=n,a=r!==void 0&&[`cancelada`,`faltou`].includes(r.status);try{await s({...r?.id===void 0?{}:{id:r.id},imovel_id:n.imovel_id,cliente_id:n.cliente_id,quando:n.quando,status:r===void 0||a?`agendada`:r.status,feedback:r===void 0||a?``:r.feedback,observacoes:n.observacoes,...r===void 0?{}:{criado_em:r.criado_em}})}catch(t){return console.error(`Visitas: a visita não foi gravada.`,t),y(e.visitas.naoSalva)}d=null,i(e.visitas.salva),await t()}function x(t){let n=d,i=f;return n===null||i===null?o``:o`
    <kk-dialog
      open
      class="visita-form"
      label=${n.original===void 0?e.visitas.nova:e.visitas.editar}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&g()}}
    >
      <div class="formulario">
        <kk-select
          name="imovel_id"
          label=${e.visitas.imovel}
          required
          help-text=${i.imoveis.length===0?e.visitas.semImoveis:``}
          .value=${n.imovel_id===0?``:String(n.imovel_id)}
          @kk-change=${e=>v({imovel_id:Number(u(e))||0})}
        >
          ${i.imoveis.map(e=>o`
              <kk-option value=${String(e.id)}>${c(e,i.prefixo)} · ${e.titulo}</kk-option>
            `)}
        </kk-select>

        <kk-select
          name="cliente_id"
          label=${e.visitas.cliente}
          required
          help-text=${i.clientes.length===0?e.visitas.semClientes:``}
          .value=${n.cliente_id===0?``:String(n.cliente_id)}
          @kk-change=${e=>v({cliente_id:Number(u(e))||0})}
        >
          ${i.clientes.map(e=>o`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
        </kk-select>

        <kk-input
          name="quando"
          type="datetime-local"
          label=${e.visitas.quando}
          required
          .value=${n.quando}
          @kk-input=${e=>v({quando:u(e)})}
        ></kk-input>

        ${l(`observacoes`,{rotulo:e.visitas.observacoes,linhas:3,valor:n.observacoes,conferidos:m,aoMudar:e=>v({observacoes:e})})}

        ${p===``?r:o`<p class="erro" role="alert">${p}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        <kk-button @click=${g}>${e.acoes.cancelar}</kk-button>
        <kk-button variant="primary" @click=${()=>void b(t)}>
          <kk-icon slot="prefix" name="check"></kk-icon>${e.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}export{h as i,x as n,g as r,_ as t};