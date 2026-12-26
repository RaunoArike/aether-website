// Behaviour shared by every work list: filtering, copying a citation, unfolding long author lists.
// The list is complete HTML without it; this only adds to it.

export function setupList(root: ParentNode = document) {
  root.querySelectorAll<HTMLButtonElement>('[data-unfold]').forEach(button =>
    button.addEventListener('click', () => button.closest('.byline')!.classList.remove('folded')),
  )

  root.querySelectorAll<HTMLButtonElement>('[data-cite]').forEach(button => {
    const label = button.textContent
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.cite!)
        button.textContent = 'Copied'
      } catch {
        window.prompt('Copy the BibTeX entry:', button.dataset.cite)
      }
      setTimeout(() => (button.textContent = label), 1600)
    })
  })

  const filters = [...root.querySelectorAll<HTMLElement>('[data-filter]')]
  const rows = [...root.querySelectorAll<HTMLElement>('[data-row]')]
  if (!filters.length || !rows.length) return
  const status = root.querySelector<HTMLElement>('[data-status]')

  /** One choice per group (for now only "kind"); the choice lives in the URL so a filtered list can be linked to. */
  const state = new URLSearchParams(location.search)
  const groups = [...new Set(filters.map(f => f.dataset.filter!))]

  const apply = () => {
    let visible = 0
    for (const row of rows) {
      const match = groups.every(g => !state.get(g) || row.dataset[g] === state.get(g))
      row.hidden = !match
      if (match) visible++
    }
    for (const f of filters) f.setAttribute('aria-pressed', String((state.get(f.dataset.filter!) ?? '') === (f.dataset.value ?? '')))
    const none = root.querySelector<HTMLElement>('[data-none]')
    if (none) none.hidden = visible > 0
    // Links to the other lists take the choice along.
    root.querySelectorAll<HTMLAnchorElement>('a[data-keep]').forEach(a => (a.search = state.toString()))
    if (status) status.textContent = visible === rows.length ? `${visible} pieces` : `${visible} of ${rows.length} pieces`
    root.dispatchEvent(new CustomEvent('list:filtered'))
  }

  for (const f of filters) {
    f.addEventListener('click', () => {
      const group = f.dataset.filter!
      const value = f.dataset.value ?? ''
      if (!value || state.get(group) === value) state.delete(group)
      else state.set(group, value)
      const query = state.toString()
      history.replaceState(null, '', query ? `?${query}` : location.pathname)
      apply()
    })
  }
  apply()
}
