import type { LearningPath } from "../models/learning-path";

export const sampleLearningPaths: LearningPath[] = [
  {
    id: "counting",
    name: "Counting",
    description: "Primeiros passos com quantidade, ordem e leitura de números.",
    suggestedAgeRange: { min: 7, max: 8 },
    skills: [
      {
        id: "counting-objects-to-10",
        name: "Count objects to 10",
        description: "Conta conjuntos pequenos usando apoio visual.",
        prerequisites: [],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["count_objects", "count_objects_to_10"]
      },
      {
        id: "counting-sequence-to-20",
        name: "Number sequence to 20",
        description: "Reconhece a ordem dos números até 20.",
        prerequisites: ["counting-objects-to-10"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["number_sequence", "countdown_sequence"]
      }
    ]
  },
  {
    id: "addition",
    name: "Addition",
    description: "Composição de quantidades e primeiras somas.",
    suggestedAgeRange: { min: 7, max: 9 },
    skills: [
      {
        id: "addition-with-objects",
        name: "Add with objects",
        description: "Resolve somas simples juntando grupos visuais.",
        prerequisites: ["counting-objects-to-10"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["addition_visual"]
      },
      {
        id: "addition-sentences-to-10",
        name: "Addition sentences to 10",
        description: "Relaciona a soma visual com sentenças numéricas.",
        prerequisites: ["addition-with-objects"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["addition_visual", "addition_sentence"]
      }
    ]
  },
  {
    id: "subtraction",
    name: "Subtraction",
    description: "Retirada, diferença e primeiras subtrações.",
    suggestedAgeRange: { min: 7, max: 9 },
    skills: [
      {
        id: "subtraction-with-objects",
        name: "Subtract with objects",
        description: "Resolve subtrações simples removendo itens de um grupo.",
        prerequisites: ["counting-objects-to-10"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["subtraction_visual"]
      },
      {
        id: "subtraction-sentences-to-10",
        name: "Subtraction sentences to 10",
        description: "Relaciona a retirada visual com sentenças numéricas.",
        prerequisites: ["subtraction-with-objects"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["subtraction_visual", "subtraction_sentence"]
      }
    ]
  }
];
