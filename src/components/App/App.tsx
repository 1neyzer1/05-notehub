import { useCallback, useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import type { ChangeEvent } from "react";
import type { NewNote } from "../../types/note";
import {
  createNote,
  deleteNote,
  fetchNotes,
  hasNoteHubToken,
} from "../../services/noteService";
import SearchBox from "../SearchBox/SearchBox";
import Pagination from "../Pagination/Pagination";
import NoteList from "../NoteList/NoteList";
import Modal from "../Modal/Modal";
import NoteForm from "../NoteForm/NoteForm";
import css from "./App.module.css";

const PER_PAGE = 12;

export default function App() {
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const queryClient = useQueryClient();
  const updateSearch = useDebouncedCallback((value: string) => {
    setSearch(value.trim());
    setPage(1);
  }, 400);

  const notesQuery = useQuery({
    queryKey: ["notes", { page, perPage: PER_PAGE, search }],
    queryFn: ({ signal }) =>
      fetchNotes({ page, perPage: PER_PAGE, search }, signal),
    enabled: hasNoteHubToken,
  });

  const totalPages = notesQuery.data?.totalPages ?? 0;
  useEffect(() => {
    if (notesQuery.isSuccess && page > Math.max(totalPages, 1)) {
      setPage(Math.max(totalPages, 1));
    }
  }, [notesQuery.isSuccess, page, totalPages]);

  const createMutation = useMutation({
    mutationFn: (note: NewNote) => createNote(note),
    onSuccess: async () => {
      setModalOpen(false);
      updateSearch.cancel();
      setInput("");
      setSearch("");
      setPage(1);
      await queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  const closeModal = useCallback(() => setModalOpen(false), []);
  function handleSearch(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    setInput(value);
    updateSearch(value);
  }

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={input} onChange={handleSearch} />
        {totalPages > 1 && (
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}
        <button
          className={css.button}
          type="button"
          disabled={!hasNoteHubToken || createMutation.isPending}
          onClick={() => {
            createMutation.reset();
            setModalOpen(true);
          }}
        >
          Create note +
        </button>
      </header>

      <main>
        {!hasNoteHubToken && (
          <p className="status" role="alert">
            Set VITE_NOTEHUB_TOKEN in .env.local and restart the app.
          </p>
        )}
        {hasNoteHubToken && notesQuery.isPending && (
          <p className="status" role="status">
            Loading notes…
          </p>
        )}
        {notesQuery.isError && (
          <p className="errorMessage" role="alert">
            Could not load notes.{" "}
            <button type="button" onClick={() => void notesQuery.refetch()}>
              Try again
            </button>
          </p>
        )}
        {deleteMutation.isError && (
          <p className="errorMessage" role="alert">
            Could not delete the note. Please try again.
          </p>
        )}
        {notesQuery.isSuccess && notesQuery.data.notes.length === 0 && (
          <p className="status" role="status">
            {search
              ? "No notes match your search."
              : "No notes yet. Create your first note."}
          </p>
        )}
        {notesQuery.data && notesQuery.data.notes.length > 0 && (
          <NoteList
            notes={notesQuery.data.notes}
            isDeleting={deleteMutation.isPending}
            onDelete={(id) => deleteMutation.mutate(id)}
          />
        )}
      </main>

      {modalOpen && (
        <Modal onClose={closeModal} label="Create note">
          <NoteForm
            onCancel={closeModal}
            onSubmit={async (note) => {
              await createMutation.mutateAsync(note);
            }}
            error={
              createMutation.isError
                ? "Could not create the note. Please try again."
                : undefined
            }
          />
        </Modal>
      )}
    </div>
  );
}
