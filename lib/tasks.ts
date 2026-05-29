export interface Task {
  id: number;
  title: string;
  done: boolean;
}

/**
 * Almacén de tareas en memoria.
 *
 * Hoy soporta: listar, crear y obtener por id.
 * NO soporta borrar todavía — eso es lo que vas a agregar en plan mode.
 */
export class TaskStore {
  private tasks: Task[] = [];
  private nextId = 1;

  list(): Task[] {
    return [...this.tasks];
  }

  add(title: string): Task {
    const clean = title.trim();
    if (!clean) {
      throw new Error("El título de la tarea no puede estar vacío");
    }
    const task: Task = { id: this.nextId++, title: clean, done: false };
    this.tasks.push(task);
    return task;
  }

  get(id: number): Task | undefined {
    return this.tasks.find((t) => t.id === id);
  }
}

/**
 * Instancia única que comparten las route handlers de la app.
 * (En dev, el estado vive mientras corre el servidor — suficiente para el demo.)
 */
export const store = new TaskStore();
store.add("Aprender plan mode");
store.add("Crear un slash command");
