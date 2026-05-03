import type { MeetingSummary } from '../types/meetingSummary'

import './MeetingSummaryDisplay.css'

export type MeetingSummaryDisplayProps = {
  summary: MeetingSummary
}

export function MeetingSummaryDisplay({ summary }: MeetingSummaryDisplayProps) {
  return (
    <section className="meeting-summary" aria-live="polite">
      <h2 className="meeting-summary__heading">Summary</h2>
      <p className="meeting-summary__prose">{summary.summary}</p>

      <h2 className="meeting-summary__heading">Action items</h2>
      {summary.action_items.length === 0 ? (
        <p className="meeting-summary__empty">None listed.</p>
      ) : (
        <ul className="meeting-summary__list">
          {summary.action_items.map((item, index) => (
            <li key={`${index}-${item.text}-${item.owner ?? 'unassigned'}`}>
              <span className="meeting-summary__action-text">{item.text}</span>
              {item.owner ? (
                <span className="meeting-summary__owner">{item.owner}</span>
              ) : (
                <span className="meeting-summary__owner meeting-summary__owner--muted">
                  Unassigned
                </span>
              )}
            </li>
          ))}
        </ul>
      )}

      <h2 className="meeting-summary__heading">Key decisions</h2>
      {summary.key_decisions.length === 0 ? (
        <p className="meeting-summary__empty">None listed.</p>
      ) : (
        <ul className="meeting-summary__list">
          {summary.key_decisions.map((d, index) => (
            <li key={`${index}-${d}`}>{d}</li>
          ))}
        </ul>
      )}
    </section>
  )
}
