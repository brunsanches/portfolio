# Bruno Sanches — Dados, BI e Automação

Portfólio pessoal, em português, com apresentação, projetos, experiência, formação e currículo para download. Layout responsivo com navegação lateral no desktop, menu móvel, indicação da seção atual, detalhes de projetos, navegação por teclado e respeito à preferência por movimento reduzido.

## Direção visual

Apresentação técnica com fundo escuro, tipografia Inter e verde discreto. Referências de organização: [Brittany Chiang](https://brittanychiang.com), pela navegação e hierarquia de experiência, e [Alex Freberg](https://alextheanalyst.github.io/), pelo foco em projetos de dados e links para implementação. Layout e conteúdo escritos para Bruno, sem reutilizar código ou textos dessas pessoas.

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
- `styles.css`: tokens de cor, tipografia, layout e breakpoints.
- `app.js`: menu móvel e seção ativa na navegação, sem serviços externos.
- `assets/bruno-sanches-curriculo.pdf`: currículo fornecido por Bruno.
- `assets/bruno-sanches.jpg`: foto do perfil público de Bruno no GitHub.

As imagens dos projetos vêm dos próprios repositórios de Bruno: telas do Saneducoin, frame da demonstração do Eleven Brain e etiquetas com dados fictícios. A automação da V.tal é descrita somente de forma genérica.

## Publicação

`dist/` é um site estático e pode ser publicado em GitHub Pages ou qualquer hospedagem estática. O workflow de Pages publica após push em `main` e também permite execução manual. No GitHub, selecione **Settings → Pages → Source: GitHub Actions**.

Para um Devin App, execute o servidor de produção acima e registre a porta 3000. O App depende da sessão gerenciadora: visitas podem acordá-la enquanto dorme; arquivar ou encerrar a sessão deixa o App offline. GitHub Pages, quando ativado, não depende da VM.

Não há analytics, cookies, backend, cadastro, chave de API ou service worker. A fonte Inter é distribuída localmente sob a licença SIL Open Font License, incluída em `assets/OFL-Inter.txt`.
