# task-api

Mini API de tareas en **Next.js (App Router)**. Es el **proyecto-demo de la clase S4.2** (Claude Code intermedio): sobre este repo se ejecuta el ciclo plan mode → review → execute → checkpoint, se crea un slash command `/review-pr` y se agrega un hook básico.

## Cómo usarlo

```bash
# Copialo a tu carpeta de trabajo (no trabajes dentro de la carpeta del curso)
cp -r courses/ia-para-software/s4.2-claude-code-intermedio/exercises/starter/task-api ~/dev/task-api
cd ~/dev/task-api

npm install
npm test          # 4 tests en verde
npm run dev       # http://localhost:3000  (probá http://localhost:3000/tasks)
git status        # limpio — listo para la demo
```

## Endpoints actuales

| Método | Ruta      | Archivo                 | Descripción                          |
| ------ | --------- | ----------------------- | ------------------------------------ |
| GET    | `/tasks`  | `app/tasks/route.ts`    | Lista todas las tareas               |
| POST   | `/tasks`  | `app/tasks/route.ts`    | Crea una tarea — body `{ "title" }`  |

> **Falta `DELETE /tasks/:id`** — esa es la ruta que vas a implementar en plan mode durante la clase. En Next.js va en un archivo nuevo: `app/tasks/[id]/route.ts`, más el método `remove(id)` en `TaskStore`.

## Estructura

```
task-api/
├── CLAUDE.md          # convenciones del proyecto (contexto para Claude Code)
├── app/
│   ├── layout.tsx     # layout raíz mínimo
│   ├── page.tsx       # lista los endpoints
│   └── tasks/
│       └── route.ts   # GET /tasks, POST /tasks   (sin DELETE todavía)
├── lib/
│   └── tasks.ts       # TaskStore: list / add / get  (sin remove todavía) + store
└── tests/
    └── tasks.test.ts  # 4 tests del TaskStore
```
