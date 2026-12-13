# Bruno Sanches — Dados com propósito

Portfólio pessoal, em português, com história, projetos, experiência e currículo para download. Layout responsivo e recursos de acessibilidade: navegação por teclado, link de salto, filtro anunciado por leitor de tela e respeito à preferência por movimento reduzido.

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

- `index.html`: textos, links e projetos. Filtros usam `data-category`.
- `styles.css`: tokens de cor, tipografia, layout e breakpoints.
- `app.js`: menu móvel e filtros de projeto, sem serviços externos.
- `assets/bruno-sanches-curriculo.pdf`: currículo fornecido por Bruno.
- `assets/bruno-sanches.jpg`: foto do perfil público de Bruno no GitHub.

Os visuais de projetos são ilustrações conceituais, não capturas de interfaces. Os dados da experiência profissional são públicos e a automação da V.tal é descrita somente de forma genérica.

## Publicação

`dist/` é um site estático e pode ser publicado em GitHub Pages ou qualquer hospedagem estática. O workflow de Pages publica após push em `main` e também permite execução manual. No GitHub, selecione **Settings → Pages → Source: GitHub Actions**.

Para um Devin App, execute o servidor de produção acima e registre a porta 3000. O App depende da sessão gerenciadora: visitas podem acordá-la enquanto dorme; arquivar ou encerrar a sessão deixa o App offline. GitHub Pages, quando ativado, não depende da VM.

Não há analytics, cookies, backend, cadastro, chave de API ou service worker. Fontes Manrope são distribuídas localmente sob a licença SIL Open Font License, incluída em `assets/OFL-Manrope.txt`.
