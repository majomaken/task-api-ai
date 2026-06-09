import { NextResponse } from "next/server";
import { getTopCustomers } from "@/lib/top-customers";

// El endpoint consulta una DB en vivo: nunca cachear.
export const dynamic = "force-dynamic";

/**
 * GET /reports/top-customers
 * Top 5 de clientes por gasto real (solo órdenes pagadas).
 */
export async function GET() {
  try {
    const topCustomers = await getTopCustomers();
    return NextResponse.json(topCustomers);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
