# Architecture - Block 1

Este bloco cria uma base modular para um app mobile de matemática infantil.

## Layers

- `domain`: modelos centrais e dados de exemplo.
- `pedagogy`: regras de trilhas, liberação de habilidades e recomendação inicial.
- `progress`: leitura e atualização do progresso do aluno.
- `exercise-engine`: registro e criação de exercícios por tipo.
- `presentation`: ViewModels e portas usadas por telas.
- `ui`: tema, componentes reutilizáveis e modelos de tela substituíveis.

## UI replacement

A interface gráfica deve depender de ViewModels e callbacks, não de regras pedagógicas.
Para trocar React Native por Flutter, web ou outro renderer, mantenha `domain`,
`pedagogy`, `progress`, `exercise-engine` e `presentation`, e substitua apenas `ui`.

## Adding exercise types

Novos tipos entram em `src/domain/models/exercise.ts` e seus geradores ficam em
`src/exercise-engine`. O registry permite plugar geradores sem alterar telas.

## Future adaptive system

O sistema adaptativo avançado deve evoluir em `src/pedagogy` e `src/progress`,
usando histórico de respostas, tempo por questão, erros recorrentes e nível de confiança.
