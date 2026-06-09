import { pool } from "@/lib/db";

// Una fila del top de clientes por gasto real (solo órdenes pagadas).
export interface TopCustomerDTO {
  name: string;
  country: string;
  totalGastado: number;
}

// La respuesta del endpoint: el array de filas.
export type TopCustomersDTO = TopCustomerDTO[];

// Fila cruda tal como la devuelve el driver pg (numeric → string).
type TopCustomerRow = {
  name: string;
  country: string;
  total_gastado: string;
};

const TOP_CUSTOMERS_SQL = `
  SELECT c.name, c.country, SUM(o.total) AS total_gastado
  FROM customers c
  JOIN orders o ON o.customer_id = c.id
  WHERE o.status = 'paid'
  GROUP BY c.id, c.name, c.country
  ORDER BY total_gastado DESC
  LIMIT 5
`;

// Mapea la fila cruda al DTO, casteando total_gastado (string de pg) a number.
export function toTopCustomerDTO(row: TopCustomerRow): TopCustomerDTO {
  return {
    name: row.name,
    country: row.country,
    totalGastado: Number(row.total_gastado),
  };
}

// Ejecuta la query del top 5 de clientes por gasto y devuelve el DTO tipado.
export async function getTopCustomers(): Promise<TopCustomersDTO> {
  const result = await pool.query<TopCustomerRow>(TOP_CUSTOMERS_SQL);
  return result.rows.map(toTopCustomerDTO);
}
