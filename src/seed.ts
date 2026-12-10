// Seed real do protótipo (getState) — cargas reais de 07/12, 09/12 e 10/12/2026.
// A sessão de teste 'Dia 1' (09/12, 2 séries) foi excluída do seed.
// Nenhuma carga foi inventada; valores null = sem carga registrada no plano.
export const SEED = {
  "muscleGroups": [
    "Peito",
    "Costas",
    "Ombros",
    "Trapézio",
    "Bíceps",
    "Tríceps",
    "Antebraços",
    "Quadríceps",
    "Posteriores",
    "Glúteos",
    "Panturrilha",
    "Lombar",
    "Abdômen"
  ],
  "catalog": [
    {
      "name": "Abdominal crunch",
      "muscleGroup": "Abdômen",
      "kind": "isolation",
      "restSeconds": 45
    },
    {
      "name": "Abdominal inclinado",
      "muscleGroup": "Abdômen",
      "kind": "isolation",
      "restSeconds": 45
    },
    {
      "name": "Abdominal infra",
      "muscleGroup": "Abdômen",
      "kind": "isolation",
      "restSeconds": 45
    },
    {
      "name": "Abdominal na polia",
      "muscleGroup": "Abdômen",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Abdutor",
      "muscleGroup": "Glúteos",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Adutor",
      "muscleGroup": "Glúteos",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Afundo com halteres",
      "muscleGroup": "Quadríceps",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Agachamento búlgaro",
      "muscleGroup": "Quadríceps",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Agachamento hack",
      "muscleGroup": "Quadríceps",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Agachamento livre",
      "muscleGroup": "Quadríceps",
      "kind": "compound",
      "restSeconds": 180
    },
    {
      "name": "Agachamento no Smith",
      "muscleGroup": "Quadríceps",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Agachamento sumô",
      "muscleGroup": "Glúteos",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Barra fixa",
      "muscleGroup": "Costas",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Bom dia (good morning)",
      "muscleGroup": "Posteriores",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Coice na polia",
      "muscleGroup": "Glúteos",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Crucifixo com halteres",
      "muscleGroup": "Peito",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Crucifixo inverso",
      "muscleGroup": "Ombros",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Crucifixo na polia",
      "muscleGroup": "Peito",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Desenvolvimento com barra",
      "muscleGroup": "Ombros",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Desenvolvimento com halteres",
      "muscleGroup": "Ombros",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Desenvolvimento máquina",
      "muscleGroup": "Ombros",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Elevação de pernas",
      "muscleGroup": "Abdômen",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Elevação frontal",
      "muscleGroup": "Ombros",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Elevação lateral",
      "muscleGroup": "Ombros",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Elevação lateral na polia",
      "muscleGroup": "Ombros",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Elevação pélvica com barra",
      "muscleGroup": "Glúteos",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Encolhimento com barra",
      "muscleGroup": "Trapézio",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Encolhimento com halteres",
      "muscleGroup": "Trapézio",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Extensão de pernas",
      "muscleGroup": "Quadríceps",
      "kind": "isolation",
      "restSeconds": 90
    },
    {
      "name": "Face pull",
      "muscleGroup": "Ombros",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Flexão de braços",
      "muscleGroup": "Peito",
      "kind": "compound",
      "restSeconds": 90
    },
    {
      "name": "Flexão de pernas",
      "muscleGroup": "Posteriores",
      "kind": "isolation",
      "restSeconds": 90
    },
    {
      "name": "Flexão de pernas em pé",
      "muscleGroup": "Posteriores",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Hiperextensão lombar",
      "muscleGroup": "Lombar",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Leg press",
      "muscleGroup": "Quadríceps",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Levantamento terra",
      "muscleGroup": "Costas",
      "kind": "compound",
      "restSeconds": 180
    },
    {
      "name": "Levantamento terra romeno",
      "muscleGroup": "Posteriores",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Mergulho nas paralelas",
      "muscleGroup": "Tríceps",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Panturrilha em pé",
      "muscleGroup": "Panturrilha",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Panturrilha no Smith",
      "muscleGroup": "Panturrilha",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Panturrilha no leg press",
      "muscleGroup": "Panturrilha",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Panturrilha sentado",
      "muscleGroup": "Panturrilha",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Prancha",
      "muscleGroup": "Abdômen",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Pulldown",
      "muscleGroup": "Costas",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Pullover na polia",
      "muscleGroup": "Costas",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Puxada alta de tríceps",
      "muscleGroup": "Tríceps",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Puxada frontal",
      "muscleGroup": "Costas",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Puxada supinada",
      "muscleGroup": "Costas",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Remada barra T",
      "muscleGroup": "Costas",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Remada com apoio no peito",
      "muscleGroup": "Costas",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Remada curvada com barra",
      "muscleGroup": "Costas",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Remada sentada na polia",
      "muscleGroup": "Costas",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Remada unilateral com halter",
      "muscleGroup": "Costas",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Rosca 21",
      "muscleGroup": "Bíceps",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Rosca Scott",
      "muscleGroup": "Bíceps",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Rosca alternada com halteres",
      "muscleGroup": "Bíceps",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Rosca concentrada",
      "muscleGroup": "Bíceps",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Rosca de punho",
      "muscleGroup": "Antebraços",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Rosca direta com barra",
      "muscleGroup": "Bíceps",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Rosca direta na polia",
      "muscleGroup": "Bíceps",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Rosca inclinada com halteres",
      "muscleGroup": "Bíceps",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Rosca inversa",
      "muscleGroup": "Antebraços",
      "kind": "isolation",
      "restSeconds": 60
    },
    {
      "name": "Rosca martelo",
      "muscleGroup": "Bíceps",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Rosca na polia com corda",
      "muscleGroup": "Bíceps",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Stiff",
      "muscleGroup": "Posteriores",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Supino declinado",
      "muscleGroup": "Peito",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Supino fechado",
      "muscleGroup": "Tríceps",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Supino inclinado com barra",
      "muscleGroup": "Peito",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Supino inclinado com halteres",
      "muscleGroup": "Peito",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Supino máquina",
      "muscleGroup": "Peito",
      "kind": "compound",
      "restSeconds": 120
    },
    {
      "name": "Supino reto com barra",
      "muscleGroup": "Peito",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Supino reto com halteres",
      "muscleGroup": "Peito",
      "kind": "compound",
      "restSeconds": 150
    },
    {
      "name": "Tríceps acima da cabeça na polia",
      "muscleGroup": "Tríceps",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Tríceps francês com halter",
      "muscleGroup": "Tríceps",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Tríceps na corda",
      "muscleGroup": "Tríceps",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Tríceps testa",
      "muscleGroup": "Tríceps",
      "kind": "isolation",
      "restSeconds": 75
    },
    {
      "name": "Voador (peck deck)",
      "muscleGroup": "Peito",
      "kind": "isolation",
      "restSeconds": 75
    }
  ],
  "programs": [
    {
      "id": 5,
      "name": "Upper/Lower"
    },
    {
      "id": 3,
      "name": "Programa de Hipertrofia"
    },
    {
      "id": 4,
      "name": "Fullbody — 3 dias"
    }
  ],
  "routines": [
    {
      "id": 14,
      "name": "Upper A",
      "programId": 5,
      "slug": "upper-a",
      "weekdayLabel": "Segunda",
      "focus": "Prioridade: bíceps",
      "items": [
        {
          "exerciseName": "Supino inclinado com halteres",
          "muscleGroup": "Peito",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 8,
              "weightKg": 34,
              "bodyweight": false
            },
            {
              "reps": 6,
              "weightKg": 34,
              "bodyweight": false
            },
            {
              "reps": 6,
              "weightKg": 34,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Remada com apoio no peito",
          "muscleGroup": "Costas",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 8,
              "weightKg": 66,
              "bodyweight": false
            },
            {
              "reps": 8,
              "weightKg": 66,
              "bodyweight": false
            },
            {
              "reps": 8,
              "weightKg": 66,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Supino máquina",
          "muscleGroup": "Peito",
          "kind": "compound",
          "restSeconds": 120,
          "sets": [
            {
              "reps": 6,
              "weightKg": 93,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": 79,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Puxada frontal",
          "muscleGroup": "Costas",
          "kind": "compound",
          "restSeconds": 120,
          "sets": [
            {
              "reps": 7,
              "weightKg": 50,
              "bodyweight": false
            },
            {
              "reps": 11,
              "weightKg": 50,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Rosca inclinada com halteres",
          "muscleGroup": "Bíceps",
          "kind": "isolation",
          "restSeconds": 75,
          "sets": [
            {
              "reps": 8,
              "weightKg": 12,
              "bodyweight": false
            },
            {
              "reps": 8,
              "weightKg": 12,
              "bodyweight": false
            },
            {
              "reps": 7,
              "weightKg": 12,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Rosca Scott",
          "muscleGroup": "Bíceps",
          "kind": "isolation",
          "restSeconds": 75,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Elevação lateral",
          "muscleGroup": "Ombros",
          "kind": "isolation",
          "restSeconds": 60,
          "sets": [
            {
              "reps": 9,
              "weightKg": 16,
              "bodyweight": false
            },
            {
              "reps": 10,
              "weightKg": 16,
              "bodyweight": false
            }
          ]
        }
      ]
    },
    {
      "id": 15,
      "name": "Lower A",
      "programId": 5,
      "slug": "lower-a",
      "weekdayLabel": "Terça",
      "focus": "Quadríceps",
      "items": [
        {
          "exerciseName": "Agachamento livre",
          "muscleGroup": "Quadríceps",
          "kind": "compound",
          "restSeconds": 180,
          "sets": [
            {
              "reps": 10,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 10,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 10,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Leg press",
          "muscleGroup": "Quadríceps",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Flexão de pernas",
          "muscleGroup": "Posteriores",
          "kind": "isolation",
          "restSeconds": 90,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Extensão de pernas",
          "muscleGroup": "Quadríceps",
          "kind": "isolation",
          "restSeconds": 90,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Panturrilha em pé",
          "muscleGroup": "Panturrilha",
          "kind": "isolation",
          "restSeconds": 60,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        }
      ]
    },
    {
      "id": 16,
      "name": "Upper B",
      "programId": 5,
      "slug": "upper-b",
      "weekdayLabel": "Quinta",
      "focus": "Prioridade: braços",
      "items": [
        {
          "exerciseName": "Supino reto com barra",
          "muscleGroup": "Peito",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": 20,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": 20,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Remada barra T",
          "muscleGroup": "Costas",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Pulldown",
          "muscleGroup": "Costas",
          "kind": "compound",
          "restSeconds": 120,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Crucifixo inverso",
          "muscleGroup": "Ombros",
          "kind": "isolation",
          "restSeconds": 60,
          "sets": [
            {
              "reps": 20,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 20,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Rosca direta na polia",
          "muscleGroup": "Bíceps",
          "kind": "isolation",
          "restSeconds": 75,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Rosca martelo",
          "muscleGroup": "Bíceps",
          "kind": "isolation",
          "restSeconds": 75,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Tríceps acima da cabeça na polia",
          "muscleGroup": "Tríceps",
          "kind": "isolation",
          "restSeconds": 75,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Elevação lateral",
          "muscleGroup": "Ombros",
          "kind": "isolation",
          "restSeconds": 60,
          "sets": [
            {
              "reps": 9,
              "weightKg": 16,
              "bodyweight": false
            },
            {
              "reps": 10,
              "weightKg": 16,
              "bodyweight": false
            }
          ]
        }
      ]
    },
    {
      "id": 17,
      "name": "Lower B",
      "programId": 5,
      "slug": "lower-b",
      "weekdayLabel": "Sexta",
      "focus": "Posteriores e glúteos",
      "items": [
        {
          "exerciseName": "Stiff",
          "muscleGroup": "Posteriores",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 10,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 10,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 10,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Leg press",
          "muscleGroup": "Quadríceps",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Flexão de pernas",
          "muscleGroup": "Posteriores",
          "kind": "isolation",
          "restSeconds": 90,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Extensão de pernas",
          "muscleGroup": "Quadríceps",
          "kind": "isolation",
          "restSeconds": 90,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Abdutor",
          "muscleGroup": "Glúteos",
          "kind": "isolation",
          "restSeconds": 60,
          "sets": [
            {
              "reps": 20,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 20,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Panturrilha sentado",
          "muscleGroup": "Panturrilha",
          "kind": "isolation",
          "restSeconds": 60,
          "sets": [
            {
              "reps": 20,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 20,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 20,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        }
      ]
    },
    {
      "id": 8,
      "name": "Treino Fullbody A",
      "programId": 3,
      "slug": "treino-fullbody-a-1796721139389-0",
      "weekdayLabel": "Segunda",
      "focus": "Quadríceps, peito, costas e ombros",
      "items": [
        {
          "exerciseName": "Agachamento livre",
          "muscleGroup": "Quadríceps",
          "kind": "compound",
          "restSeconds": 180,
          "sets": [
            {
              "reps": 10,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 10,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 10,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 10,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Supino reto com barra",
          "muscleGroup": "Peito",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 10,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 10,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 10,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Remada curvada com barra",
          "muscleGroup": "Costas",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Levantamento terra romeno",
          "muscleGroup": "Posteriores",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Desenvolvimento com halteres",
          "muscleGroup": "Ombros",
          "kind": "compound",
          "restSeconds": 120,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Rosca direta com barra",
          "muscleGroup": "Bíceps",
          "kind": "isolation",
          "restSeconds": 75,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Tríceps na corda",
          "muscleGroup": "Tríceps",
          "kind": "isolation",
          "restSeconds": 75,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        }
      ]
    },
    {
      "id": 9,
      "name": "Treino Fullbody B",
      "programId": 3,
      "slug": "treino-fullbody-b-1796721139389-1",
      "weekdayLabel": "Quarta",
      "focus": "Glúteos, costas, peito e abdômen",
      "items": [
        {
          "exerciseName": "Leg press",
          "muscleGroup": "Quadríceps",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Supino inclinado com halteres",
          "muscleGroup": "Peito",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Puxada frontal",
          "muscleGroup": "Costas",
          "kind": "compound",
          "restSeconds": 120,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Stiff",
          "muscleGroup": "Posteriores",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Elevação pélvica com barra",
          "muscleGroup": "Glúteos",
          "kind": "compound",
          "restSeconds": 120,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Elevação lateral",
          "muscleGroup": "Ombros",
          "kind": "isolation",
          "restSeconds": 60,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Abdominal na polia",
          "muscleGroup": "Abdômen",
          "kind": "isolation",
          "restSeconds": 60,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        }
      ]
    },
    {
      "id": 10,
      "name": "Treino Fullbody C",
      "programId": 3,
      "slug": "treino-fullbody-c-1796721139389-2",
      "weekdayLabel": "Sexta",
      "focus": "Quadríceps, ombros, posteriores e panturrilha",
      "items": [
        {
          "exerciseName": "Agachamento hack",
          "muscleGroup": "Quadríceps",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Supino reto com halteres",
          "muscleGroup": "Peito",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Remada unilateral com halter",
          "muscleGroup": "Costas",
          "kind": "compound",
          "restSeconds": 120,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Desenvolvimento com barra",
          "muscleGroup": "Ombros",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Afundo com halteres",
          "muscleGroup": "Quadríceps",
          "kind": "compound",
          "restSeconds": 120,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Flexão de pernas",
          "muscleGroup": "Posteriores",
          "kind": "isolation",
          "restSeconds": 90,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Panturrilha em pé",
          "muscleGroup": "Panturrilha",
          "kind": "isolation",
          "restSeconds": 60,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        }
      ]
    },
    {
      "id": 11,
      "name": "Dia 1",
      "programId": 4,
      "slug": "modelo-fullbody-3-1796866418676-0",
      "weekdayLabel": "Segunda",
      "focus": "Corpo todo",
      "items": [
        {
          "exerciseName": "Supino reto com barra",
          "muscleGroup": "Peito",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Puxada frontal",
          "muscleGroup": "Costas",
          "kind": "compound",
          "restSeconds": 120,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Desenvolvimento com barra",
          "muscleGroup": "Ombros",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Rosca alternada com halteres",
          "muscleGroup": "Bíceps",
          "kind": "isolation",
          "restSeconds": 75,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Tríceps na corda",
          "muscleGroup": "Tríceps",
          "kind": "isolation",
          "restSeconds": 75,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Agachamento livre",
          "muscleGroup": "Quadríceps",
          "kind": "compound",
          "restSeconds": 180,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Abdominal inclinado",
          "muscleGroup": "Abdômen",
          "kind": "isolation",
          "restSeconds": 45,
          "sets": [
            {
              "reps": 20,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 20,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 20,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 20,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        }
      ]
    },
    {
      "id": 12,
      "name": "Dia 2",
      "programId": 4,
      "slug": "modelo-fullbody-3-1796866418676-1",
      "weekdayLabel": "Quarta",
      "focus": "Corpo todo",
      "items": [
        {
          "exerciseName": "Remada curvada com barra",
          "muscleGroup": "Costas",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Supino inclinado com halteres",
          "muscleGroup": "Peito",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Leg press",
          "muscleGroup": "Quadríceps",
          "kind": "compound",
          "restSeconds": 150,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Flexão de pernas",
          "muscleGroup": "Posteriores",
          "kind": "isolation",
          "restSeconds": 90,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Elevação lateral",
          "muscleGroup": "Ombros",
          "kind": "isolation",
          "restSeconds": 60,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Rosca direta com barra",
          "muscleGroup": "Bíceps",
          "kind": "isolation",
          "restSeconds": 75,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Panturrilha em pé",
          "muscleGroup": "Panturrilha",
          "kind": "isolation",
          "restSeconds": 60,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        }
      ]
    },
    {
      "id": 13,
      "name": "Dia 3",
      "programId": 4,
      "slug": "modelo-fullbody-3-1796866418676-2",
      "weekdayLabel": "Sexta",
      "focus": "Corpo todo",
      "items": [
        {
          "exerciseName": "Levantamento terra",
          "muscleGroup": "Costas",
          "kind": "compound",
          "restSeconds": 180,
          "sets": [
            {
              "reps": 8,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 8,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 8,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Puxada supinada",
          "muscleGroup": "Costas",
          "kind": "compound",
          "restSeconds": 120,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Desenvolvimento com halteres",
          "muscleGroup": "Ombros",
          "kind": "compound",
          "restSeconds": 120,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Crucifixo com halteres",
          "muscleGroup": "Peito",
          "kind": "isolation",
          "restSeconds": 75,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Tríceps testa",
          "muscleGroup": "Tríceps",
          "kind": "isolation",
          "restSeconds": 75,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Agachamento búlgaro",
          "muscleGroup": "Quadríceps",
          "kind": "compound",
          "restSeconds": 120,
          "sets": [
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 12,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        },
        {
          "exerciseName": "Abdominal infra",
          "muscleGroup": "Abdômen",
          "kind": "isolation",
          "restSeconds": 45,
          "sets": [
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            },
            {
              "reps": 15,
              "weightKg": null,
              "bodyweight": false
            }
          ]
        }
      ]
    }
  ],
  "templates": [
    {
      "id": "fullbody-3",
      "name": "Fullbody — 3 dias",
      "routines": [
        {
          "exercises": [
            "Supino reto com barra",
            "Puxada frontal",
            "Desenvolvimento com barra",
            "Rosca alternada com halteres",
            "Tríceps na corda",
            "Agachamento livre",
            "Abdominal inclinado"
          ],
          "focus": "Corpo todo",
          "name": "Dia 1",
          "weekdayLabel": "Segunda"
        },
        {
          "exercises": [
            "Remada curvada com barra",
            "Supino inclinado com halteres",
            "Leg press",
            "Flexão de pernas",
            "Elevação lateral",
            "Rosca direta com barra",
            "Panturrilha em pé"
          ],
          "focus": "Corpo todo",
          "name": "Dia 2",
          "weekdayLabel": "Quarta"
        },
        {
          "exercises": [
            "Levantamento terra",
            "Puxada supinada",
            "Desenvolvimento com halteres",
            "Crucifixo com halteres",
            "Tríceps testa",
            "Agachamento búlgaro",
            "Abdominal infra"
          ],
          "focus": "Corpo todo",
          "name": "Dia 3",
          "weekdayLabel": "Sexta"
        }
      ],
      "sessionsPerWeek": 3,
      "tagline": "Ganho de volume · corpo todo em cada sessão"
    },
    {
      "id": "split-3",
      "name": "Split — 3 dias",
      "routines": [
        {
          "exercises": [
            "Supino reto com barra",
            "Supino inclinado com halteres",
            "Desenvolvimento com halteres",
            "Elevação lateral",
            "Tríceps na corda"
          ],
          "focus": "Peito, ombros e tríceps",
          "name": "Empurrar",
          "weekdayLabel": "Segunda"
        },
        {
          "exercises": [
            "Remada curvada com barra",
            "Puxada frontal",
            "Face pull",
            "Rosca direta com barra",
            "Rosca martelo"
          ],
          "focus": "Costas e bíceps",
          "name": "Puxar",
          "weekdayLabel": "Quarta"
        },
        {
          "exercises": [
            "Agachamento livre",
            "Leg press",
            "Flexão de pernas",
            "Extensão de pernas",
            "Panturrilha em pé"
          ],
          "focus": "Quadríceps, posteriores e panturrilha",
          "name": "Pernas",
          "weekdayLabel": "Sexta"
        }
      ],
      "sessionsPerWeek": 3,
      "tagline": "Empurrar, puxar e pernas · um grupo por dia"
    },
    {
      "id": "split-4",
      "name": "Split — 4 dias",
      "routines": [
        {
          "exercises": [
            "Supino reto com barra",
            "Remada com apoio no peito",
            "Desenvolvimento máquina",
            "Puxada frontal",
            "Rosca alternada com halteres",
            "Tríceps testa"
          ],
          "focus": "Peito, costas e ombros",
          "name": "Upper 1",
          "weekdayLabel": "Segunda"
        },
        {
          "exercises": [
            "Agachamento livre",
            "Leg press",
            "Flexão de pernas",
            "Panturrilha em pé"
          ],
          "focus": "Quadríceps",
          "name": "Lower 1",
          "weekdayLabel": "Terça"
        },
        {
          "exercises": [
            "Supino inclinado com barra",
            "Remada barra T",
            "Elevação lateral",
            "Pulldown",
            "Rosca Scott",
            "Puxada alta de tríceps"
          ],
          "focus": "Costas, ombros e braços",
          "name": "Upper 2",
          "weekdayLabel": "Quinta"
        },
        {
          "exercises": [
            "Stiff",
            "Agachamento hack",
            "Extensão de pernas",
            "Abdutor",
            "Panturrilha sentado"
          ],
          "focus": "Posteriores e glúteos",
          "name": "Lower 2",
          "weekdayLabel": "Sexta"
        }
      ],
      "sessionsPerWeek": 4,
      "tagline": "Upper/Lower genérico · superiores e inferiores alternados"
    },
    {
      "id": "cardio",
      "name": "Cardio — perda de peso",
      "routines": [
        {
          "exercises": [
            "Agachamento livre",
            "Flexão de braços",
            "Remada sentada na polia",
            "Abdominal crunch",
            "Elevação de pernas"
          ],
          "focus": "Corpo todo, ritmo alto",
          "name": "Circuito A",
          "weekdayLabel": "Segunda"
        },
        {
          "exercises": [
            "Afundo com halteres",
            "Remada unilateral com halter",
            "Agachamento sumô",
            "Abdominal inclinado",
            "Panturrilha em pé"
          ],
          "focus": "Pernas e costas, ritmo alto",
          "name": "Circuito B",
          "weekdayLabel": "Quarta"
        },
        {
          "exercises": [
            "Leg press",
            "Puxada frontal",
            "Mergulho nas paralelas",
            "Abdominal infra",
            "Prancha"
          ],
          "focus": "Corpo todo, ritmo alto",
          "name": "Circuito C",
          "weekdayLabel": "Sexta"
        }
      ],
      "sessionsPerWeek": 3,
      "tagline": "Circuitos com reps altas e descanso curto"
    },
    {
      "id": "peso-corporal",
      "name": "Peso corporal",
      "routines": [
        {
          "exercises": [
            "Flexão de braços",
            "Barra fixa",
            "Mergulho nas paralelas",
            "Abdominal crunch"
          ],
          "focus": "Superiores com peso do corpo",
          "name": "Treino A",
          "weekdayLabel": "Segunda"
        },
        {
          "exercises": [
            "Agachamento sumô",
            "Agachamento búlgaro",
            "Elevação de pernas",
            "Panturrilha em pé",
            "Prancha"
          ],
          "focus": "Pernas e abdômen com peso do corpo",
          "name": "Treino B",
          "weekdayLabel": "Quinta"
        }
      ],
      "sessionsPerWeek": 2,
      "tagline": "Manutenção sem equipamento · séries em PC"
    }
  ],
  "sessions": [
    {
      "id": 6,
      "date": "2026-12-10",
      "routineName": "Upper B",
      "sets": [
        {
          "exerciseName": "Supino reto com barra",
          "reps": 12,
          "weightKg": 20,
          "bodyweight": false
        },
        {
          "exerciseName": "Supino reto com barra",
          "reps": 12,
          "weightKg": 20,
          "bodyweight": false
        },
        {
          "exerciseName": "Remada barra T",
          "reps": 8,
          "weightKg": 60,
          "bodyweight": false
        },
        {
          "exerciseName": "Remada barra T",
          "reps": 8,
          "weightKg": 60,
          "bodyweight": false
        },
        {
          "exerciseName": "Remada barra T",
          "reps": 8,
          "weightKg": 40,
          "bodyweight": false
        },
        {
          "exerciseName": "Pulldown",
          "reps": 11,
          "weightKg": 59,
          "bodyweight": false
        },
        {
          "exerciseName": "Pulldown",
          "reps": 12,
          "weightKg": 9,
          "bodyweight": false
        },
        {
          "exerciseName": "Crucifixo inverso",
          "reps": 12,
          "weightKg": 79,
          "bodyweight": false
        },
        {
          "exerciseName": "Crucifixo inverso",
          "reps": 20,
          "weightKg": 0,
          "bodyweight": false
        },
        {
          "exerciseName": "Rosca direta na polia",
          "reps": 12,
          "weightKg": 30,
          "bodyweight": false
        },
        {
          "exerciseName": "Rosca direta na polia",
          "reps": 12,
          "weightKg": 30,
          "bodyweight": false
        },
        {
          "exerciseName": "Rosca direta na polia",
          "reps": 12,
          "weightKg": 30,
          "bodyweight": false
        },
        {
          "exerciseName": "Rosca martelo",
          "reps": 12,
          "weightKg": 16,
          "bodyweight": false
        },
        {
          "exerciseName": "Rosca martelo",
          "reps": 14,
          "weightKg": 18,
          "bodyweight": false
        },
        {
          "exerciseName": "Tríceps acima da cabeça na polia",
          "reps": 15,
          "weightKg": 59,
          "bodyweight": false
        },
        {
          "exerciseName": "Tríceps acima da cabeça na polia",
          "reps": 8,
          "weightKg": 66,
          "bodyweight": false
        },
        {
          "exerciseName": "Elevação lateral",
          "reps": 10,
          "weightKg": 16,
          "bodyweight": false
        },
        {
          "exerciseName": "Elevação lateral",
          "reps": 11,
          "weightKg": 16,
          "bodyweight": false
        }
      ]
    },
    {
      "id": 5,
      "date": "2026-12-09",
      "routineName": "Upper A",
      "sets": [
        {
          "exerciseName": "Supino inclinado com halteres",
          "reps": 8,
          "weightKg": 34,
          "bodyweight": false
        },
        {
          "exerciseName": "Supino inclinado com halteres",
          "reps": 6,
          "weightKg": 34,
          "bodyweight": false
        },
        {
          "exerciseName": "Supino inclinado com halteres",
          "reps": 6,
          "weightKg": 34,
          "bodyweight": false
        },
        {
          "exerciseName": "Remada com apoio no peito",
          "reps": 8,
          "weightKg": 66,
          "bodyweight": false
        },
        {
          "exerciseName": "Remada com apoio no peito",
          "reps": 8,
          "weightKg": 66,
          "bodyweight": false
        },
        {
          "exerciseName": "Remada com apoio no peito",
          "reps": 8,
          "weightKg": 66,
          "bodyweight": false
        },
        {
          "exerciseName": "Supino máquina",
          "reps": 6,
          "weightKg": 93,
          "bodyweight": false
        },
        {
          "exerciseName": "Supino máquina",
          "reps": 12,
          "weightKg": 79,
          "bodyweight": false
        },
        {
          "exerciseName": "Puxada frontal",
          "reps": 7,
          "weightKg": 50,
          "bodyweight": false
        },
        {
          "exerciseName": "Puxada frontal",
          "reps": 11,
          "weightKg": 50,
          "bodyweight": false
        },
        {
          "exerciseName": "Rosca inclinada com halteres",
          "reps": 8,
          "weightKg": 12,
          "bodyweight": false
        },
        {
          "exerciseName": "Rosca inclinada com halteres",
          "reps": 8,
          "weightKg": 12,
          "bodyweight": false
        },
        {
          "exerciseName": "Rosca inclinada com halteres",
          "reps": 7,
          "weightKg": 12,
          "bodyweight": false
        },
        {
          "exerciseName": "Rosca Scott",
          "reps": 12,
          "weightKg": 0,
          "bodyweight": false
        },
        {
          "exerciseName": "Rosca Scott",
          "reps": 12,
          "weightKg": 0,
          "bodyweight": false
        },
        {
          "exerciseName": "Elevação lateral",
          "reps": 9,
          "weightKg": 16,
          "bodyweight": false
        },
        {
          "exerciseName": "Elevação lateral",
          "reps": 10,
          "weightKg": 16,
          "bodyweight": false
        }
      ]
    },
    {
      "id": 1,
      "date": "2026-12-07",
      "routineName": "Upper A",
      "sets": [
        {
          "exerciseName": "Supino inclinado com halteres",
          "reps": 8,
          "weightKg": 34,
          "bodyweight": false
        },
        {
          "exerciseName": "Supino inclinado com halteres",
          "reps": 6,
          "weightKg": 34,
          "bodyweight": false
        },
        {
          "exerciseName": "Supino inclinado com halteres",
          "reps": 6,
          "weightKg": 34,
          "bodyweight": false
        },
        {
          "exerciseName": "Supino inclinado com halteres",
          "reps": 12,
          "weightKg": 20,
          "bodyweight": false
        },
        {
          "exerciseName": "Supino inclinado com halteres",
          "reps": 12,
          "weightKg": 12,
          "bodyweight": false
        },
        {
          "exerciseName": "Puxada frontal",
          "reps": 7,
          "weightKg": 50,
          "bodyweight": false
        },
        {
          "exerciseName": "Puxada frontal",
          "reps": 11,
          "weightKg": 50,
          "bodyweight": false
        },
        {
          "exerciseName": "Puxada frontal",
          "reps": 10,
          "weightKg": 50,
          "bodyweight": false
        },
        {
          "exerciseName": "Supino máquina",
          "reps": 6,
          "weightKg": 93,
          "bodyweight": false
        },
        {
          "exerciseName": "Supino máquina",
          "reps": 12,
          "weightKg": 79,
          "bodyweight": false
        },
        {
          "exerciseName": "Remada com apoio no peito",
          "reps": 8,
          "weightKg": 66,
          "bodyweight": false
        },
        {
          "exerciseName": "Remada com apoio no peito",
          "reps": 8,
          "weightKg": 66,
          "bodyweight": false
        },
        {
          "exerciseName": "Remada com apoio no peito",
          "reps": 8,
          "weightKg": 66,
          "bodyweight": false
        },
        {
          "exerciseName": "Rosca inclinada com halteres",
          "reps": 8,
          "weightKg": 12,
          "bodyweight": false
        },
        {
          "exerciseName": "Rosca inclinada com halteres",
          "reps": 8,
          "weightKg": 12,
          "bodyweight": false
        },
        {
          "exerciseName": "Rosca inclinada com halteres",
          "reps": 7,
          "weightKg": 12,
          "bodyweight": false
        },
        {
          "exerciseName": "Elevação lateral",
          "reps": 9,
          "weightKg": 16,
          "bodyweight": false
        },
        {
          "exerciseName": "Elevação lateral",
          "reps": 10,
          "weightKg": 16,
          "bodyweight": false
        },
        {
          "exerciseName": "Elevação lateral",
          "reps": 11,
          "weightKg": 16,
          "bodyweight": false
        },
        {
          "exerciseName": "Puxada alta de tríceps",
          "reps": 12,
          "weightKg": 59,
          "bodyweight": false
        },
        {
          "exerciseName": "Puxada alta de tríceps",
          "reps": 12,
          "weightKg": 59,
          "bodyweight": false
        },
        {
          "exerciseName": "Puxada alta de tríceps",
          "reps": 12,
          "weightKg": 59,
          "bodyweight": false
        }
      ]
    }
  ]
} as const;
