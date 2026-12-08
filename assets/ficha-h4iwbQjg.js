import{a as e}from"./campos-Ja55mrpf.js";import{A as t,et as n,tt as r}from"./index-BzhAS1Z3.js";function i(e,t){return t===``?n:r`<dt>${e}</dt><dd>${t}</dd>`}function a(n){return n===void 0||n.telefone===``?``:r`
    <a href=${`tel:${n.telefone.replace(/[^\d+]/g,``)}`}>${n.telefone}</a> ·
    <a href=${`https://wa.me/${e(n.telefone)}`} target="_blank" rel="noopener noreferrer">
      ${t.reservas.whatsapp}
    </a>
  `}function o(e){return e.target.checked}function s(e){return e.target.value}export{s as i,i as n,o as r,a as t};