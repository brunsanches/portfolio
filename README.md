# Bruno Sanches — Dados, BI e Automação

Portfólio pessoal de Bruno Sanches — dados, produtos e histórias. Em português, com apresentação, projetos, experiência, formação e currículo para download. Layout responsivo com navegação lateral no desktop, menu móvel, indicação da seção atual, detalhes de projetos, navegação por teclado e respeito à preferência por movimento reduzido.

## Direção visual

Apresentação técnica com fundo escuro, tipografia Inter e verde discreto. Referências de organização: [Brittany Chiang](https://brittanychiang.com), pela navegação e hierarquia de experiência, e [Alex Freberg](https://alextheanalyst.github.io/), pelo foco em projetos de dados e links para implementação. Layout e conteúdo escritos para Bruno, sem reutilizar código ou textos dessas pessoas.

## Acesso público

[brunsanches.github.io/portfolio](https://brunsanches.github.io/portfolio/) — publicado no GitHub Pages, sem login e sem depender da sessão Devin.

## Executar

Requer Node.js 22 ou superior. Não há dependências para instalar.

```sh
npm run build
npm start
```

Abra http://localhost:3000. A porta pode ser alterada com `PORT=3001 npm start`.

## Verificar

```sh
npm run check
npm test
```

Os testes geram o build, iniciam um servidor em porta livre e verificam a página, destinos internos, assets, currículo, manifest e respostas HTTP.

## Editar conteúdo

- `index.html`: textos, links e estudos de caso dos projetos.
- `saneducoin.html`: história detalhada do Saneducoin, reconhecimento Top 3, galeria e matérias.
- `eleven-brain.html`: história do hackathon na USP, construção em equipe, telas e funcionamento do protótipo jurídico.
- `gerador-etiquetas.html`: primeira automação de uma tarefa real, resultado de mais de 4.000 etiquetas e funcionamento do programa em Python.
- `erp-barbearia.html`: projeto acadêmico na UNICID, modelo SQL Server, telas do site e participação de Bruno como líder e responsável pelo diário de bordo do front-end.
- `project-cases.css`: apresentação das imagens e ajustes dos estudos de caso de automação e ERP.
- `eleven-brain.css`: painel do evento, galeria horizontal e seções específicas desse estudo de caso.
- `case-study.css`: layout responsivo da página detalhada do projeto.
- `styles.css`: tokens de cor, tipografia, layout e breakpoints.
- `app.js`: menu móvel e seção ativa na navegação, sem serviços externos.
- `assets/bruno-sanches-curriculo.pdf`: currículo visual com link clicável para o portfólio público.
- `assets/bruno-sanches-curriculo-ats.pdf`: versão ATS com o mesmo link, sem cores e com texto selecionável.
- `assets/bruno-sanches.jpg`: foto do perfil público de Bruno no GitHub.

As imagens dos projetos vêm dos próprios repositórios de Bruno: telas do Saneducoin, frame da demonstração do Eleven Brain e etiquetas com dados fictícios. A automação da V.tal é descrita somente de forma genérica.

Os dois currículos preservam o conteúdo, os links existentes e o layout das versões fornecidas por Bruno, com uma página cada. A foto do site usa suas cores naturais, sem filtro de dessaturação.

## Fontes do Saneducoin

- [Saltos de destaque de setembro de 2026 — Na Prática, 1/12/2026](https://napratica.org.br/noticias/estes-sao-os-melhores-saltos-do-carreira-de-excelencia-de-setembro-de-2026): menciona Bruno e o Saneducoin, a origem aos 16 anos, o MVP no Lovable, custo zero, feedbacks e os três projetos reconhecidos.
- [Cobertura do curso — Na Prática, 21/9/2026](https://napratica.org.br/noticias/carreira-de-excelencia-reune-mais-de-960-alunos-em-20-cidades-de-todas-as-regioes-do-brasil): traz o depoimento de Bruno. A edição reuniu mais de 950 alunos em 20 cidades. Não é uma segunda matéria sobre o Saneducoin.
- [Repost do Na Prática no LinkedIn](https://www.linkedin.com/posts/napraticaorg_activity-7531787822052225024-MJbu): repercussão do relato de Bruno, apresentada separadamente das reportagens.

O Top 3 se refere aos Saltos (projetos) de destaque, não a uma classificação geral dos alunos. Os números de participantes e cidades se referem à edição do programa, não à adoção do aplicativo. As quatro capturas vêm do MVP atual no repositório público do Saneducoin; recursos demonstrativos são identificados no texto.

## Fontes do Eleven Brain

- [Repositório público do Eleven Brain](https://github.com/brunsanches/Eleven_Brain): origem, entrega do MVP na AWS, demonstração e funcionamento. A página distingue a entrega no hackathon da evolução do repositório depois do evento.
- [Página oficial do BLIS II, organizada pelo Sanfran iLab](https://luma.com/jq77w76b): data, local, desafio de engenharia de contexto e programação do evento.
- As imagens e o GIF vêm da demonstração pública em `docs/assets/demo.gif` no repositório do projeto; não são uma nova gravação de testes. O GIF só abre quando o visitante escolhe o link, sem animação automática na página.

A participação de Bruno é apresentada como construção em equipe, sem inventar uma divisão individual de tarefas ou premiação. O protótipo usa dados fictícios, não prevê decisões judiciais e mantém a revisão humana. Os botões de contato da home e deste estudo de caso abrem a composição do Gmail com `brunosanchesportfolio@gmail.com` preenchido, mantendo alternativa `mailto:` para outros aplicativos.

## Reconhecimento da Saint Paul

O nome da Saint Paul Escola de Negócios aponta para o [site oficial da instituição](https://www.saintpaul.com.br/), como solicitado por Bruno. O reconhecimento citado tem como fonte o [ranking original do Financial Times](https://rankings.ft.com/schools/533/saint-paul-escola-de-negocios/rankings/2636/executive-education-open-2016/ranking-data): 59º lugar mundial em educação executiva, na categoria de programas abertos, em 2016. A [Época Negócios também registra o resultado](https://epocanegocios.globo.com/Carreira/noticia/2016/05/cinco-escolas-brasileiras-estao-entre-melhores-escolas-de-negocios-do-mundo-segundo-ft.html). O texto preserva categoria e ano; não apresenta esse resultado como posição atual nem como classificação do Carreira de Excelência.

## Fontes do gerador de etiquetas e do ERP

- [PDF Barcode Generator](https://github.com/brunsanches/pdf-barcode-generator): contexto do estágio, resultado de mais de 4.000 etiquetas, código Python e limites documentados. A imagem e o GIF são demonstrações do repositório com dados fictícios; não expõem a base do estágio.
- [ERP Barbearia · Estúdio XXI](https://github.com/brunsanches/erp-barbearia-barberstudioXXI): trabalho em grupo da UNICID, com 32 tabelas, 52 chaves estrangeiras e 10 páginas HTML/CSS. As capturas vêm das evidências do próprio front-end, convertidas para WebP.
- [README do front-end e divisão de tarefas](https://github.com/brunsanches/erp-barbearia-barberstudioXXI/blob/master/site/README.md): registra Bruno como líder e responsável pelo diário de bordo. A página preserva o crédito coletivo; não atribui todo o banco ou site a ele.

O ERP é um projeto acadêmico com informações fictícias. O front-end e o banco são independentes: não há integração, autenticação real ou persistência no site. Os estudos de caso compartilham os componentes de `case-study.css` e `eleven-brain.css`, sem dependências novas.

## Publicação

`dist/` é um site estático e pode ser publicado em GitHub Pages ou qualquer hospedagem estática. O workflow de Pages publica após push em `main` e também permite execução manual. No GitHub, selecione **Settings → Pages → Source: GitHub Actions**.

Para um Devin App, execute o servidor de produção acima e registre a porta 3000. O App depende da sessão gerenciadora: visitas podem acordá-la enquanto dorme; arquivar ou encerrar a sessão deixa o App offline. A publicação principal no GitHub Pages não depende da VM.

Não há analytics, cookies, backend, cadastro, chave de API ou service worker. A fonte Inter é distribuída localmente sob a licença SIL Open Font License, incluída em `assets/OFL-Inter.txt`.
