import { describe, expect, it } from "vitest";
import { listNotes } from "../src/list-notes";
import { NoteStore } from "../src/notes";

describe("GET /notes", () => {
  it("lists notes newest first", () => {
    const store = new NoteStore();
    store.add({ id: "n1", title: "first", createdAt: "2026-01-01T10:00:00.000Z" });
    store.add({ id: "n2", title: "second", createdAt: "2026-01-02T10:00:00.000Z" });
    const response = listNotes(store, {});
    expect(response.status).toBe(200);
    if (response.status !== 200) return;
    expect(response.body.items.map((n) => n.id)).toEqual(["n2", "n1"]);
  });

  it("answers an empty list when there are no notes", () => {
    expect(listNotes(new NoteStore(), {})).toEqual({
      status: 200,
      body: { items: [], next_cursor: null },
    });
  });
});
