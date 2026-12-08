import{t as e}from"./dialogo-dvkNtwiS.js";import{A as t,C as n,R as r,S as i,ct as a,dt as o,et as s,f as c,ft as l,ht as u,it as d,l as f,m as p,nt as m,p as h,pt as g,q as _,rt as v,s as y,st as b,tt as x,w as S,y as C}from"./index-BzhAS1Z3.js";import{a as w,i as T,n as E,o as D,r as O}from"./backup-CI92mChF.js";import{t as k}from"./chunk.UPMWBJLC-D9ubzPg5.js";function A({versao:e,rota:t,backup:n,confirmar:r,notificar:i,frases:s,outraVolta:c}){let u=null,d=null,p=!1,m=!1,h=!1,_=``,v=!1,b=new k(`Backup`,async()=>{u=await n.estatisticas(e)});function x(){v||(v=!0,addEventListener(`hashchange`,()=>{location.hash.replace(/^#\/?/,``)===t&&(u=null,d=null,_=``,b.esquecer(),b.garantir())}))}async function S(){p=!0,o();try{let t=await n.gerarBackup(e);_=s().baixado(t.arquivo)}catch(e){console.error(`Backup: a geração falhou.`,e),i(s().falhou,`danger`)}finally{p=!1,o()}}async function C(e){let t=e.files?.[0];if(d=null,_=``,e.value=``,t===void 0)o();else{m=!0,o();try{d=n.lerBackup(await t.text()),d.desconhecidos.length>0&&(_=s().desconhecidos(d.desconhecidos.join(`, `)))}catch(e){console.error(`Backup: o arquivo não foi lido.`,e);let t=s();i(e instanceof D?t.maisNovo:t.invalido,`danger`)}finally{m=!1,o()}}}function w(){location.reload()}async function T(){if(d===null)return;let e=s();if(await r({titulo:e.confirmarTitulo,texto:e.confirmarTexto(d.registros,y(d.arquivo.gerado_em)),rotuloConfirmar:e.restaurar,variante:`danger`})){h=!0,o();try{let e=await n.restaurarBackup(d);i(s().restaurado(e)),w()}catch(e){console.error(`Backup: a restauração falhou.`,e),i(s().restauracaoFalhou,`danger`),h=!1,o()}}}async function E(e){if(d!==null){h=!0,o();try{if(await e.executar(d)){w();return}}catch(t){console.error(`Backup: a volta "${e.nome}" falhou.`,t),i(s().restauracaoFalhou,`danger`)}h=!1,o()}}function O(e){let t=s(),n=t.stores;return l`
      <section class="kk-backup__cartao">
        <h3 class="secao">${t.resumo}</h3>

        <div class="kk-backup__placar">
          <div class="kk-backup__numero">
            <strong>${e.registros}</strong>
            <span>${t.registros}</span>
          </div>
          <div class="kk-backup__numero">
            <strong>${f(e.bytes)}</strong>
            <span>${t.tamanho}</span>
          </div>
          <div class="kk-backup__numero">
            <strong>${e.chaves}</strong>
            <span>${t.chaves}</span>
          </div>
        </div>

        <div class="kk-backup__detalhe">
          ${e.porStore.filter(e=>e.total>0).map(e=>l`
                <span class="kk-backup__linha">
                  <span>${n[e.id]??e.id}</span>
                  <strong>${e.total}</strong>
                </span>
              `)}
        </div>

        <kk-button variant="primary" name="baixar" ?loading=${p} @click=${()=>{S()}}>
          <kk-icon slot="prefix" name="download"></kk-icon>
          ${p?t.gerando:t.baixar}
        </kk-button>
      </section>
    `}function A(){let e=s();return l`
      <section class="kk-backup__cartao">
        <h3 class="secao">${e.restaurarTitulo}</h3>
        <p class="kk-backup__explicacao">${e.restaurarExplicacao}</p>

        <label class="kk-backup__arquivo">
          <kk-icon name="folder-open"></kk-icon>
          ${d===null?e.escolher:e.escolhido}
          <input
            type="file"
            accept="application/json,.json"
            @change=${e=>{C(e.target)}}
          />
        </label>

        ${d===null?g:l`
              <div class="kk-backup__previa">
                <span>${e.quando}</span>
                <strong>${y(d.arquivo.gerado_em)}</strong>
                <span>${e.registros}</span>
                <strong>${d.registros}</strong>
              </div>
            `}

        <kk-button
          name="restaurar"
          variant="danger"
          outline
          ?disabled=${d===null}
          ?loading=${m||h}
          @click=${()=>{T()}}
        >
          <kk-icon slot="prefix" name="upload"></kk-icon>
          ${m?e.lendo:e.restaurar}
        </kk-button>
        <p class="kk-backup__explicacao">${e.restaurarTudoExplicacao}</p>
        ${c===void 0?g:l`
              <kk-button
                name=${c.nome}
                variant="primary"
                ?disabled=${d===null}
                ?loading=${m||h}
                @click=${()=>{E(c)}}
              >
                <kk-icon slot="prefix" name=${c.icone}></kk-icon>
                ${c.rotulo()}
              </kk-button>
              <p class="kk-backup__explicacao">${c.explicacao()}</p>
            `}
      </section>
    `}return function(){x();let e=b.espera();return e===null?u===null?a():l`
      <div class="kk-backup">
        <p class="kk-backup__explicacao">${s().explicacao}</p>
        ${_===``?g:l`<kk-alert variant="success" open>${_}</kk-alert>`}
        ${O(u)} ${A()}
      </div>
    `:e}}var j=A({versao:{projetos:{loja:{versao:`2.0.11`,build:`2026-12-05T22:09:46.634Z`},bioma:{versao:`2.0.0`,build:`2026-12-08T20:14:50.322Z`},admin:{versao:`2.0.14`,build:`2026-12-08T20:14:50.322Z`},note:{versao:`2.0.7`,build:`2026-12-05T22:25:26.922Z`},ui:{versao:`2.0.27`,build:`2026-12-08T20:02:54.117Z`},dev:{versao:`2.0.26`,build:`2026-12-08T18:15:32.334Z`},corretor:{versao:`2.0.7`,build:`2026-12-08T20:07:41.919Z`},gota:{versao:`0.1.4`,build:`2026-12-08T20:04:25.297Z`},jogos:{versao:`2.0.1`,build:`2026-12-08T00:53:09.933Z`},org:{versao:`2.0.6`,build:`2026-12-05T22:41:29.085Z`},vendas:{versao:`2.0.8`,build:`2026-12-05T22:47:03.933Z`},sql:{versao:`3.54.1`,build:`2026-12-04T20:08:58.000Z`}},componentesUi:96,pacotes:[{nome:`@kobi/admin`,versao:`2.0.14`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.7`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.26`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.4`,caminho:`apps/gota`},{nome:`@kobi/jogos`,versao:`2.0.1`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.11`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.7`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.6`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.8`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.27`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:151463,testes:58},admin:{arquivos:82,linhas:23275,testes:11},note:{arquivos:287,linhas:88192,testes:38},org:{arquivos:102,linhas:30308,testes:28},corretor:{arquivos:64,linhas:17965,testes:7},gota:{arquivos:72,linhas:15759,testes:8},vendas:{arquivos:16,linhas:1658,testes:1},jogos:{arquivos:19,linhas:2761,testes:3},dev:{arquivos:44,linhas:13029,testes:20},ui:{arquivos:432,linhas:67191,testes:116},bioma:{arquivos:163,linhas:50226,testes:74}},atividade:{loja:[0,0,0,0,0,0,4,74,74,100,50,11],admin:[5,29,23,23,15,17,12,17,12,18,26,19],note:[13,44,29,45,17,8,1,9,7,13,34,11],org:[0,0,28,47,7,3,0,8,8,13,39,9],corretor:[0,0,0,0,0,0,0,0,0,26,36,7],gota:[0,0,0,0,0,0,0,0,0,0,14,24],vendas:[0,0,0,0,0,0,6,10,9,12,16,8],jogos:[0,0,0,0,0,0,0,0,0,0,0,5],dev:[3,13,22,15,18,26,16,33,26,23,38,21],ui:[9,22,20,26,11,8,2,16,20,22,42,10],bioma:[7,26,45,27,17,25,17,33,39,40,82,40]}}.projetos.corretor?.versao??``,rota:`sobre/backup`,backup:{estatisticas:E,gerarBackup:O,lerBackup:T,restaurarBackup:w},confirmar:e,notificar:p,frases:()=>t.backup});function M(e){return{type:`paragraph`,parts:[{text:e}]}}function N(...e){return{type:`paragraph`,parts:e.map((e,t)=>({text:e,strong:t%2==1})).filter(e=>e.text!==``)}}function P(e){return{type:`heading`,text:e}}function F(...e){return{type:`list`,items:e.map(e=>[{text:e}])}}var I=[{id:`termos`,title:`Termos de Uso`,icon:`file-text`,subtitle:`Última atualização: outubro de 2026`,blocks:[P(`1. Aceitação dos termos`),M(`Ao instalar, acessar ou utilizar o aplicativo Kobi Corretor, você concorda com estes Termos de Uso. Se não concordar com qualquer parte deles, não utilize o aplicativo.`),P(`2. Descrição do serviço`),M(`O Kobi Corretor é um aplicativo de uso offline para o trabalho do corretor de imóveis autônomo: a carteira de imóveis e as autorizações, os clientes e o que cada um procura, as visitas, a temporada (o mapa de ocupação, as reservas, o check-in, o check-out e o repasse ao proprietário), a locação anual, as vendas com parceria e o financeiro desses negócios. Ele opera integralmente no aparelho de quem o usa, sem dependência de servidores externos em tempo de uso.`),P(`3. Licença de uso`),N(`O uso pleno do aplicativo depende de uma `,`licença válida`,`, adquirida do desenvolvedor ou de um revendedor autorizado. Sem licença, ou com a licença vencida, o aplicativo continua abrindo e mostrando tudo o que foi registrado, mas não grava nada novo: os seus dados nunca ficam trancados.`),P(`4. Propriedade dos dados`),M(`Todos os dados inseridos no Kobi Corretor são armazenados localmente no aparelho. O desenvolvedor não acessa, não coleta, não transmite e não armazena qualquer informação em servidores externos. O tratamento de dados é detalhado na Política de Privacidade.`),P(`5. Dados de outras pessoas`),N(`O aplicativo guarda dados de terceiros que você mesmo cadastra — nomes, telefones, e-mails e documentos de clientes, proprietários, hóspedes, inquilinos e parceiros. `,`Cadastre apenas o necessário`,` para o negócio, mantenha o aparelho protegido e não compartilhe o arquivo de backup com quem não deve ter esses dados. Perante essas pessoas, quem responde pelo tratamento dos dados é você, como profissional que os coletou.`),P(`6. Responsabilidade pelos dados e pelos negócios`),N(`Como os dados são exclusivamente locais e o aplicativo `,`não oferece backup em nuvem`,`, a preservação das informações é de inteira responsabilidade de quem o usa. A desinstalação do aplicativo, a limpeza do armazenamento pelo navegador ou sistema, ou a perda do aparelho resultará em `,`perda definitiva e irrecuperável`,` de todos os dados que não tenham sido guardados em um arquivo de backup (Sobre → Backup e restauração). O mesmo vale para a senha esquecida: ela é a única chave do banco, e não há como recuperá-la.`),M(`Os cálculos do aplicativo (diárias, comissões, repasses, mensalidades, reajustes) são um apoio: os valores combinados com clientes e proprietários, os contratos e as obrigações legais e fiscais da atividade continuam sendo de responsabilidade do corretor.`),P(`7. Uso permitido`),M(`É vedado:`),F(`Realizar engenharia reversa, descompilar ou desmontar o aplicativo além do permitido em lei;`,`Utilizar o aplicativo para fins ilegais ou que violem direitos de terceiros;`,`Tentar contornar a licença ou outros mecanismos de segurança do aplicativo;`,`Redistribuir ou comercializar o aplicativo como se fosse de sua autoria.`),P(`8. Limitação de responsabilidade`),N(`O Kobi Corretor é fornecido `,`"no estado em que se encontra" (as is)`,`, sem garantias expressas ou implícitas além das previstas em lei. O desenvolvedor não se responsabiliza por:`),F(`Perda de dados decorrente de falha de hardware, desinstalação ou limpeza de armazenamento;`,`Decisões e negócios tomados com base no conteúdo registrado no aplicativo;`,`Danos indiretos ou consequentes relacionados ao uso do aplicativo.`),P(`9. Propriedade intelectual`),M(`O aplicativo Kobi Corretor — código-fonte, design, logotipos e recursos originais — é de propriedade do desenvolvedor e protegido pelas leis de direitos autorais. O conteúdo que você insere permanece de sua propriedade.`),P(`10. Alterações nos termos`),M(`Estes termos podem ser atualizados periodicamente. O uso continuado do aplicativo após a publicação de alterações constitui aceitação dos novos termos.`),P(`11. Lei aplicável`),M(`Estes termos são regidos pela legislação brasileira, em especial a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018) e o Código de Defesa do Consumidor (Lei nº 8.078/1990).`),P(`12. Contato`),M(`Para questões relacionadas a estes termos, utilize o contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`privacidade`,`licenca`]}]},{id:`privacidade`,title:`Política de Privacidade`,icon:`shield-lock`,subtitle:`Última atualização: outubro de 2026`,blocks:[P(`1. Filosofia local-first`),N(`O Kobi Corretor foi concebido sob o princípio de Privacy by Design. Tudo o que você registra — imóveis, pessoas, reservas, contratos, vendas, visitas e lançamentos — é armazenado `,`exclusivamente no banco de dados local do seu aparelho`,`. Nenhuma informação é transmitida para servidores externos, nem para o desenvolvedor.`),P(`2. Dados que coletamos`),N(``,`Nenhum.`,` O desenvolvedor não coleta, não recebe e não armazena qualquer dado. Tudo o que você registra permanece somente no seu aparelho, sob seu controle. A conferência da licença acontece no próprio aparelho, sem consulta à rede.`),P(`3. Dados de terceiros que você cadastra`),N(`O centro deste aplicativo são dados de `,`outras pessoas`,`: o nome, o telefone, o e-mail e o documento dos clientes, proprietários, hóspedes, inquilinos e parceiros, o que cada cliente procura, as visitas e o que ele achou de cada imóvel, as reservas, os contratos, as vendas e os valores de cada negócio. Eles ficam somente no seu aparelho, e o aplicativo só os envia para fora quando você manda — ao compartilhar um voucher ou um recibo, ao abrir o WhatsApp ou o e-mail com um texto, ou ao gerar um arquivo de backup. Cabe a você, como profissional que coletou esses dados:`),F(`Cadastrar apenas o necessário para o negócio;`,`Manter os dados corretos, corrigindo ou removendo o que não se aplica mais;`,`Enviar vouchers, recibos e relatórios apenas a quem deve recebê-los;`,`Proteger o aparelho e o arquivo de backup, que contêm os dados de todos os cadastrados.`),P(`4. Transmissão de dados`),N(`O aplicativo `,`não transmite nada por conta própria`,`. O que sai do aparelho sai porque você tocou para enviar — e vai pelo aplicativo que você escolheu (WhatsApp, e-mail ou outro), sob as regras dele.`),P(`5. Telemetria e logs`),N(`O Kobi Corretor `,`não envia telemetria a servidores externos`,`. Eventuais registros técnicos de depuração existem apenas em memória durante o uso e são descartados ao encerrar o aplicativo.`),P(`6. Segurança dos dados`),N(`O banco de dados local é gravado cifrado, com uma chave que só existe neste aparelho — e que `,`só abre com a sua senha`,`: ela fica guardada cifrada por uma chave derivada da senha (PBKDF2 e AES-256-GCM). Sem a senha, o banco não abre, nem para o desenvolvedor, que não tem acesso a nenhuma das duas. Por isso a senha esquecida não tem recuperação: só um arquivo de backup traz os dados de volta. Recomendamos:`),F(`Escolher uma senha que só você saiba, e não anotá-la junto do aparelho;`,`Utilizar bloqueio de tela no aparelho;`,`Manter o sistema operacional e o navegador atualizados;`,`Guardar o arquivo de backup em lugar protegido, porque ele não é cifrado.`),P(`7. Direitos dos titulares (LGPD)`),N(`Não há tratamento de dados em servidores do desenvolvedor. Os dados estão no seu aparelho, e é `,`você`,` quem atende o cliente, o proprietário ou o parceiro que pedir acesso, correção ou exclusão dos próprios dados:`),{type:`list`,items:[[{text:`Acesso: `,strong:!0},{text:`todos os dados ficam visíveis na própria interface do app;`}],[{text:`Correção: `,strong:!0},{text:`edite qualquer cadastro diretamente nas telas do aplicativo;`}],[{text:`Exclusão: `,strong:!0},{text:`exclua a pessoa, respeitando o que a lei manda guardar dos negócios fechados, ou apague os dados locais conforme a seção 8;`}],[{text:`Portabilidade: `,strong:!0},{text:`em Sobre → Backup e restauração você gera um arquivo legível, restaurável em outro aparelho.`}]]},P(`8. Exclusão de dados`),N(`Para apagar permanentemente os dados, use `,`"Apagar todos os dados deste aparelho"`,`, na tela Sobre — ou limpe o armazenamento do aplicativo no seu aparelho. Os dois destroem de forma definitiva o banco de dados local, a chave que o cifra e todas as preferências. `,`A operação é irreversível: só um arquivo de backup guardado antes traz os dados de volta.`),P(`9. Alterações nesta política`),M(`Esta política pode ser atualizada periodicamente. Recomendamos revisitar este documento a cada atualização do aplicativo. O uso continuado após alterações constitui aceitação da nova versão.`),P(`10. Contato`),M(`Para relatar problemas de privacidade, utilize o contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`termos`,`licenca`]}]},{id:`terceiros`,title:`Direitos de Terceiros`,icon:`users`,subtitle:`Última atualização: outubro de 2026`,blocks:[M(`O Kobi Corretor respeita a propriedade intelectual de terceiros. Esta página reconhece os softwares de terceiros utilizados no aplicativo.`),P(`1. Software de código aberto`),M(`O Kobi Corretor é construído sobre bibliotecas de código aberto, cada uma sob sua própria licença, às quais agradecemos:`),{type:`table`,columns:[`Biblioteca`,`Licença`],rows:[[`Lit`,`BSD-3-Clause`],[`Shoelace (base dos componentes de interface)`,`MIT`],[`SQLite (o motor do banco, compilado para WebAssembly)`,`Domínio público`],[`SQLite3 Multiple Ciphers (a cifra do banco)`,`MIT`],[`sqlean (funções do banco)`,`MIT`],[`Zod (validação de formulários)`,`MIT`],[`Vite (ferramenta de build)`,`MIT`],[`Workbox (service worker)`,`MIT`]]},M(`Shoelace, SQLite, SQLite3 Multiple Ciphers, sqlean e Zod foram adaptados e são mantidos dentro do projeto, com os avisos de copyright originais preservados. Os textos completos das licenças estão disponíveis nos repositórios oficiais de cada projeto.`),P(`2. Ícones e fontes`),N(`Os ícones de interface são do conjunto `,`Tabler Icons`,` (MIT, © Paweł Kuna). A tipografia é a `,`Noto Sans`,` (SIL Open Font License 1.1, © The Noto Project Authors), servida pelo próprio aplicativo — o Kobi Corretor não busca fontes, scripts ou imagens de nenhum servidor externo em tempo de uso.`),{type:`see`,documents:[`licenca`,`termos`]}]},{id:`licenca`,title:`Licença`,icon:`copyright`,subtitle:`© 2026 Luiz Marin. Todos os direitos reservados.`,blocks:[N(`O aplicativo `,`Kobi Corretor`,` — incluindo seu código-fonte, design, identidade visual, logotipos, textos originais e demais recursos autorais — é `,`software proprietário`,`, de titularidade exclusiva de Luiz Marin.`),P(`1. Uso permitido`),N(`É concedida ao titular de uma licença válida o direito `,`pessoal e intransferível`,` de instalar e utilizar o aplicativo no próprio trabalho de corretor de imóveis, pelo prazo da licença e nos termos dos Termos de Uso. Nenhuma licença de código aberto é concedida.`),P(`2. Restrições`),M(`Salvo autorização expressa e por escrito do titular, é vedado:`),F(`Copiar, reproduzir ou redistribuir o aplicativo ou partes dele;`,`Vender, sublicenciar, alugar ou ceder a licença a outra pessoa;`,`Modificar, adaptar ou criar obras derivadas;`,`Remover ou alterar avisos de direitos autorais e de titularidade.`),P(`3. Conteúdo do usuário`),N(`Os dados que você registra no aplicativo permanecem de `,`sua responsabilidade`,` e não são abrangidos por esta licença. O fim da licença não tranca os dados: o aplicativo continua mostrando tudo e gerando o backup.`),P(`4. Materiais de terceiros`),M(`Bibliotecas de código aberto e conteúdos de terceiros possuem seus próprios direitos e licenças, descritos em Direitos de Terceiros.`),P(`5. Isenção de garantias`),N(`O aplicativo é fornecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei. O titular não se responsabiliza por danos decorrentes do uso, conforme os Termos de Uso.`),P(`6. Contato`),M(`Para solicitar autorizações ou esclarecer dúvidas sobre esta licença, utilize o contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`terceiros`,`termos`]}]}],L=new Map(I.map(e=>[e.id,e]));function R(e){return L.get(e)}var z=``,B=``,V=!1;function H(e){return r(_(e-1))}function U(e){return e.situacao===`expirada`&&e.payload!==void 0?t.licenca.vencida(H(e.payload.expira_em)):e.situacao===`ausente`?t.licenca.vazia:t.licenca.naoVale}async function W(){if(!V){V=!0,B=``,o();try{let e=await i(z);e.situacao===`ativa`?(z=``,p(t.licenca.ativada)):B=U(e)}catch(e){console.error(`Licença: a gravação falhou.`,e),B=t.licenca.naoGravada}finally{V=!1,o()}}}function G(e){let n=e.situacao===`ativa`?`success`:e.situacao===`ausente`?`neutral`:`danger`;return x`<kk-badge variant=${n} pill>${t.licenca[e.situacao]}</kk-badge>`}function K(e){let{payload:n}=e;return x`
    <dl class="licenca__dados">
      <dt>${t.licenca.situacao}</dt>
      <dd>${G(e)}</dd>
      ${n===void 0?s:x`
            <dt>${t.licenca.titular}</dt>
            <dd>${n.cliente}</dd>
            <dt>${t.licenca.tipo}</dt>
            <dd>${t.licenca.tipos[n.tipo]??n.tipo}</dd>
            <dt>${t.licenca.validade}</dt>
            <dd>${n.expira_em>0?H(n.expira_em):t.licenca.semPrazo}</dd>
          `}
    </dl>
  `}function q(){let e=S(),r=n(),i=e.situacao===`ativa`;return x`
    ${K(e)}
    ${r===null?s:x`<p class="licenca__aviso" role="status">${t.licenca.venceEm(r)}</p>`}

    <p class="licenca__explicacao">${t.licenca.explicacao}</p>

    <div class="formulario">
      <kk-textarea
        name="licenca"
        label=${i?t.licenca.trocar:t.licenca.campo}
        rows="4"
        spellcheck="false"
        autocomplete="off"
        .value=${z}
        @kk-input=${e=>{z=e.target.value}}
      ></kk-textarea>
      ${B===``?s:x`<p class="erro" role="alert">${B}</p>`}
      <div class="licenca__acoes">
        <kk-button variant="primary" ?loading=${V} @click=${()=>void W()}>
          <kk-icon slot="prefix" name="key"></kk-icon>${t.licenca.ativar}
        </kk-button>
        <kk-button
          href=${`mailto:${t.sobre.email}?subject=${encodeURIComponent(t.licenca.pedirAssunto)}`}
        >
          <kk-icon slot="prefix" name="mail"></kk-icon>${t.licenca.pedir}
        </kk-button>
      </div>
    </div>
  `}var J=`backup`,Y=`ativacao`,X={projetos:{loja:{versao:`2.0.11`,build:`2026-12-05T22:09:46.634Z`},bioma:{versao:`2.0.0`,build:`2026-12-08T20:14:50.322Z`},admin:{versao:`2.0.14`,build:`2026-12-08T20:14:50.322Z`},note:{versao:`2.0.7`,build:`2026-12-05T22:25:26.922Z`},ui:{versao:`2.0.27`,build:`2026-12-08T20:02:54.117Z`},dev:{versao:`2.0.26`,build:`2026-12-08T18:15:32.334Z`},corretor:{versao:`2.0.7`,build:`2026-12-08T20:07:41.919Z`},gota:{versao:`0.1.4`,build:`2026-12-08T20:04:25.297Z`},jogos:{versao:`2.0.1`,build:`2026-12-08T00:53:09.933Z`},org:{versao:`2.0.6`,build:`2026-12-05T22:41:29.085Z`},vendas:{versao:`2.0.8`,build:`2026-12-05T22:47:03.933Z`},sql:{versao:`3.54.1`,build:`2026-12-04T20:08:58.000Z`}},componentesUi:96,pacotes:[{nome:`@kobi/admin`,versao:`2.0.14`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.7`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.26`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.4`,caminho:`apps/gota`},{nome:`@kobi/jogos`,versao:`2.0.1`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.11`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.7`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.6`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.8`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.27`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:151463,testes:58},admin:{arquivos:82,linhas:23275,testes:11},note:{arquivos:287,linhas:88192,testes:38},org:{arquivos:102,linhas:30308,testes:28},corretor:{arquivos:64,linhas:17965,testes:7},gota:{arquivos:72,linhas:15759,testes:8},vendas:{arquivos:16,linhas:1658,testes:1},jogos:{arquivos:19,linhas:2761,testes:3},dev:{arquivos:44,linhas:13029,testes:20},ui:{arquivos:432,linhas:67191,testes:116},bioma:{arquivos:163,linhas:50226,testes:74}},atividade:{loja:[0,0,0,0,0,0,4,74,74,100,50,11],admin:[5,29,23,23,15,17,12,17,12,18,26,19],note:[13,44,29,45,17,8,1,9,7,13,34,11],org:[0,0,28,47,7,3,0,8,8,13,39,9],corretor:[0,0,0,0,0,0,0,0,0,26,36,7],gota:[0,0,0,0,0,0,0,0,0,0,14,24],vendas:[0,0,0,0,0,0,6,10,9,12,16,8],jogos:[0,0,0,0,0,0,0,0,0,0,0,5],dev:[3,13,22,15,18,26,16,33,26,23,38,21],ui:[9,22,20,26,11,8,2,16,20,22,42,10],bioma:[7,26,45,27,17,25,17,33,39,40,82,40]}}.projetos.corretor?.versao??``;function Z(){return b(t.instalacao.instalarIos,void 0,e=>x`
      <p>${t.instalacao.textoIos}</p>
      <kk-button slot="footer" variant="primary" @click=${()=>e(void 0)}>
        ${t.acoes.fechar}
      </kk-button>
    `)}function ee(){return[{icon:`calendar-month`,color:`#0d6efd`,title:t.sobre.recMapa,text:t.sobre.recMapaTexto},{icon:`beach`,color:`#0ca678`,title:t.sobre.recTemporada,text:t.sobre.recTemporadaTexto},{icon:`file-text`,color:`#7048e8`,title:t.sobre.recLocacao,text:t.sobre.recLocacaoTexto},{icon:`key`,color:`#e8590c`,title:t.sobre.recVendas,text:t.sobre.recVendasTexto},{icon:`building-community`,color:`#1971c2`,title:t.sobre.recCarteira,text:t.sobre.recCarteiraTexto}]}function Q(e){let{kind:t,id:n}=e.detail;t===`document`?u(`sobre/${n}`):t===`notice`?u(`perfil/acessibilidade`):n===`instalar-ios`?Z():n===`instalar`?m():n===`boasvindas`?c():n===Y?u(`sobre/${Y}`):n===`senha`?h():n===J?u(`sobre/${J}`):n===`apagar`&&C()}function te(e){return x`<kk-about .document=${e} .documents=${I} @kk-about-select=${Q}></kk-about>`}function $(){let e=[...v()?[{id:`instalar-ios`,icon:`brand-apple`,label:t.instalacao.instalarIos}]:[],...d()?[{id:`instalar`,icon:`download`,label:t.instalacao.instalar}]:[],{id:`boasvindas`,icon:`sparkles`,label:t.boasVindas.rever},{id:Y,icon:`key`,label:t.licenca.titulo,badge:{label:t.licenca[S().situacao],variant:S().situacao===`ativa`?`success`:`warning`}},{id:`senha`,icon:`lock`,label:t.senha.trocar},{id:J,icon:`database-export`,label:t.backup.titulo},{id:`apagar`,icon:`trash`,label:t.armazenamento.apagarTudo,danger:!0}];return x`<kk-about
    name=${t.app.nome}
    version=${X}
    tagline=${t.home.sub}
    logo="./icons/kobi-corretor.svg"
    author="Luiz Marin"
    year="2026"
    email=${t.sobre.email}
    features-label=${t.sobre.oQueFaz}
    .badges=${[{icon:`wifi-off`,label:t.sobre.seloOffline},{icon:`shield-lock`,label:t.sobre.seloPrivado},{icon:`eye-off`,label:t.sobre.seloSemRastreio},{icon:`accessible`,label:t.sobre.seloAcessivel}]}
    .features=${ee()}
    .notices=${[{icon:`shield-lock`,title:t.sobre.privacidadeTitulo,text:t.sobre.privacidadeTexto},{id:`acessibilidade`,icon:`accessible`,title:t.sobre.acessibilidadeTitulo,text:t.sobre.acessibilidadeTexto}]}
    .actions=${e}
    .documents=${I}
    @kk-about-select=${Q}
  ></kk-about>`}var ne={voltarPara(e){return e.args.length===0?`home`:`sobre`},titulo(e){let[n]=e.args;return n===J?t.backup.titulo:n===Y?t.licenca.titulo:n===void 0?void 0:R(n)?.title},conteudo(e){let[t]=e.args;if(t===void 0)return $();if(t===J)return j();if(t===Y)return q();let n=R(t);return n===void 0?$():te(n)}};export{ne as telaSobre};