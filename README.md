# Cineclube — catálogo de filmes

Aplicação React/Parcel de catálogo de filmes feita para o trabalho escolar.

## Executar

```bash
npm install
npm start
```

Depois, abre no navegador o endereço mostrado pelo Parcel.

## Requisitos implementados

- Catálogo inicial com oito filmes de exemplo, cumprindo o mínimo de cinco filmes.
- `Header.jsx` para o cabeçalho e a navegação.
- `Add.jsx` para adicionar filmes através de campos à escolha: título, género, ano, duração, avaliação e descrição.
- `List.jsx` para mostrar a lista de filmes.
- Pesquisa por título ou género.
- Filtros por género e favoritos.
- Favoritos e lista de filmes guardados no `localStorage`.
- Modal com detalhes do filme.
- Possibilidade de remover filmes adicionados.
- Layout responsivo para computador e telemóvel.

## Organização dos ficheiros

- `index.html`: HTML base e ponto de montagem do React.
- `src/index.js`: entrada da aplicação.
- `src/App.jsx`: estado, filtros, localStorage e composição da página.
- `src/components/Header.jsx`: cabeçalho.
- `src/components/Add.jsx`: formulário de cadastro.
- `src/components/List.jsx`: lista do catálogo.
- `src/components/MovieCard.jsx`: cartão de cada filme.
- `src/components/Poster.jsx`: poster visual.
- `src/data/filmes.js`: filmes iniciais.
- `src/styles.css`: estilos da aplicação.

A lista de filmes fica guardada na chave `cineclube-catalogo` do `localStorage`. Os favoritos ficam guardados separadamente na chave `filme-favoritos`.
