import axios from "axios";
import type { AxiosResponse } from "axios";
import type { NewNote, Note } from "../types/note";

export interface FetchNotesParams {
  page: number;
  perPage: number;
  search?: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

const token = import.meta.env.VITE_NOTEHUB_TOKEN as string | undefined;

const api = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: { Authorization: `Bearer ${token ?? ""}` },
});

export const hasNoteHubToken = Boolean(token?.trim());

export async function fetchNotes(
  params: FetchNotesParams,
  signal?: AbortSignal,
): Promise<FetchNotesResponse> {
  const response: AxiosResponse<FetchNotesResponse> = await api.get("/notes", {
    params: { ...params, search: params.search || undefined },
    signal,
  });
  return response.data;
}

export async function createNote(note: NewNote): Promise<Note> {
  const response: AxiosResponse<Note> = await api.post("/notes", note);
  return response.data;
}

export async function deleteNote(id: string): Promise<Note> {
  const response: AxiosResponse<Note> = await api.delete(
    `/notes/${encodeURIComponent(id)}`,
  );
  return response.data;
}
