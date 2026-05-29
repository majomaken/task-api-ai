import { describe, it, expect, beforeEach } from "vitest";
import { TaskStore } from "../lib/tasks";

describe("TaskStore", () => {
  let store: TaskStore;

  beforeEach(() => {
    store = new TaskStore();
  });

  it("arranca vacío", () => {
    expect(store.list()).toEqual([]);
  });

  it("crea una tarea con id incremental", () => {
    const a = store.add("uno");
    const b = store.add("dos");
    expect(a.id).toBe(1);
    expect(b.id).toBe(2);
    expect(store.list()).toHaveLength(2);
  });

  it("rechaza títulos vacíos", () => {
    expect(() => store.add("   ")).toThrow();
  });

  it("obtiene una tarea por id", () => {
    const a = store.add("uno");
    expect(store.get(a.id)?.title).toBe("uno");
    expect(store.get(999)).toBeUndefined();
  });
});
