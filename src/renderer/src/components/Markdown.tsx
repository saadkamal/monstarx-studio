/** Renders message text as Markdown, with highlighted code blocks that can be copied. */

import { t } from '@shared/i18n'
import clsx from 'clsx'
import { isValidElement, memo, type ReactNode } from 'react'
import ReactMarkdown, { type Components } from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import remarkGfm from 'remark-gfm'
import { CopyButton } from './ui'

type CodeElementProps = { className?: string; children?: ReactNode }

const components: Components = {
  pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
  // Links open in the browser; the app's window never navigates.
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  ),
}

interface MarkdownProps {
  text: string
  /** Smaller and muted, for the model's thinking. */
  quiet?: boolean
}

/** Memoized: while one reply streams, the messages above it are not parsed again. */
export const Markdown = memo(function Markdown({ text, quiet = false }: MarkdownProps) {
  return (
    <div className={clsx('markdown selectable', quiet && 'reasoning')}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={components}
      >
        {text}
      </ReactMarkdown>
    </div>
  )
})

function CodeBlock({ children }: { children?: ReactNode }) {
  const code = isValidElement<CodeElementProps>(children) ? children.props : null
  const language = /language-([\w+#-]+)/.exec(code?.className ?? '')?.[1]
  return (
    // Code reads left to right in every language.
    <div dir="ltr" className="mb-[0.9em] overflow-hidden rounded-xl border border-edge bg-surface">
      <div className="flex h-9 items-center justify-between pe-1.5 ps-3.5 text-soft">
        <span className="font-mono text-[12px]">{language ?? 'text'}</span>
        <CopyButton
          text={textOf(code?.children).replace(/\n$/, '')}
          label={t('markdown.copyCode')}
        />
      </div>
      <pre className="m-0! border-edge border-t">{children}</pre>
    </div>
  )
}

/** The plain text inside rendered nodes; highlighting wraps code in nested spans. */
function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children)
  return ''
}
