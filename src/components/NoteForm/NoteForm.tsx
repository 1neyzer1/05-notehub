import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import type { NewNote, NoteTag } from "../../types/note";
import css from "./NoteForm.module.css";

interface NoteFormProps {
  onSubmit: (note: NewNote) => Promise<void>;
  onCancel: () => void;
  error?: string;
}

const tags: NoteTag[] = ["Todo", "Work", "Personal", "Meeting", "Shopping"];
const initialValues: NewNote = { title: "", content: "", tag: "Todo" };
const schema = Yup.object({
  title: Yup.string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(50, "Title must be at most 50 characters")
    .required("Title is required"),
  content: Yup.string().max(500, "Content must be at most 500 characters"),
  tag: Yup.mixed<NoteTag>()
    .oneOf(tags, "Select a valid tag")
    .required("Tag is required"),
});

export default function NoteForm({ onSubmit, onCancel, error }: NoteFormProps) {
  return (
    <Formik<NewNote>
      initialValues={initialValues}
      validationSchema={schema}
      onSubmit={async (values) => {
        try {
          await onSubmit({ ...values, title: values.title.trim() });
        } catch {
          // The mutation error is displayed below the fields.
        }
      }}
    >
      {({ errors, touched, isSubmitting }) => (
        <Form className={css.form}>
          <div className={css.formGroup}>
            <label htmlFor="title">Title</label>
            <Field
              id="title"
              type="text"
              name="title"
              className={css.input}
              aria-invalid={Boolean(touched.title && errors.title)}
              aria-describedby={
                touched.title && errors.title ? "title-error" : undefined
              }
            />
            {touched.title && errors.title && (
              <span id="title-error" data-field="title" className={css.error}>
                {errors.title}
              </span>
            )}
          </div>
          <div className={css.formGroup}>
            <label htmlFor="content">Content</label>
            <Field
              as="textarea"
              id="content"
              name="content"
              rows={8}
              className={css.textarea}
              aria-invalid={Boolean(touched.content && errors.content)}
              aria-describedby={
                touched.content && errors.content ? "content-error" : undefined
              }
            />
            {touched.content && errors.content && (
              <span
                id="content-error"
                data-field="content"
                className={css.error}
              >
                {errors.content}
              </span>
            )}
          </div>
          <div className={css.formGroup}>
            <label htmlFor="tag">Tag</label>
            <Field as="select" id="tag" name="tag" className={css.select}>
              {tags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </Field>
            {touched.tag && errors.tag && (
              <span data-field="tag" className={css.error}>
                {errors.tag}
              </span>
            )}
          </div>
          {error && (
            <p role="alert" className={css.error}>
              {error}
            </p>
          )}
          <div className={css.actions}>
            <button
              type="button"
              className={css.cancelButton}
              onClick={onCancel}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={css.submitButton}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating…" : "Create note"}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
