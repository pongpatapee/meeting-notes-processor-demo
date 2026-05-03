import { type FormEvent, useState } from 'react'

import { processMeetingNotes } from '../api/processMeetingNotes'
import { MeetingSummaryDisplay } from '../components/MeetingSummaryDisplay'
import { ProcessNotesForm } from '../components/ProcessNotesForm'
import type { MeetingSummary } from '../types/meetingSummary'

import './MeetingNotesPage.css'

export function MeetingNotesPage() {
  const [notes, setNotes] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<MeetingSummary | null>(null)

  const trimmed = notes.trim()
  const canSubmit = trimmed.length > 0 && !loading

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setValidationError(null)
    setSubmitError(null)

    if (!trimmed) {
      setValidationError('Add some meeting notes before processing.')
      return
    }

    setLoading(true)
    setResult(null)
    try {
      const summary = await processMeetingNotes(trimmed)
      setResult(summary)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="meeting-notes-page">
      <header className="meeting-notes-page__header">
        <h1 className="meeting-notes-page__title">Meeting notes</h1>
        <p className="meeting-notes-page__lead">
          Paste raw notes and run them through the processor.
        </p>
      </header>

      <ProcessNotesForm
        notes={notes}
        onNotesChange={setNotes}
        onSubmit={handleSubmit}
        validationError={validationError}
        submitError={submitError}
        loading={loading}
        canSubmit={canSubmit}
      />

      {result ? <MeetingSummaryDisplay summary={result} /> : null}
    </div>
  )
}
