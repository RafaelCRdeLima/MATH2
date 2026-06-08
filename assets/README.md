# Visual Assets

Coloque aqui os arquivos visuais reais do app. Os componentes nunca devem usar
caminhos diretamente; eles pedem assets ao `AssetManager` por chaves semanticas.

## Estrutura

- `mascots/capybara`
- `mascots/cat`
- `mascots/dog`
- `mascots/dinosaur`
- `mascots/robot`
- `islands`
- `backgrounds`
- `icons`
- `effects`

## Mascotes

Cada mascote deve ter estes estados:

- `idle`
- `happy`
- `sad`
- `jump`
- `thinking`

Exemplo:

```text
assets/mascots/capybara/idle.png
assets/mascots/capybara/happy.gif
assets/mascots/capybara/thinking.png
```

## Formatos

- PNG: recomendado para arte estatica.
- GIF: recomendado para animacoes simples.
- SVG: aceito na configuracao; em React Native precisa de renderer especifico
  para aparecer como imagem. Sem renderer, o app mostra fallback.
- spritesheets: previsto para animacoes futuras.

## Expo / React Native

React Native nao deve depender de caminhos dinamicos de arquivo. Para PNG/GIF
locais, registre o asset em:

```text
src/mobile/adapters/expo-asset-resolver.ts
```

Exemplo:

```ts
"icons.heartFull": require("../../../assets/icons/heart_full.png")
```

Se o asset nao existir ou nao for renderizavel, a UI mostra emoji/texto de
fallback e nao quebra.

## Trocas

- Mascote: edite os arquivos na pasta do mascote e atualize `assetConfig` se
  mudar extensao ou nome.
- Ilhas: substitua arquivos em `assets/islands`.
- Fundo: substitua arquivos em `assets/backgrounds`.
- GIFs: coloque o `.gif`, mude o tipo para `gif` no `assetConfig` e registre o
  `require()` no resolver Expo.
