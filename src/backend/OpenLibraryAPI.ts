function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}


export async function fetchTodo() {
  await delay(6000)
  const resp = await fetch('https://openlibrary.org/search.json?q=harry+potter')
  if (!resp.ok) {
    throw new Error(`HTTP status ${resp.status}`)
  }
  return resp.json()
}