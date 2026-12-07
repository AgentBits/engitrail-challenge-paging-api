# EngiTrail challenge: cursor paging for a list endpoint

A practice challenge from the [EngiTrail](https://engitrail.com) catalogue. Interview type: **coding**. Level: **Warm-up**.

## The problem

`GET /notes` (in `src/list-notes.ts`) returns every note in one response. That is fine for ten
notes and a problem for ten thousand: slow responses, big payloads, and clients that can't show
"load more". Add **cursor paging**: the client asks for a page with `limit`, and follows
`next_cursor` to get the next one.

## Constraints

- Keep the order the endpoint has today: newest first, and notes created at the same moment by
  `id`, highest first (`newestFirst` in `src/notes.ts`).
- `limit` is optional: default 20, at most 100. A `limit` that isn't a whole number from 1 to 100
  answers `400` with `{ "error": "INVALID_LIMIT" }`.
- The cursor is opaque to the client: a string it passes back unchanged. A cursor that can't be
  read answers `400` with `{ "error": "INVALID_CURSOR" }`. It doesn't need a signature.
- Paging must stay correct while notes are added or removed between requests: no note is shown
  twice and no older note is skipped. (Think about why `offset` paging fails this.)
- No new dependencies; keep the exported names and types unchanged.

## Done means

- A response is `{ items, next_cursor }`, with `next_cursor` set to `null` on the last page.
- Following `next_cursor` from the first page visits every note exactly once, in order.
- Notes added after the first page don't move later pages; a removed note doesn't break a cursor.
- Bad `limit` and `cursor` values answer `400` with the error codes above.
- The tests in `challenges/starter/visible/` pass, the existing tests in `test/` still pass, and
  `npm run typecheck` is clean.

## Getting started

```sh
npm ci
npm test            # the starter tests fail until you add paging
npm run typecheck
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
