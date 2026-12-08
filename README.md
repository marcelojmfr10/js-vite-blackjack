# 04-blackjack-vite

Blackjack modularizado con Vite y casos de uso.

## Stack

- Vite 5.0.8

## Arquitectura

- Cada regla es un caso de uso (función pura) importado por `blackjack/index.js`.

### Estructura

| Ruta | Contenido |
|---|---|
| `src/blackjack/` | Orquestación del juego |
| `src/blackjack/usecases/` | crear-deck, pedir-carta, valor-carta |
| `docs/` | Build publicado (GitHub Pages) |

## Puesta en marcha

```bash
npm install
npm run dev
```

## Scripts

| Comando | Ejecuta |
|---|---|
| `npm run dev` | `vite` |
| `npm run build` | `vite build` |
| `npm run preview` | `vite preview` |

## Notas

- `docs/` es salida de build: no editar a mano.
