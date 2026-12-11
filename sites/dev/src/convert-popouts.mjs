/**
 * Convert :::type [title]\n content \n::: to <Popout> JSX
 */
export function convertPopouts(code) {
  const lines = code.split('\n')
  const result = []
  const stack = [] // track nesting

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const openMatch = line.match(/^:::([\w-]+)\s*(.*)$/)

    if (openMatch) {
      const type = openMatch[1]
      const title = openMatch[2].trim()
      const titleAttr = title ? ` title={${JSON.stringify(title)}}` : ''
      stack.push(type)
      result.push(`<Popout type="${type}"${titleAttr}>`, '')
      continue
    }

    if (stack.length > 0 && line.trim() === ':::') {
      stack.pop()
      result.push('', '</Popout>')
      continue
    }

    result.push(line)
  }

  // Close any unclosed admonitions
  while (stack.length > 0) {
    stack.pop()
    result.push('', '</Popout>')
  }

  return result.join('\n')
}

