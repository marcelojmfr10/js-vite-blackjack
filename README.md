# 04-blackjack-vite

Blackjack con React 19, TypeScript, Vite y casos de uso.

## Stack

- React 19
- TypeScript 7 (`strict`)
- Vite 8
- Vitest 5 y Testing Library

## Arquitectura

- Cada regla es un caso de uso sin dependencias de React.
- `blackjack-reducer.ts` combina los casos de uso y debe ser puro: `StrictMode` lo ejecuta dos veces. `pedirCarta` y `turnoComputadora` quitan cartas del deck recibido, así que el reducer les pasa una copia.
- El deck se baraja en `useBlackjack.ts`, fuera del reducer.
- Los componentes solo pintan el estado.

### Estructura

| Ruta | Contenido |
|---|---|
| `src/main.tsx`, `src/App.tsx` | Entrada y composición de la interfaz |
| `src/blackjack/usecases/` | Reglas del juego: crear-deck, pedir-carta, valor-carta, sumar-puntos, turno-computadora, determinar-ganador |
| `src/blackjack/blackjack-reducer.ts` | Estado de la partida |
| `src/blackjack/useBlackjack.ts` | Hook que conecta el reducer con la interfaz |
| `src/blackjack/components/` | Controles, Mano, Resultado |
| `docs/` | Build publicado (GitHub Pages) |

## Puesta en marcha

Requiere Node 24.15 o superior (o 22.22.2 en la rama 22).

```bash
npm install
npm run dev
```

## Scripts

| Comando | Ejecuta |
|---|---|
| `npm run dev` | `vite` |
| `npm test` | `vitest run` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run build` | `tsc --noEmit && vite build` (genera `docs/`) |
| `npm run preview` | `vite preview` |

## Notas

- `docs/` es salida de build: no editar a mano. Cada build la vacía.
