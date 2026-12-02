import { describe, expect, it } from "vitest";
import { listNotes } from "../../../src/list-notes";
import { NoteStore } from "../../../src/notes";

/** `count` notes, one minute apart: n01 is the oldest. */
function storeWith(count: number): NoteStore {
  const store = new NoteStore();
  for (let i = 1; i <= count; i += 1) {
    const id = `n${String(i).padStart(2, "0")}`;
    const createdAt = new Date(Date.UTC(2026, 0, 1, 0, i)).toISOString();
    store.add({ id, title: `note ${i}`, createdAt });
  }
  return store;
}

const ids = (r: ReturnType<typeof listNotes>) =>
  r.status === 200 ? r.body.items.map((n) => n.id) : [];
const next = (r: ReturnType<typeof listNotes>) => (r.status === 200 ? r.body.next_cursor : null);

describe("GET /notes with a cursor", () => {
  it("pages through the notes with limit and next_cursor", () => {
    const store = storeWith(5);
    const first = listNotes(store, { limit: "2" });
    expect(ids(first)).toEqual(["n05", "n04"]);
    expect(next(first)).toEqual(expect.any(String));

    const second = listNotes(store, { limit: "2", cursor: next(first) as string });
    expect(ids(second)).toEqual(["n03", "n02"]);

    const last = listNotes(store, { limit: "2", cursor: next(second) as string });
    expect(ids(last)).toEqual(["n01"]);
    expect(next(last)).toBeNull();
  });

  it("returns 20 notes when no limit is given", () => {
    const first = listNotes(storeWith(25), {});
    expect(ids(first)).toHaveLength(20);
    expect(next(first)).not.toBeNull();
  });
});
