# Architecture - Block 1

Este bloco cria uma base modular para um app mobile de matemática infantil.

## Layers

- `domain`: modelos centrais e dados de exemplo.
- `application`: casos de uso de exercícios, recompensas, progresso, mapa e mascotes.
- `pedagogy`: regras de trilhas, liberação de habilidades e recomendação inicial.
- `progress`: leitura e atualização do progresso do aluno.
- `exercise-engine`: registro e criação de exercícios por tipo.
- `presentation`: ViewModels e portas usadas por telas.
- `assets`: configuracao de arquivos visuais externos e resolucao por chave.
- `persistence`: contratos e implementacoes de armazenamento local.
- `theme`: tema visual centralizado.
- `ui`: tema, componentes reutilizáveis e modelos de tela substituíveis.

## Exercise Flow

1. A aplicação chama `generateCountingExercise(skillId, difficultyLevel)`.
2. A tela recebe um `ExerciseSessionViewModel`, não o motor pedagógico.
3. Ao responder, `validateAnswer(exercise, userAnswer)` decide acerto e feedback.
4. `answerExercise` atualiza corações, estrelas, streak e sugestão de domínio.
5. `ProgressTracker` aplica a evolução da habilidade/trilha/global quando persistido.

## Learning Session Flow

O Bloco 3 adiciona `LearningSessionEngine` em `src/application/learning-session`.
Ele controla uma sessao curta jogavel sem depender de UI:

1. `startSession(trailId, skillId)` entra em uma ilha e cria o primeiro exercicio.
2. `getCurrentExercise()` expoe o exercicio atual para a camada visual.
3. `submitAnswer(userAnswer)` valida, atualiza acertos, erros, coracoes, estrelas e progresso.
4. A ilha completa quando a crianca responde 5 exercicios, acerta pelo menos 4 e ainda tem 1 coracao.
5. Se os coracoes acabam, o estado vira `FAILED_BUT_ENCOURAGED`, com mensagem de incentivo e nova tentativa permitida.
6. `completeIsland()` marca a habilidade como `MASTERED` e atualiza o mapa de ilhas.
7. `canMoveToNextIsland()` consulta o mapa/progresso para saber se a proxima ilha foi liberada.
8. `resetSession()` reinicia a ilha atual ou volta ao estado `NOT_STARTED`.

A tela `learning-session-test-screen` consome apenas `LearningSessionViewModel`.
Ela nao decide vitoria, erro, estrelas, coracoes ou desbloqueio.

## Local Persistence

O Bloco 4 adiciona persistencia local sem misturar armazenamento com pedagogia.

- `StudentProfile` fica em `src/domain/models/profile`.
- `StorageProvider` fica em `src/persistence/storage-provider.ts`.
- `InMemoryStorageProvider` guarda perfis em memoria.
- `FileStorageProvider` grava um arquivo JSON por `studentId`.
- `ProfileProgressService` cria, carrega, salva e atualiza perfis.

`LearningSessionEngine` nao salva diretamente. Ele apenas expoe o estado final da
sessao. Depois disso, uma camada de aplicacao chama
`ProfileProgressService.saveProgressAfterSession(profile, sessionState)`.

Ao abrir o app, o fluxo esperado e:

1. Escolher ou criar um `studentId`.
2. Chamar `ProfileProgressService.loadProfile(studentId)`.
3. Converter o perfil para `StudentProgress` com `createStudentProgressFromProfile`.
4. Criar `LearningSessionEngine` usando esse progresso.
5. Apos uma sessao completa, salvar o estado atualizado no perfil.

Para trocar armazenamento no futuro, implemente `StorageProvider` com Firebase,
Supabase, SQLite, AsyncStorage ou outro backend. `ProfileProgressService` e a
logica pedagogica nao precisam mudar, pois dependem apenas da interface.

O modelo ja permite multiplos perfis no mesmo aparelho: cada crianca usa seu
proprio `studentId`, seus desbloqueios, estrelas, mascote e ilhas concluidas.

## Initial App Flow

O Bloco 5 adiciona `AppFlowController` em `src/application/app-flow`.
Ele orquestra o fluxo inicial sem depender da interface:

1. `initializeApp()` carrega perfis salvos.
2. Sem perfis, o estado vira `NO_PROFILE`.
3. Com perfis, o estado vira `PROFILE_SELECTION`.
4. `createProfile(displayName)` cria um perfil e leva para `MASCOT_SELECTION`.
5. `selectProfile(studentId)` carrega um perfil existente e abre `TRAIL_MAP`.
6. `selectMascot(mascotId)` salva o mascote escolhido e abre o mapa.
7. `openTrailMap(trailId)` mostra o arquipelago da trilha.
8. `startIsland(skillId)` inicia `LearningSessionEngine` apenas se a ilha estiver liberada.
9. `returnToTrailMap()` salva progresso de sessao completa e atualiza o mapa.

ViewModels do fluxo ficam em `src/presentation/view-models/app-flow`:

- `ProfileSelectionViewModel`
- `MascotSelectionViewModel`
- `TrailMapViewModel`
- `AppShellViewModel`

Telas conceituais ficam em `src/ui/screens/app-flow`. Elas recebem ViewModels e
callbacks, sem conter regras de perfil, desbloqueio, mascote ou sessao.

Para trocar para React Native, Flutter ou Expo, substitua as telas conceituais
por componentes reais que consumam os mesmos ViewModels e chamem os metodos do
`AppFlowController`.

## Counting Exercises

Os cinco níveis iniciais ficam em `src/application/exercises/counting`:

- Nivel 1: objetos ate 5.
- Nivel 2: objetos ate 10.
- Nivel 3: comparacao de grupos.
- Nivel 4: sequencia numerica.
- Nivel 5: contagem regressiva.

## UI replacement

A interface gráfica deve depender de ViewModels e callbacks, não de regras pedagógicas.
Para trocar React Native por Flutter, web ou outro renderer, mantenha `domain`,
`application`, `pedagogy`, `progress`, `exercise-engine`, `presentation` e `theme`,
e substitua apenas `ui`.

## Asset Layer

Todos os personagens, fundos, ilhas, icones, estrelas, coracoes e animacoes sao
declarados em `src/assets/asset-config.ts`.

A regra central e:

- Logica pedagogica nunca conhece arquivos visuais.
- Tema conhece apenas ids semanticos de assets.
- UI consulta `AssetManager` para obter `ResolvedAsset`.
- Caminhos como `assets/icons/heart_full.png` ficam somente no `assetConfig`.

Para trocar uma capivara por outro personagem, ou mudar PNG por GIF animado,
altere a configuracao de assets sem mexer em `domain`, `pedagogy`,
`application` ou `presentation`.

## Adding exercise types

Novos tipos entram em `src/domain/models/exercise.ts` e seus geradores ficam em
`src/exercise-engine`. O registry permite plugar geradores sem alterar telas.
Para um modulo completo, crie uma pasta em `src/application/exercises`.

## Adding learning paths

Novas trilhas entram como `LearningPath` em `src/domain/fixtures` ou em um
repositorio real que implemente `LearningContentRepository`.

Para trilhas com novos tipos de exercicio:

1. Declare os tipos em `src/domain/models/exercise.ts`.
2. Crie um modulo em `src/application/exercises/<trail>`.
3. Exponha uma funcao como `generateAdditionExercise(skillId, difficultyLevel)`.
4. Ligue o modulo em `src/application/exercises/exercise-generator.ts`.
5. Adicione habilidades progressivas na trilha com prerequisitos claros.

## Addition Trail

O Bloco 8 adiciona a trilha `addition` sem alterar a arquitetura:

- `addition_join_groups`
- `addition_sum_to_5`
- `addition_sum_to_10`
- `addition_missing_addend`
- `addition_word_problem`

Adicao reaproveita `LearningSessionEngine`, `validateAnswer`, coracoes, estrelas,
progresso, mapa de ilhas, persistencia, assets e UI. A liberacao da trilha vem
dos prerequisitos em `LearningPath`: a primeira ilha de Adicao depende de dominio
em Contagem.

Futuras trilhas, como Subtracao e Fracoes, devem seguir o mesmo desenho: gerador
proprio em `application/exercises`, trilha declarada em `domain/fixtures` e UI
consumindo somente ViewModels.

## Subtraction Trail

O Bloco 9 adiciona a trilha `subtraction` seguindo o mesmo padrao:

- `subtraction_remove_objects`
- `subtraction_to_5`
- `subtraction_to_10`
- `subtraction_missing_part`
- `subtraction_word_problem`

Subtracao reaproveita `LearningSessionEngine`, `validateAnswer`, coracoes,
estrelas, progresso, mapa, persistencia, assets e UI. A primeira ilha depende de
habilidades iniciais dominadas em Contagem e Adicao. Nenhuma regra de subtracao
fica em componentes React Native; a UI apenas lista trilhas/ilhas via ViewModels
e envia respostas ao controlador.

Novas trilhas devem continuar isolando conteudo pedagogico em
`src/application/exercises/<trail>` e declarando liberacao em
`src/domain/fixtures/learning-paths.ts`.

## Mascots

Mascotes sao selecionados por `MascotManager`. O restante do sistema recebe apenas
`MascotProfile`, sem saber quais arquivos representam capivara, gato, cachorro,
dinossauro ou robo. A animacao visual correspondente e resolvida por `AssetManager`.

## Themes

Temas ficam em `src/theme/theme-config.ts`. Cores, tipografia, espacamento, icones
e ids semanticos de assets devem vir do tema, nunca de regras pedagogicas.

## Future animations

Animacoes futuras devem ficar na implementacao real de `ui`, por exemplo em
React Native Reanimated ou Lottie. Os estados necessarios devem continuar vindo
de ViewModels e modelos de aplicacao.

## Future adaptive system

O sistema adaptativo avançado deve evoluir em `src/pedagogy` e `src/progress`,
usando histórico de respostas, tempo por questão, erros recorrentes e nível de confiança.
Uma camada futura de IA pode consumir eventos anonimizados de tentativa e devolver
recomendacoes, mas nao deve ser chamada diretamente por componentes visuais.
