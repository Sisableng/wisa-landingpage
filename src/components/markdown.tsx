import ReactMarkdown, { type Components } from "react-markdown"
import rehypeSlug from "rehype-slug"

const components: Components = {
  h1: ({ children }) => (
    <h1 className="text-4xl leading-[0.95] font-semibold tracking-[-0.04em] text-balance text-neutral-950 sm:text-5xl">
      {children}
    </h1>
  ),
  h2: ({ id, children }) => (
    <h2
      id={id}
      className="mt-14 scroll-mt-28 border-t border-neutral-200 pt-8 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl"
    >
      {children}
    </h2>
  ),
  h3: ({ id, children }) => (
    <h3
      id={id}
      className="mt-8 scroll-mt-28 text-lg font-semibold tracking-tight text-neutral-950 sm:text-xl"
    >
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="mt-4 text-base leading-relaxed text-neutral-600">
      {children}
    </p>
  ),
  a: ({ href = "", children }) => {
    const external = /^https?:\/\//.test(href)
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className="font-medium text-neutral-950 underline underline-offset-4 transition-colors hover:text-neutral-600"
      >
        {children}
      </a>
    )
  },
  ul: ({ children }) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-neutral-600 marker:text-neutral-400">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-relaxed text-neutral-600 marker:text-neutral-400">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-neutral-950">{children}</strong>
  ),
  em: ({ children }) => <em className="italic">{children}</em>,
}

export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown rehypePlugins={[rehypeSlug]} components={components}>
      {children}
    </ReactMarkdown>
  )
}
