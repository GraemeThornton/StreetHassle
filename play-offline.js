import { build } from 'vite'
import { writeFile } from 'node:fs/promises'

// Let Vite resolve and embed the artwork, then inline the single entry module.
const { output } = await build({
  build: { write: false, assetsInlineLimit: Infinity, modulePreload: false }
})
const page = output.find(file => file.fileName === 'index.html')
const scripts = output.filter(file => file.type === 'chunk')
if (scripts.length !== 1 || output.length !== 2) throw Error('Expected one page and one script')
const script = scripts[0]
const tag = /<script type="module"[^>]*src="[^"]+"><\/script>/
if (!tag.test(page.source)) throw Error('Missing game entry point')
const html = page.source.replace(tag, () =>
  '<script type="module">' + script.code.replaceAll('</script>', '<\\/script>') + '</script>')
await writeFile('dist/StreetHassle.html', html)
