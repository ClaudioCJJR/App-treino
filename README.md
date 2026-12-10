# App Treino

App de treino de musculação — registro de séries, cargas, timer de descanso, histórico e evolução.

Protótipo funcional com:
- Programa Upper/Lower (Upper A, Lower A, Upper B, Lower B)
- Biblioteca de exercícios por grupo muscular
- Séries individuais com reps e carga próprias, incluindo peso corporal (PC)
- Carga sugerida da última sessão e alerta de carga fora do normal
- Timer de descanso automático por exercício
- Histórico por dia e evolução por exercício
- Modelos prontos (Fullbody, Split, Cardio, Peso corporal)
- Montar treino por IA (objetivo, dias/semana, tempo, nível)
- Tema dark + verde-limão, com modo claro como opção
- Resumo para o Strava ao concluir o treino

## Status

Protótipo em evolução, testado em treino real em 10/12/2026.

## Como rodar

Requer Node.js 18+.

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (geralmente http://localhost:5173).

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

Os dados ficam salvos no navegador (localStorage), com seed inicial do programa Upper/Lower e das sessões de 07/12, 09/12 e 10/12/2026.

## Nota

O código aqui é uma reconstrução limpa e rodável (Vite + React + TypeScript) baseada no protótipo e nos dados reais dele — o código-fonte do protótipo original não é exportável diretamente.
