import { describe, it, expect } from "vitest";
import { toTopCustomerDTO } from "@/lib/top-customers";

// El driver pg devuelve las columnas numeric como string ("540.00"). El DTO
// debe castearlas a number y mapear total_gastado → totalGastado.
describe("toTopCustomerDTO", () => {
  it("castea total_gastado (string de pg) a number", () => {
    const dto = toTopCustomerDTO({
      name: "Elena Soto",
      country: "ES",
      total_gastado: "540.00",
    });
    expect(dto).toEqual({ name: "Elena Soto", country: "ES", totalGastado: 540 });
    expect(typeof dto.totalGastado).toBe("number");
  });

  it("preserva decimales al castear", () => {
    const dto = toTopCustomerDTO({
      name: "Diego Rivas",
      country: "CO",
      total_gastado: "210.75",
    });
    expect(dto.totalGastado).toBe(210.75);
  });

  it("preserva name y country tal cual", () => {
    const dto = toTopCustomerDTO({
      name: "Ana Torres",
      country: "AR",
      total_gastado: "200.00",
    });
    expect(dto.name).toBe("Ana Torres");
    expect(dto.country).toBe("AR");
  });
});
