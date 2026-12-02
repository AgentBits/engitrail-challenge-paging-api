import type { Note, NoteStore } from "./notes";

/** The query string of GET /notes, as the HTTP layer hands it over (each value a string). */
export interface ListQuery {
  limit?: string;
  cursor?: string;
}

export type ListResponse =
  | { status: 200; body: { items: Note[]; next_cursor: string | null } }
  | { status: 400; body: { error: "INVALID_LIMIT" | "INVALID_CURSOR" } };

/**
 * GET /notes, without the HTTP framework around it.
 *
 * TODO (challenge): page the list with a cursor. See README.md.
 */
export function listNotes(store: NoteStore, query: ListQuery): ListResponse {
  void query;
  return { status: 200, body: { items: store.all(), next_cursor: null } };
}
