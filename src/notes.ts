export interface Note {
  /** A unique id. Ids sort as plain strings. */
  id: string;
  title: string;
  /** When the note was created, as an ISO 8601 UTC string. Several notes can share one. */
  createdAt: string;
}

/** An in-memory note store standing in for a database table. */
export class NoteStore {
  private readonly notes = new Map<string, Note>();

  add(note: Note): void {
    this.notes.set(note.id, note);
  }

  remove(id: string): void {
    this.notes.delete(id);
  }

  /** Every note, newest first; notes created at the same time by id, highest first. */
  all(): Note[] {
    return [...this.notes.values()].sort(newestFirst);
  }
}

/** Newest first, then by id, highest first: a total order, so every note has one place. */
export function newestFirst(a: Note, b: Note): number {
  if (a.createdAt !== b.createdAt) return a.createdAt < b.createdAt ? 1 : -1;
  if (a.id === b.id) return 0;
  return a.id < b.id ? 1 : -1;
}
