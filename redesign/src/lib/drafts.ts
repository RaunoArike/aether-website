/** Drafts are visible in the dev server and in builds made with DRAFTS=1. Never in a normal build. */
export const showDrafts: boolean = import.meta.env.DEV || process.env.DRAFTS === '1'
