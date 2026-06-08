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
        id: "addition-join-groups",
        name: "Join two groups",
        description: "Junta dois grupos de objetos e conta o total.",
        prerequisites: ["counting-objects-to-10"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["addition_join_groups"]
      },
      {
        id: "addition-sums-to-5",
        name: "Sums to 5",
        description: "Resolve somas simples com resultado até 5.",
        prerequisites: ["addition-join-groups"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["addition_sum_to_5"]
      },
      {
        id: "addition-sums-to-10",
        name: "Sums to 10",
        description: "Resolve somas com resultado até 10.",
        prerequisites: ["addition-sums-to-5", "counting-sequence-to-20"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["addition_sum_to_10"]
      },
      {
        id: "addition-missing-addend",
        name: "Complete the sum",
        description: "Descobre o número que falta em uma soma simples.",
        prerequisites: ["addition-sums-to-10"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["addition_missing_addend"]
      },
      {
        id: "addition-word-problems",
        name: "Short addition stories",
        description: "Resolve pequenos problemas textuais de adição.",
        prerequisites: ["addition-missing-addend"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["addition_word_problem"]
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
        id: "subtraction-remove-objects",
        name: "Remove objects",
        description: "Retira objetos de um grupo e conta o que sobrou.",
        prerequisites: ["counting-objects-to-10", "addition-sums-to-5"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["subtraction_remove_objects"]
      },
      {
        id: "subtraction-to-5",
        name: "Subtract to 5",
        description: "Resolve subtrações simples com números até 5.",
        prerequisites: ["subtraction-remove-objects"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["subtraction_to_5"]
      },
      {
        id: "subtraction-to-10",
        name: "Subtract to 10",
        description: "Resolve subtrações com números até 10.",
        prerequisites: ["subtraction-to-5", "addition-sums-to-10"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["subtraction_to_10"]
      },
      {
        id: "subtraction-missing-part",
        name: "Complete the subtraction",
        description: "Descobre quanto foi retirado em uma subtração simples.",
        prerequisites: ["subtraction-to-10"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["subtraction_missing_part"]
      },
      {
        id: "subtraction-word-problems",
        name: "Short subtraction stories",
        description: "Resolve pequenos problemas textuais de subtração.",
        prerequisites: ["subtraction-missing-part"],
        masteryLevel: "UNKNOWN",
        exerciseTypes: ["subtraction_word_problem"]
      }
    ]
  }
];
