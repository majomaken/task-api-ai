import { Pool } from "pg";

// Conexión compartida a Postgres. En dev cae a la base local del .mcp.json
// si no hay DATABASE_URL en el entorno.
const connectionString = process.env.DATABASE_URL ?? "postgresql://app:app@localhost:5432/tienda";

export const pool = new Pool({ connectionString });
