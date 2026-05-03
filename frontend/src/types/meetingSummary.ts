export type ActionItem = {
  text: string
  owner: string | null
}

export type MeetingSummary = {
  summary: string
  action_items: ActionItem[]
  key_decisions: string[]
}
