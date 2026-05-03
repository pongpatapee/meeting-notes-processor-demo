# Meeting Notes Processor — Spec

## Goal

Web app: user pastes raw meeting notes → backend calls an LLM → UI shows a structured summary.

**Stack:** React (Vite) frontend, FastAPI backend.

## Functional

1. **Input:** Multiline text field for raw notes. Empty/whitespace-only submit is blocked with a short validation message.
2. **Action:** One primary button to process. Disabled or loading state while the request is in flight.
3. **Output (in order):**
   - **Summary:** 2–3 sentences, prose.
   - **Action items:** List; include **owner** when mentioned or clearly implied; otherwise omit owner (or use a single consistent label like “Unassigned”).
   - **Key decisions:** List of real decisions, not every topic.
4. **Errors:** Clear message on failure; input text is not cleared so the user can retry.

## API

- `POST` endpoint (e.g. `/process`) with JSON body: raw notes (e.g. `notes` or `text`).
- Response JSON, e.g. `{ "summary": string, "action_items": [{ "text": string, "owner": string | null }], "key_decisions": string[] }` (shape can vary if frontend matches).
- LLM prompt enforces structure; prefer structured/JSON output from the model for a stable contract.
- API keys via environment variables only.

## Non-functional

- CORS: allow dev frontend origin(s) (e.g. `localhost:5173`).
- Timeouts on LLM calls; safe error if provider fails or times out.
- Define max input size; reject with clear error if exceeded.
- Avoid logging full note bodies at default log levels in production.

## Out of scope (v1)

Auth, persistence, file upload, streaming tokens (unless added later).

## Open choices

LLM provider/model, exact max length and timeouts, owner-when-missing convention.
