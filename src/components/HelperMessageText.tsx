import { Fragment } from 'react'

function inlineContent(line: string) {
  return line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={`${part}-${index}`}>{part.slice(2, -2)}</strong>
    if (part.startsWith('*') && part.endsWith('*')) return <em key={`${part}-${index}`}>{part.slice(1, -1)}</em>
    return <Fragment key={`${part}-${index}`}>{part}</Fragment>
  })
}

export function HelperMessageText({ content }: { content: string }) {
  return <div className="helper-message-copy">{content.split(/\n{2,}/).map((paragraph, paragraphIndex) => <p key={`${paragraph.slice(0, 20)}-${paragraphIndex}`}>{paragraph.split('\n').map((line, lineIndex) => <Fragment key={`${line.slice(0, 20)}-${lineIndex}`}>{lineIndex > 0 && <br />}{inlineContent(line)}</Fragment>)}</p>)}</div>
}
