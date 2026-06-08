# Heitor Math Kids

Base inicial para um app mobile de matemática para crianças a partir de 7 anos.

Este primeiro bloco prioriza arquitetura limpa, separação de responsabilidades e
facilidade para trocar a interface gráfica no futuro.

## Project Structure

- `src/domain`: tipos centrais, níveis de domínio e trilhas de exemplo.
- `src/pedagogy`: regras pedagógicas, desbloqueio e recomendação de habilidades.
- `src/progress`: criação e atualização do progresso do aluno.
- `src/exercise-engine`: ponto de extensão para novos tipos de exercícios.
- `src/presentation`: ViewModels e portas usadas pelas telas.
- `src/ui`: tema, componentes reutilizáveis e modelos iniciais de tela.
- `docs`: notas de arquitetura e decisões do projeto.

## Mastery Levels

O domínio da criança é representado em inglês no código:

- `unknown`: desconhecido.
- `started`: iniciado.
- `practicing`: praticando.
- `confident`: confiante.
- `mastered`: dominado.

## Development

Quando Node.js estiver disponível:

```bash
npm install
npm run typecheck
```

## Next Blocks

Os próximos blocos podem adicionar persistência, telas reais em React Native/Expo,
geradores de exercícios completos e uma recomendação adaptativa mais rica.
