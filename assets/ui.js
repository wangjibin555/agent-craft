const get = s => document.querySelector(s)
const root = document.documentElement
const zh = root.lang.startsWith('zh')
get('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  localStorage.theme = root.dataset.theme
}
const headings = [...document.querySelectorAll('article h2, article h3')]
get('#lang').onclick = () => {
  const h = headings.filter(el => el.getBoundingClientRect().top < 170).at(-1)
  if (h) get('#lang').hash = h.id
  else if (!headings.length) get('#lang').hash = location.hash
}
document.querySelectorAll('pre').forEach(pre => {
  const button = document.createElement('button')
  button.textContent = zh ? '复制' : 'Copy'
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(pre.querySelector('code').textContent.trim())
      button.textContent = zh ? '已复制' : 'Copied'
    } catch {
      button.textContent = zh ? '请手动复制' : 'Select and copy'
    }
  }
  pre.before(button)
  button.className = 'copy'
})
const search = get('input')
if (search) {
  const category = get('select')
  search.oninput = category.onchange = () => {
    const rows = [...document.querySelectorAll('.row')]
    for (const row of rows) {
      row.hidden = (category.value && row.dataset.type !== category.value) ||
        !row.textContent.toLowerCase().includes(search.value.trim().toLowerCase())
    }
    get('#empty').hidden = rows.some(row => !row.hidden)
  }
}
