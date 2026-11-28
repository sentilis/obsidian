import type { RestClient } from '@sentilis/sdk';

type NoteListResponse = Awaited<ReturnType<RestClient['listNotes']>>;
type NoteInfoResponse = Awaited<ReturnType<RestClient['getNote']>>;

export type NoteItem = NoteListResponse['data'][number];
export type NoteDetailItem = NoteInfoResponse['data'];
