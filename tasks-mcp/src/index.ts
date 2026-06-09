import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from 'zod';
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const DB_PATH = process.env.TASKS_FILE ?? join(homedir(), ".mcp-tasks.json"); // DB Temporal en un archivo json. Después la conectaremos con postgres.
const server = new McpServer({ name: "tasks", version: "1.0.0" });

async function loadTask() {
  if (!existsSync(DB_PATH)) return [];
  try {
    return JSON.parse(await readFile(DB_PATH, "utf-8"));
  } catch {
    return [];
  }
}

async function saveTasks(tasks: []) {
  await writeFile(DB_PATH, JSON.stringify(tasks, null, 2), "utf-8")
}

server.registerTool(
  "list_tasks",
  {
    title: "Listar tareas",
    description:
      `Listar las tareas.
      Usa esta tool cuando el usuario quiera ver sus tareas o cuando necesites el id de una tarea`
  },
  async () => {
    const tasks = await loadTask();

    return {
      content: [{
        type: "text",
        text: `Lista de tareas: ${tasks}`
      }]
    }
  }
)

server.registerTool(
  "add_task",
  {
    title: "Agregar Tarea",
    description: 
      `Crear una tarea nueva en la lista de pendientes. Usa esta tool cuando el usuario quiera anotar, agregar o crear una tarea / TODO.
      Devuelve el id de la tarea creada.`,
    inputSchema: {
      title: z.string().min(1).describe("Texto de la tarea, ej. 'escribir el README'"),
      priority: z.enum(["low", "medium", "high"]).default("medium"),
    }
  },
  async ({ title, priority }) => {
    const tasks = await loadTask();

    const task = {
      id: String(Date.now()),
      title,
      priority,
      status: "pending"
    }

    tasks.push(task);

    await saveTasks(tasks);
    return {
      content: [{
        type: "text",
        text: `Tarea creada (#${task.id}): "${title}"  [${priority}]`
      }]
    };
  },
)

server.registerTool(
  "complete_task",
  {
    title: "Completar tarea",
    description: 
      `Marca una tarea como completada (done) por su id.
      Usa esta tool cuando el usuario quiera marcar una tarea existente como completada o diga que termino una tarea`,
    inputSchema: { id: z.string().describe("El id de la tarea, lo devuelve add_task o list_task.")}
  }, //Configuración de la tool/herramienta
  async ({ id }) => {
    const tasks = await loadTask();
    const task = tasks.find((t: any) => t.id === id)

    if (!task) { // Error first
      return {
        isError: true,
        content: [{
          type: "text",
          text: `No existe ninguna tarea con id ${id}. Usa list_task para ver los ids válidos`
        }]
      }
    }

    task.status = "done";
    await saveTasks(task)

    return {
      content: [{
        type: "text",
        text: `Tarea #${id} completada: "${task.title}"`
      }] // Contenido que se devuelve o se le responde al LLM
    }
  }
)

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("task MCP server corriendo sobre STDIO"); //stderr
}

main().catch((err) => {
  console.error("Error fatal:", err);
  process.exit(1);
})
