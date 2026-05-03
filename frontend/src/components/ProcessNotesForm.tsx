import { type FormEvent } from 'react'

import './ProcessNotesForm.css'

export type ProcessNotesFormProps = {
  notes: string
  onNotesChange: (value: string) => void
  onSubmit: (e: FormEvent<HTMLFormElement>) => void
  validationError: string | null
  submitError: string | null
  loading: boolean
  canSubmit: boolean
}

export function ProcessNotesForm({
  notes,
  onNotesChange,
  onSubmit,
  validationError,
  submitError,
  loading,
  canSubmit,
}: ProcessNotesFormProps) {
  return (
    <form className="process-notes-form" onSubmit={onSubmit}>
      <label className="process-notes-form__label" htmlFor="notes">
        Notes
      </label>
      <textarea
        id="notes"
        className="process-notes-form__textarea"
        name="notes"
        value={notes}
        onChange={(e) => onNotesChange(e.target.value)}
        placeholder="Paste meeting notes here…"
        rows={14}
        disabled={loading}
        spellCheck
      />
      {validationError ? (
        <p
          className="process-notes-form__message process-notes-form__message--warn"
          role="alert"
        >
          {validationError}
        </p>
      ) : null}
      {submitError ? (
        <p
          className="process-notes-form__message process-notes-form__message--error"
          role="alert"
        >
          {submitError}
        </p>
      ) : null}
      <div className="process-notes-form__actions">
        <button type="submit" className="process-notes-form__submit" disabled={!canSubmit}>
          {loading ? 'Processing…' : 'Process notes'}
        </button>
      </div>
    </form>
  )
}
