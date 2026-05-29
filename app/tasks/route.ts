import { NextResponse } from "next/server";
import { store } from "@/lib/tasks";

/**
 * Rutas de /tasks.
 *
 *   GET  /tasks   → lista todas las tareas
 *   POST /tasks   → crea una tarea  { "title": "..." }
 *
 * Falta: DELETE /tasks/:id  (lo agregás en la demo de plan mode,
 * en un archivo nuevo: app/tasks/[id]/route.ts).
 */
export async function GET() {
  return NextResponse.json(store.list());
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as { title?: string };
    const task = store.add(body?.title ?? "");
    return NextResponse.json(task, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 400 });
  }
}
