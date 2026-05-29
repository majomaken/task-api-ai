export default function Home() {
  return (
    <main>
      <h1>task-api</h1>
      <p>Mini API de tareas en Next.js. Proyecto-demo de S4.2.</p>
      <h2>Endpoints</h2>
      <ul>
        <li>
          <code>GET /tasks</code> — lista todas las tareas
        </li>
        <li>
          <code>POST /tasks</code> — crea una tarea (body <code>{`{ "title": "..." }`}</code>)
        </li>
      </ul>
      <p>
        Falta <code>DELETE /tasks/:id</code> — eso se agrega en la demo de plan mode.
      </p>
    </main>
  );
}
