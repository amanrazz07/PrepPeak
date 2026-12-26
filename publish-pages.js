import { mkdir, readFile, writeFile } from 'node:fs/promises'

const notices = await Promise.all(
  ['lucide', '@fontsource-variable/dm-sans'].map(async name => {
    const license = await readFile('node_modules/' + name + '/LICENSE', 'utf8')
    return name + '\n\n' + license.split(/\r?\n/).map(line => line.trimEnd()).join('\n')
  })
)
const html = await readFile('dist/index.html', 'utf8')
const bundled = html + '\n<!--\n' + notices.join('\n\n') + '\n-->\n'
await mkdir('docs', {recursive: true})
await writeFile('dist/index.html', bundled)
await writeFile('docs/index.html', bundled)
