# Heitor Math Kids

Base inicial para um app mobile de matemática para crianças a partir de 7 anos.

Este primeiro bloco prioriza arquitetura limpa, separação de responsabilidades e
facilidade para trocar a interface gráfica no futuro.

## Project Structure

- `src/domain`: tipos centrais, níveis de domínio e trilhas de exemplo.
- `src/application`: casos de uso, contagem, progresso, estrelas, corações, mapa e mascotes.
- `src/pedagogy`: regras pedagógicas, desbloqueio e recomendação de habilidades.
- `src/progress`: persistência conceitual e atualização do progresso do aluno.
- `src/exercise-engine`: ponto de extensão para novos tipos de exercícios.
- `src/presentation`: ViewModels e portas usadas pelas telas.
- `src/assets`: configuração e gerenciador de arquivos visuais externos.
- `src/persistence`: contratos e providers de armazenamento local.
- `src/theme`: configuração visual centralizada.
- `src/ui`: componentes reutilizáveis e modelos iniciais de tela.
- `assets`: local previsto para PNG, SVG, GIFs animados e spritesheets reais.
- `docs`: notas de arquitetura e decisões do projeto.

## Mastery Levels

O domínio da criança é representado em inglês no código:

- `UNKNOWN`: desconhecido.
- `STARTED`: iniciado.
- `PRACTICING`: praticando.
- `CONFIDENT`: confiante.
- `MASTERED`: dominado.

## Development

Quando Node.js estiver disponível:

```bash
npm install
npm run typecheck
npm test
```

## Running The Expo App

```bash
npm start
```

Depois abra no Expo Go usando o QR code, ou rode:

```bash
npm run android
npm run ios
npm run web
```

A primeira UI real fica em `App.tsx` e `src/mobile`. Ela consome
`AppFlowController`, ViewModels, `AssetManager` e `visualTheme`.

## Playing From GitHub Pages

O projeto publica uma build web do Expo via GitHub Actions em GitHub Pages.
Depois do push, abra:

```text
https://rafaelcrdelima.github.io/MATH2/
```

Se a pagina ainda nao aparecer, confirme no GitHub:

1. Abra `Settings`.
2. Entre em `Pages`.
3. Em `Build and deployment`, selecione `GitHub Actions`.
4. Aguarde o workflow `Deploy Expo Web` terminar.

Para testar a build web localmente:

```bash
npm run export:web
```

## Next Blocks

Os próximos blocos podem adicionar persistência, telas reais em React Native/Expo,
geradores de adição/subtração e uma recomendação adaptativa mais rica.

## Learning Sessions

O fluxo jogavel de contagem fica em `LearningSessionEngine`.
Uma sessao entra em uma ilha, gera exercicios de contagem, registra acertos e erros,
controla coracoes e estrelas, completa a ilha ao bater a meta e libera a proxima
ilha pelo progresso do aluno.

## Adding Learning Trails

Novas trilhas seguem o mesmo padrao:

1. Adicione `ExerciseType` em `src/domain/models/exercise.ts`.
2. Crie um gerador em `src/application/exercises/<trail>`.
3. Registre a escolha do gerador em `src/application/exercises/exercise-generator.ts`.
4. Adicione a trilha e habilidades em `src/domain/fixtures/learning-paths.ts`.
5. Defina prerequisitos pedagogicos nas habilidades.
6. Reuse `LearningSessionEngine`, mapa, estrelas, coracoes, progresso e UI.

A trilha de Adicao usa esse fluxo: seus exercicios ficam em
`src/application/exercises/addition`, e a UI apenas recebe a trilha pelo ViewModel.
A trilha de Subtracao segue o mesmo desenho em
`src/application/exercises/subtraction`.

Fracoes e outras trilhas devem repetir esse padrao: gerador proprio, habilidades
na fixture, prerequisitos declarados e UI consumindo somente ViewModels.

## Local Persistence

A persistencia local fica em `src/persistence` e e acessada por
`ProfileProgressService`. O motor de sessao nao salva dados diretamente: ele
entrega `LearningSessionState`, e o servico decide como aplicar isso ao
`StudentProfile`.

Providers iniciais:

- `InMemoryStorageProvider`: testes e prototipos rapidos.
- `FileStorageProvider`: ambiente Node/TypeScript atual, com um JSON por perfil.

## Initial App Flow

O fluxo inicial fica em `AppFlowController`.

Ele controla:

- inicializacao do app;
- criacao ou selecao de perfil;
- escolha de mascote;
- entrada no mapa de ilhas;
- inicio de uma ilha liberada;
- retorno ao mapa apos uma sessao.

As telas conceituais em `src/ui/screens/app-flow` consomem apenas ViewModels.
Elas podem ser trocadas por React Native, Flutter ou Expo sem alterar perfil,
persistencia, mapa, mascote ou sessao.

## Assets

Todos os arquivos visuais devem ser declarados em `src/assets/asset-config.ts`.
A interface deve resolver imagens e animacoes por `AssetManager`, usando chaves
semanticas como `heartFull`, `ocean` ou `capybara + happy`, sem depender de
nomes de arquivo.

Para trocar assets, altere apenas `assetConfig`. Os componentes React Native nao
usam caminhos fixos.

Os placeholders atuais ficam em `assets/` como SVGs simples. Para PNG/GIF reais
no Expo, coloque os arquivos em `assets`, atualize `src/assets/asset-config.ts`
e registre o `require()` semantico em
`src/mobile/adapters/expo-asset-resolver.ts`.

Se um arquivo estiver ausente ou nao for renderizavel, a UI mostra fallback
visual por texto/emoji e registra aviso em desenvolvimento.

## Theme And Mascots

Para trocar tema visual, edite `src/theme/theme-config.ts`.

Para trocar mascote, o fluxo chama `selectMascot(mascotId)`. A UI lista mascotes
via ViewModel e resolve as imagens pelo `AssetManager`.

## UI Separation

Componentes em `src/mobile/components` exibem props prontas. Telas em
`src/mobile/screens` chamam callbacks. Regras de perfil, desbloqueio, coracoes,
estrelas, progresso e sessao continuam em `src/application`.
