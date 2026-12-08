# Site de Ricardo Braz

Endereço configurado em https://rickybraz.github.io/Site/

## Conferir antes de publicar

Descompacte o ZIP e abra index.html no navegador. As fotos, os estilos, a navegação e os PDFs estão incluídos. WhatsApp, Instagram e YouTube dependem de internet. O link de e-mail abre o aplicativo configurado no dispositivo.

Para testar no Debian com o mesmo caminho do GitHub Pages, coloque os arquivos em uma pasta chamada Site. Abra o terminal na pasta que contém Site e execute o comando abaixo.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Acesse http://localhost:8000/Site/ e encerre o servidor com Ctrl+C.

## Publicar no GitHub Pages

1. Guarde uma cópia da versão anterior do repositório Site da conta rickybraz. Confira em Settings → Pages qual pasta está publicada.
2. Para publicar pela raiz da branch main, envie o conteúdo descompactado para a raiz do repositório. Use Add file → Upload files ou o Git. Mantenha as pastas assets, imagens e documentos. O index.html precisa ficar diretamente na raiz, sem uma segunda pasta Site. O arquivo oculto .nojekyll pode ser incluído pelo Git ou criado vazio em Add file → Create new file. Este site também usa nomes compatíveis com o processamento padrão do Pages.
3. Confirme as alterações em Commit changes. Se a publicação já estiver configurada pela raiz da main, mantenha a configuração. Caso precise ativá-la, selecione Settings → Pages → Deploy from a branch → main → /(root) → Save. Se preferir manter uma publicação existente em /docs, coloque todos os arquivos dentro de /docs e preserve essa configuração.
4. Confira a implantação em Actions. Abra o endereço público e teste o menu, as fotos, os PDFs e os contatos. Verifique se arquivos antigos que ficaram no repositório ainda devem estar públicos.

O README pode ficar fora da publicação. Não é necessário instalar pacotes ou executar uma compilação.

## Busca e compartilhamento

As 11 páginas de conteúdo têm títulos e descrições próprios, endereço canônico, dados estruturados e prévias para compartilhamento. A página 404.html orienta quem acessa um endereço inexistente e está marcada para ficar fora dos resultados de busca.

Depois da publicação, cadastre ou abra a propriedade https://rickybraz.github.io/Site/ no Google Search Console. Confirme a propriedade pelo método oferecido. Em Sitemaps, envie https://rickybraz.github.io/Site/sitemap.xml. Use Inspeção de URL para acompanhar a página inicial e os trabalhos. O envio não garante prazo de indexação nem posição nos resultados.

O arquivo robots.txt é consultado na raiz do domínio rickybraz.github.io. Um arquivo dentro de /Site/ não controla o rastreamento do domínio. Por isso, o pacote usa o sitemap e as instruções de indexação das páginas.

Para medir o desempenho da versão publicada, teste a página inicial e a galeria em https://pagespeed.web.dev/ nas opções celular e computador.

## Atualizar o conteúdo

- Edite os textos nos arquivos HTML em UTF-8. A página inicial é index.html. O menu e o rodapé estão em cada página para funcionarem sem JavaScript. Ao mudar contatos ou links, revise todas as ocorrências e os PDFs.
- Para atualizar um PDF, substitua o arquivo correspondente em documentos. Ajuste o tamanho e a quantidade de páginas em index.html e materiais.html.
- As imagens estão em imagens. Cada foto tem versões WebP em larguras adequadas à resolução disponível. Ao substituir uma imagem, atualize src, srcset, dimensões, descrição alt e legenda. Os arquivos social-*.jpg são as prévias de compartilhamento.
- A galeria abre a foto maior ao selecionar a miniatura. As setas do teclado avançam e voltam. Esc fecha a foto. Sem JavaScript, cada miniatura abre o arquivo diretamente.
- Os vídeos apontam para o canal @100pauta. Para divulgar uma gravação específica, acrescente o endereço público confirmado na página da obra.
- O estilo geral está em assets/site.css, o monograma em assets/marca.svg e os controles do menu, da capa e da galeria em assets/site.js.
- Ao criar uma página, atualize os links de navegação, título, descrição, endereço canônico, dados estruturados, prévia social e sitemap.xml. Se mudar de domínio ou repositório, substitua o endereço público nos HTML e no sitemap. Ajuste também a base /Site/ em 404.html. Respeite maiúsculas e minúsculas.

Documentação de publicação do GitHub Pages
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Guia de SEO do Google
https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=pt-br

## Comprovação das participações

A seção fica em materiais.html#comprovacoes. A programação de Itajaí está em documentos/itajai.pdf. Publique somente o conteúdo da pasta Site GitHub Pages. Os endereços individuais do canal 100pauta ficam nos documentos internos até o lançamento.
