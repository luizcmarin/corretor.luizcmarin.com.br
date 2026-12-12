import{C as e,J as t,T as n,_t as r,at as i,b as a,c as o,gt as s,h as c,ht as l,it as u,j as d,l as f,lt as p,m,nt as h,p as g,pt as _,rt as v,tt as y,ut as b,w as x,z as S}from"./index-DMS_dTZa.js";import{a as C,i as w,n as T,o as E,r as D}from"./backup-BxMWiBni.js";import{t as O}from"./chunk.UPMWBJLC-CN-IzUJW.js";import{t as k}from"./dialogo-BQkhnses.js";var A=`instalar-ios`,j=`instalar`;function M(e){return[...u()?[{id:A,icon:`brand-apple`,label:e.instalarIos}]:[],...i()?[{id:j,icon:`download`,label:e.instalar}]:[]]}function N(e,t){return e===j?(v(),!0):e===A&&(p(t.instalarIos,void 0,e=>s`
      <p>${t.textoIos}</p>
      <kk-button slot="footer" variant="primary" @click=${()=>e(void 0)}>
        ${t.fechar}
      </kk-button>
    `),!0)}function P(e){return{nome:e.app.nome,lema:e.home.sub,instalacao:{...e.instalacao,fechar:e.acoes.fechar},boasVindas:e.boasVindas.rever,senha:e.senha.trocar,backup:e.backup.titulo,apagarTudo:e.armazenamento.apagarTudo,sobre:e.sobre}}function F(e){let{documentos:t}=e,n=e.subTelas??[],r={id:`backup`,acao:()=>({icon:`database-export`,label:e.frases().backup}),titulo:()=>e.frases().backup,conteudo:e.telaDoBackup},i=e=>[...n,r].find(t=>t.id===e),a=e=>t.find(t=>t.id===e),o=t=>{let{kind:n,id:r}=t.detail;n===`action`&&N(r,e.frases().instalacao)||(n===`document`?l(`sobre/${r}`):n===`notice`?l(e.rotaDaAcessibilidade):r===`boasvindas`?e.reverBoasVindas():r===`senha`?e.trocarASenha():r===`apagar`?e.apagarTudo():r!==void 0&&i(r)!==void 0&&l(`sobre/${r}`))},c=()=>{let i=e.frases(),a=[...M(i.instalacao),{id:`boasvindas`,icon:`sparkles`,label:i.boasVindas},...n.map(e=>({id:e.id,...e.acao()})),{id:`senha`,icon:`lock`,label:i.senha},{id:r.id,...r.acao()},{id:`apagar`,icon:`trash`,label:i.apagarTudo,danger:!0}];return s`<kk-about
      name=${i.nome}
      version=${e.versao}
      tagline=${i.lema}
      logo=${e.logo}
      author="Luiz Marin"
      year="2026"
      email=${i.sobre.email}
      features-label=${i.sobre.oQueFaz}
      .badges=${[{icon:`wifi-off`,label:i.sobre.seloOffline},{icon:`shield-lock`,label:i.sobre.seloPrivado},{icon:`eye-off`,label:i.sobre.seloSemRastreio},{icon:`accessible`,label:i.sobre.seloAcessivel}]}
      .features=${e.recursos()}
      .notices=${[{icon:`shield-lock`,title:i.sobre.privacidadeTitulo,text:i.sobre.privacidadeTexto},{id:`acessibilidade`,icon:`accessible`,title:i.sobre.acessibilidadeTitulo,text:i.sobre.acessibilidadeTexto}]}
      .actions=${a}
      .documents=${t}
      @kk-about-select=${o}
    ></kk-about>`};return{voltarPara(e){return e.args.length===0?`home`:`sobre`},titulo(e){let[t]=e.args;if(t!==void 0)return i(t)?.titulo()??a(t)?.title},conteudo(e){let[n]=e.args;if(n===void 0)return c();let r=i(n);if(r!==void 0)return r.conteudo();let l=a(n);return l===void 0?c():s`<kk-about .document=${l} .documents=${t} @kk-about-select=${o}></kk-about>`}}}function I({versao:e,rota:t,backup:n,confirmar:i,notificar:a,frases:c,outraVolta:l}){let u=null,d=null,p=!1,m=!1,h=!1,g=``,v=!1,y=new O(`Backup`,async()=>{u=await n.estatisticas(e)});function x(){v||(v=!0,addEventListener(`hashchange`,()=>{location.hash.replace(/^#\/?/,``)===t&&(u=null,d=null,g=``,y.esquecer(),y.garantir())}))}async function S(){p=!0,_();try{let t=await n.gerarBackup(e);g=c().baixado(t.arquivo)}catch(e){console.error(`Backup: a geração falhou.`,e),a(c().falhou,`danger`)}finally{p=!1,_()}}async function C(e){let t=e.files?.[0];if(d=null,g=``,e.value=``,t===void 0)_();else{m=!0,_();try{d=n.lerBackup(await t.text()),d.desconhecidos.length>0&&(g=c().desconhecidos(d.desconhecidos.join(`, `)))}catch(e){console.error(`Backup: o arquivo não foi lido.`,e);let t=c();a(e instanceof E?t.maisNovo:t.invalido,`danger`)}finally{m=!1,_()}}}function w(){location.reload()}async function T(){if(d===null)return;let e=c();if(await i({titulo:e.confirmarTitulo,texto:e.confirmarTexto(d.registros,o(d.arquivo.gerado_em)),rotuloConfirmar:e.restaurar,variante:`danger`})){h=!0,_();try{let e=await n.restaurarBackup(d);a(c().restaurado(e)),w()}catch(e){console.error(`Backup: a restauração falhou.`,e),a(c().restauracaoFalhou,`danger`),h=!1,_()}}}async function D(e){if(d!==null){h=!0,_();try{if(await e.executar(d)){w();return}}catch(t){console.error(`Backup: a volta "${e.nome}" falhou.`,t),a(c().restauracaoFalhou,`danger`)}h=!1,_()}}function k(e){let t=c(),n=t.stores;return s`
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
          ${e.porStore.filter(e=>e.total>0).map(e=>s`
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
    `}function A(){let e=c();return s`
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

        ${d===null?r:s`
              <div class="kk-backup__previa">
                <span>${e.quando}</span>
                <strong>${o(d.arquivo.gerado_em)}</strong>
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
        ${l===void 0?r:s`
              <kk-button
                name=${l.nome}
                variant="primary"
                ?disabled=${d===null}
                ?loading=${m||h}
                @click=${()=>{D(l)}}
              >
                <kk-icon slot="prefix" name=${l.icone}></kk-icon>
                ${l.rotulo()}
              </kk-button>
              <p class="kk-backup__explicacao">${l.explicacao()}</p>
            `}
      </section>
    `}return function(){x();let e=y.espera();return e===null?u===null?b():s`
      <div class="kk-backup">
        <p class="kk-backup__explicacao">${c().explicacao}</p>
        ${g===``?r:s`<kk-alert variant="success" open>${g}</kk-alert>`}
        ${k(u)} ${A()}
      </div>
    `:e}}var L=I({versao:{projetos:{loja:{versao:`2.0.17`,build:`2026-12-12T19:07:04.361Z`},bioma:{versao:`2.0.0`,build:`2026-12-12T22:01:27.041Z`},admin:{versao:`2.0.21`,build:`2026-12-12T22:01:27.041Z`},note:{versao:`2.0.13`,build:`2026-12-12T21:57:31.053Z`},ui:{versao:`2.0.48`,build:`2026-12-12T21:52:29.290Z`},dev:{versao:`2.0.35`,build:`2026-12-12T15:21:20.929Z`},corretor:{versao:`2.0.14`,build:`2026-12-12T18:58:59.160Z`},gota:{versao:`0.1.10`,build:`2026-12-12T18:59:16.934Z`},jogos:{versao:`2.0.15`,build:`2026-12-12T18:59:35.561Z`},org:{versao:`2.0.12`,build:`2026-12-12T22:01:00.121Z`},vendas:{versao:`2.0.14`,build:`2026-12-12T19:00:26.826Z`},sql:{versao:`3.54.1`,build:`2026-12-11T19:31:41.408Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.21`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.14`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.35`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.10`,caminho:`apps/gota`},{nome:`@kobi/jogos`,versao:`2.0.15`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.17`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.13`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.12`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.14`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.48`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150740,testes:61},admin:{arquivos:86,linhas:25778,testes:12},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1622,testes:1},jogos:{arquivos:99,linhas:13023,testes:16},dev:{arquivos:44,linhas:13080,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:167,linhas:52532,testes:77}},atividade:{loja:[0,0,0,0,0,0,71,74,84,73,8,23],admin:[21,26,27,17,17,13,17,13,10,31,14,23],note:[33,29,53,23,6,4,9,7,4,42,9,25],org:[0,0,74,8,1,2,8,8,4,47,6,31],corretor:[0,0,0,0,0,0,0,0,18,44,5,31],gota:[0,0,0,0,0,0,0,0,0,14,18,29],vendas:[0,0,0,0,0,5,11,9,7,20,7,13],jogos:[0,0,0,0,0,0,0,0,0,0,0,43],dev:[10,19,18,17,21,23,33,24,21,44,14,23],ui:[15,17,36,11,7,4,16,19,13,52,5,34],bioma:[20,22,53,17,28,17,34,31,41,90,28,59]}}.projetos.corretor?.versao??``,rota:`sobre/backup`,backup:{estatisticas:T,gerarBackup:D,lerBackup:w,restaurarBackup:C},confirmar:k,notificar:c,frases:()=>d.backup});function R(e){return{type:`paragraph`,parts:[{text:e}]}}function z(...e){return{type:`paragraph`,parts:e.map((e,t)=>({text:e,strong:t%2==1})).filter(e=>e.text!==``)}}function B(e){return{type:`heading`,text:e}}function V(...e){return{type:`list`,items:e.map(e=>[{text:e}])}}var H=[{id:`termos`,title:`Termos de Uso`,icon:`file-text`,subtitle:`Última atualização: outubro de 2026`,blocks:[B(`1. Aceitação dos termos`),R(`Ao instalar, acessar ou utilizar o aplicativo Kobi Corretor, você concorda com estes Termos de Uso. Se não concordar com qualquer parte deles, não utilize o aplicativo.`),B(`2. Descrição do serviço`),R(`O Kobi Corretor é um aplicativo de uso offline para o trabalho do corretor de imóveis autônomo: a carteira de imóveis e as autorizações, os clientes e o que cada um procura, as visitas, a temporada (o mapa de ocupação, as reservas, o check-in, o check-out e o repasse ao proprietário), a locação anual, as vendas com parceria e o financeiro desses negócios. Ele opera integralmente no aparelho de quem o usa, sem dependência de servidores externos em tempo de uso.`),B(`3. Licença de uso`),z(`O uso pleno do aplicativo depende de uma `,`licença válida`,`, adquirida do desenvolvedor ou de um revendedor autorizado. Sem licença, ou com a licença vencida, o aplicativo continua abrindo e mostrando tudo o que foi registrado, mas não grava nada novo: os seus dados nunca ficam trancados.`),B(`4. Propriedade dos dados`),R(`Todos os dados inseridos no Kobi Corretor são armazenados localmente no aparelho. O desenvolvedor não acessa, não coleta, não transmite e não armazena qualquer informação em servidores externos. O tratamento de dados é detalhado na Política de Privacidade.`),B(`5. Dados de outras pessoas`),z(`O aplicativo guarda dados de terceiros que você mesmo cadastra — nomes, telefones, e-mails e documentos de clientes, proprietários, hóspedes, inquilinos e parceiros. `,`Cadastre apenas o necessário`,` para o negócio, mantenha o aparelho protegido e não compartilhe o arquivo de backup com quem não deve ter esses dados. Perante essas pessoas, quem responde pelo tratamento dos dados é você, como profissional que os coletou.`),B(`6. Responsabilidade pelos dados e pelos negócios`),z(`Como os dados são exclusivamente locais e o aplicativo `,`não oferece backup em nuvem`,`, a preservação das informações é de inteira responsabilidade de quem o usa. A desinstalação do aplicativo, a limpeza do armazenamento pelo navegador ou sistema, ou a perda do aparelho resultará em `,`perda definitiva e irrecuperável`,` de todos os dados que não tenham sido guardados em um arquivo de backup (Sobre → Backup e restauração). O mesmo vale para a senha esquecida: ela é a única chave do banco, e não há como recuperá-la.`),R(`Os cálculos do aplicativo (diárias, comissões, repasses, mensalidades, reajustes) são um apoio: os valores combinados com clientes e proprietários, os contratos e as obrigações legais e fiscais da atividade continuam sendo de responsabilidade do corretor.`),B(`7. Uso permitido`),R(`É vedado:`),V(`Realizar engenharia reversa, descompilar ou desmontar o aplicativo além do permitido em lei;`,`Utilizar o aplicativo para fins ilegais ou que violem direitos de terceiros;`,`Tentar contornar a licença ou outros mecanismos de segurança do aplicativo;`,`Redistribuir ou comercializar o aplicativo como se fosse de sua autoria.`),B(`8. Limitação de responsabilidade`),z(`O Kobi Corretor é fornecido `,`"no estado em que se encontra" (as is)`,`, sem garantias expressas ou implícitas além das previstas em lei. O desenvolvedor não se responsabiliza por:`),V(`Perda de dados decorrente de falha de hardware, desinstalação ou limpeza de armazenamento;`,`Decisões e negócios tomados com base no conteúdo registrado no aplicativo;`,`Danos indiretos ou consequentes relacionados ao uso do aplicativo.`),B(`9. Propriedade intelectual`),R(`O aplicativo Kobi Corretor — código-fonte, design, logotipos e recursos originais — é de propriedade do desenvolvedor e protegido pelas leis de direitos autorais. O conteúdo que você insere permanece de sua propriedade.`),B(`10. Alterações nos termos`),R(`Estes termos podem ser atualizados periodicamente. O uso continuado do aplicativo após a publicação de alterações constitui aceitação dos novos termos.`),B(`11. Lei aplicável`),R(`Estes termos são regidos pela legislação brasileira, em especial a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018) e o Código de Defesa do Consumidor (Lei nº 8.078/1990).`),B(`12. Contato`),R(`Para questões relacionadas a estes termos, utilize o contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`privacidade`,`licenca`]}]},{id:`privacidade`,title:`Política de Privacidade`,icon:`shield-lock`,subtitle:`Última atualização: outubro de 2026`,blocks:[B(`1. Filosofia local-first`),z(`O Kobi Corretor foi concebido sob o princípio de Privacy by Design. Tudo o que você registra — imóveis, pessoas, reservas, contratos, vendas, visitas e lançamentos — é armazenado `,`exclusivamente no banco de dados local do seu aparelho`,`. Nenhuma informação é transmitida para servidores externos, nem para o desenvolvedor.`),B(`2. Dados que coletamos`),z(``,`Nenhum.`,` O desenvolvedor não coleta, não recebe e não armazena qualquer dado. Tudo o que você registra permanece somente no seu aparelho, sob seu controle. A conferência da licença acontece no próprio aparelho, sem consulta à rede.`),B(`3. Dados de terceiros que você cadastra`),z(`O centro deste aplicativo são dados de `,`outras pessoas`,`: o nome, o telefone, o e-mail e o documento dos clientes, proprietários, hóspedes, inquilinos e parceiros, o que cada cliente procura, as visitas e o que ele achou de cada imóvel, as reservas, os contratos, as vendas e os valores de cada negócio. Eles ficam somente no seu aparelho, e o aplicativo só os envia para fora quando você manda — ao compartilhar um voucher ou um recibo, ao abrir o WhatsApp ou o e-mail com um texto, ou ao gerar um arquivo de backup. Cabe a você, como profissional que coletou esses dados:`),V(`Cadastrar apenas o necessário para o negócio;`,`Manter os dados corretos, corrigindo ou removendo o que não se aplica mais;`,`Enviar vouchers, recibos e relatórios apenas a quem deve recebê-los;`,`Proteger o aparelho e o arquivo de backup, que contêm os dados de todos os cadastrados.`),B(`4. Transmissão de dados`),z(`O aplicativo `,`não transmite nada por conta própria`,`. O que sai do aparelho sai porque você tocou para enviar — e vai pelo aplicativo que você escolheu (WhatsApp, e-mail ou outro), sob as regras dele.`),B(`5. Telemetria e logs`),z(`O Kobi Corretor `,`não envia telemetria a servidores externos`,`. Eventuais registros técnicos de depuração existem apenas em memória durante o uso e são descartados ao encerrar o aplicativo.`),B(`6. Segurança dos dados`),z(`O banco de dados local é gravado cifrado, com uma chave que só existe neste aparelho — e que `,`só abre com a sua senha`,`: ela fica guardada cifrada por uma chave derivada da senha (PBKDF2 e AES-256-GCM). Sem a senha, o banco não abre, nem para o desenvolvedor, que não tem acesso a nenhuma das duas. Por isso a senha esquecida não tem recuperação: só um arquivo de backup traz os dados de volta. Recomendamos:`),V(`Escolher uma senha que só você saiba, e não anotá-la junto do aparelho;`,`Utilizar bloqueio de tela no aparelho;`,`Manter o sistema operacional e o navegador atualizados;`,`Guardar o arquivo de backup em lugar protegido, porque ele não é cifrado.`),B(`7. Direitos dos titulares (LGPD)`),z(`Não há tratamento de dados em servidores do desenvolvedor. Os dados estão no seu aparelho, e é `,`você`,` quem atende o cliente, o proprietário ou o parceiro que pedir acesso, correção ou exclusão dos próprios dados:`),{type:`list`,items:[[{text:`Acesso: `,strong:!0},{text:`todos os dados ficam visíveis na própria interface do app;`}],[{text:`Correção: `,strong:!0},{text:`edite qualquer cadastro diretamente nas telas do aplicativo;`}],[{text:`Exclusão: `,strong:!0},{text:`exclua a pessoa, respeitando o que a lei manda guardar dos negócios fechados, ou apague os dados locais conforme a seção 8;`}],[{text:`Portabilidade: `,strong:!0},{text:`em Sobre → Backup e restauração você gera um arquivo legível, restaurável em outro aparelho.`}]]},B(`8. Exclusão de dados`),z(`Para apagar permanentemente os dados, use `,`"Apagar todos os dados deste aparelho"`,`, na tela Sobre — ou limpe o armazenamento do aplicativo no seu aparelho. Os dois destroem de forma definitiva o banco de dados local, a chave que o cifra e todas as preferências. `,`A operação é irreversível: só um arquivo de backup guardado antes traz os dados de volta.`),B(`9. Alterações nesta política`),R(`Esta política pode ser atualizada periodicamente. Recomendamos revisitar este documento a cada atualização do aplicativo. O uso continuado após alterações constitui aceitação da nova versão.`),B(`10. Contato`),R(`Para relatar problemas de privacidade, utilize o contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`termos`,`licenca`]}]},{id:`terceiros`,title:`Direitos de Terceiros`,icon:`users`,subtitle:`Última atualização: outubro de 2026`,blocks:[R(`O Kobi Corretor respeita a propriedade intelectual de terceiros. Esta página reconhece os softwares de terceiros utilizados no aplicativo.`),B(`1. Software de código aberto`),R(`O Kobi Corretor é construído sobre bibliotecas de código aberto, cada uma sob sua própria licença, às quais agradecemos:`),{type:`table`,columns:[`Biblioteca`,`Licença`],rows:[[`Lit`,`BSD-3-Clause`],[`Shoelace (base dos componentes de interface)`,`MIT`],[`SQLite (o motor do banco, compilado para WebAssembly)`,`Domínio público`],[`SQLite3 Multiple Ciphers (a cifra do banco)`,`MIT`],[`sqlean (funções do banco)`,`MIT`],[`Zod (validação de formulários)`,`MIT`],[`Vite (ferramenta de build)`,`MIT`],[`Workbox (service worker)`,`MIT`]]},R(`Shoelace, SQLite, SQLite3 Multiple Ciphers, sqlean e Zod foram adaptados e são mantidos dentro do projeto, com os avisos de copyright originais preservados. Os textos completos das licenças estão disponíveis nos repositórios oficiais de cada projeto.`),B(`2. Ícones e fontes`),z(`Os ícones de interface são do conjunto `,`Tabler Icons`,` (MIT, © Paweł Kuna). A tipografia é a `,`Noto Sans`,` (SIL Open Font License 1.1, © The Noto Project Authors), servida pelo próprio aplicativo — o Kobi Corretor não busca fontes, scripts ou imagens de nenhum servidor externo em tempo de uso.`),{type:`see`,documents:[`licenca`,`termos`]}]},{id:`licenca`,title:`Licença`,icon:`copyright`,subtitle:`© 2026 Luiz Marin. Todos os direitos reservados.`,blocks:[z(`O aplicativo `,`Kobi Corretor`,` — incluindo seu código-fonte, design, identidade visual, logotipos, textos originais e demais recursos autorais — é `,`software proprietário`,`, de titularidade exclusiva de Luiz Marin.`),B(`1. Uso permitido`),z(`É concedida ao titular de uma licença válida o direito `,`pessoal e intransferível`,` de instalar e utilizar o aplicativo no próprio trabalho de corretor de imóveis, pelo prazo da licença e nos termos dos Termos de Uso. Nenhuma licença de código aberto é concedida.`),B(`2. Restrições`),R(`Salvo autorização expressa e por escrito do titular, é vedado:`),V(`Copiar, reproduzir ou redistribuir o aplicativo ou partes dele;`,`Vender, sublicenciar, alugar ou ceder a licença a outra pessoa;`,`Modificar, adaptar ou criar obras derivadas;`,`Remover ou alterar avisos de direitos autorais e de titularidade.`),B(`3. Conteúdo do usuário`),z(`Os dados que você registra no aplicativo permanecem de `,`sua responsabilidade`,` e não são abrangidos por esta licença. O fim da licença não tranca os dados: o aplicativo continua mostrando tudo e gerando o backup.`),B(`4. Materiais de terceiros`),R(`Bibliotecas de código aberto e conteúdos de terceiros possuem seus próprios direitos e licenças, descritos em Direitos de Terceiros.`),B(`5. Isenção de garantias`),z(`O aplicativo é fornecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei. O titular não se responsabiliza por danos decorrentes do uso, conforme os Termos de Uso.`),B(`6. Contato`),R(`Para solicitar autorizações ou esclarecer dúvidas sobre esta licença, utilize o contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`terceiros`,`termos`]}]}],U=``,W=``,G=!1;function K(e){return S(t(e-1))}function q(e){return e.situacao===`expirada`&&e.payload!==void 0?d.licenca.vencida(K(e.payload.expira_em)):e.situacao===`ausente`?d.licenca.vazia:d.licenca.naoVale}async function J(){if(!G){G=!0,W=``,_();try{let t=await e(U);t.situacao===`ativa`?(U=``,c(d.licenca.ativada)):W=q(t)}catch(e){console.error(`Licença: a gravação falhou.`,e),W=d.licenca.naoGravada}finally{G=!1,_()}}}function Y(e){let t=e.situacao===`ativa`?`success`:e.situacao===`ausente`?`neutral`:`danger`;return h`<kk-badge variant=${t} pill>${d.licenca[e.situacao]}</kk-badge>`}function X(e){let{payload:t}=e;return h`
    <dl class="licenca__dados">
      <dt>${d.licenca.situacao}</dt>
      <dd>${Y(e)}</dd>
      ${t===void 0?y:h`
            <dt>${d.licenca.titular}</dt>
            <dd>${t.cliente}</dd>
            <dt>${d.licenca.tipo}</dt>
            <dd>${d.licenca.tipos[t.tipo]??t.tipo}</dd>
            <dt>${d.licenca.validade}</dt>
            <dd>${t.expira_em>0?K(t.expira_em):d.licenca.semPrazo}</dd>
          `}
    </dl>
  `}function Z(){let e=n(),t=x(),r=e.situacao===`ativa`;return h`
    ${X(e)}
    ${t===null?y:h`<p class="licenca__aviso" role="status">${d.licenca.venceEm(t)}</p>`}

    <p class="licenca__explicacao">${d.licenca.explicacao}</p>

    <div class="formulario">
      <kk-textarea
        name="licenca"
        label=${r?d.licenca.trocar:d.licenca.campo}
        rows="4"
        spellcheck="false"
        autocomplete="off"
        .value=${U}
        @kk-input=${e=>{U=e.target.value}}
      ></kk-textarea>
      ${W===``?y:h`<p class="erro" role="alert">${W}</p>`}
      <div class="licenca__acoes">
        <kk-button variant="primary" ?loading=${G} @click=${()=>void J()}>
          <kk-icon slot="prefix" name="key"></kk-icon>${d.licenca.ativar}
        </kk-button>
        <kk-button
          href=${`mailto:${d.sobre.email}?subject=${encodeURIComponent(d.licenca.pedirAssunto)}`}
        >
          <kk-icon slot="prefix" name="mail"></kk-icon>${d.licenca.pedir}
        </kk-button>
      </div>
    </div>
  `}var Q={projetos:{loja:{versao:`2.0.17`,build:`2026-12-12T19:07:04.361Z`},bioma:{versao:`2.0.0`,build:`2026-12-12T22:01:27.041Z`},admin:{versao:`2.0.21`,build:`2026-12-12T22:01:27.041Z`},note:{versao:`2.0.13`,build:`2026-12-12T21:57:31.053Z`},ui:{versao:`2.0.48`,build:`2026-12-12T21:52:29.290Z`},dev:{versao:`2.0.35`,build:`2026-12-12T15:21:20.929Z`},corretor:{versao:`2.0.14`,build:`2026-12-12T18:58:59.160Z`},gota:{versao:`0.1.10`,build:`2026-12-12T18:59:16.934Z`},jogos:{versao:`2.0.15`,build:`2026-12-12T18:59:35.561Z`},org:{versao:`2.0.12`,build:`2026-12-12T22:01:00.121Z`},vendas:{versao:`2.0.14`,build:`2026-12-12T19:00:26.826Z`},sql:{versao:`3.54.1`,build:`2026-12-11T19:31:41.408Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.21`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.14`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.35`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.10`,caminho:`apps/gota`},{nome:`@kobi/jogos`,versao:`2.0.15`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.17`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.13`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.12`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.14`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.48`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150740,testes:61},admin:{arquivos:86,linhas:25778,testes:12},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1622,testes:1},jogos:{arquivos:99,linhas:13023,testes:16},dev:{arquivos:44,linhas:13080,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:167,linhas:52532,testes:77}},atividade:{loja:[0,0,0,0,0,0,71,74,84,73,8,23],admin:[21,26,27,17,17,13,17,13,10,31,14,23],note:[33,29,53,23,6,4,9,7,4,42,9,25],org:[0,0,74,8,1,2,8,8,4,47,6,31],corretor:[0,0,0,0,0,0,0,0,18,44,5,31],gota:[0,0,0,0,0,0,0,0,0,14,18,29],vendas:[0,0,0,0,0,5,11,9,7,20,7,13],jogos:[0,0,0,0,0,0,0,0,0,0,0,43],dev:[10,19,18,17,21,23,33,24,21,44,14,23],ui:[15,17,36,11,7,4,16,19,13,52,5,34],bioma:[20,22,53,17,28,17,34,31,41,90,28,59]}}.projetos.corretor?.versao??``;function $(){return[{icon:`calendar-month`,color:`#0d6efd`,title:d.sobre.recMapa,text:d.sobre.recMapaTexto},{icon:`beach`,color:`#0ca678`,title:d.sobre.recTemporada,text:d.sobre.recTemporadaTexto},{icon:`file-text`,color:`#7048e8`,title:d.sobre.recLocacao,text:d.sobre.recLocacaoTexto},{icon:`key`,color:`#e8590c`,title:d.sobre.recVendas,text:d.sobre.recVendasTexto},{icon:`building-community`,color:`#1971c2`,title:d.sobre.recCarteira,text:d.sobre.recCarteiraTexto}]}var ee=F({versao:Q,logo:`./icons/kobi-corretor.svg`,frases:()=>P(d),recursos:$,documentos:H,rotaDaAcessibilidade:`perfil/acessibilidade`,reverBoasVindas:g,trocarASenha:m,apagarTudo:a,telaDoBackup:L,subTelas:[{id:`ativacao`,acao:()=>({icon:`key`,label:d.licenca.titulo,badge:{label:d.licenca[n().situacao],variant:n().situacao===`ativa`?`success`:`warning`}}),titulo:()=>d.licenca.titulo,conteudo:Z}]});export{ee as telaSobre};