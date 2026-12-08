# AGENTS.md — 04-blackjack-vite

Blackjack modularizado con Vite y casos de uso.

## Stack

- Vite 5.0.8

## Comandos

Gestor de paquetes: `npm`.

| Comando | Ejecuta |
|---|---|
| `npm run dev` | `vite` |
| `npm run build` | `vite build` |
| `npm run preview` | `vite preview` |

## Estructura

| Ruta | Contenido |
|---|---|
| `src/blackjack/` | Orquestación del juego |
| `src/blackjack/usecases/` | crear-deck, pedir-carta, valor-carta |
| `docs/` | Build publicado (GitHub Pages) |

## Arquitectura

- Cada regla es un caso de uso (función pura) importado por `blackjack/index.js`.

## Convenciones

- Lógica nueva → `usecases/` y exportar en `index.js`.

## Precauciones

- `docs/` es salida de build: no editar a mano.

Más detalle en [README.md](./README.md).
