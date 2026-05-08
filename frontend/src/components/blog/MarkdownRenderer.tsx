import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Props {
  content: string;
}

export function MarkdownRenderer({ content }: Props) {
  return (
    <article className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          img: ({ src, alt }) => (
            <img src={src} alt={alt} loading="lazy" className="rounded-2xl" />
          ),
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
          ),
          pre: ({ children }) => (
            <pre className="overflow-x-auto rounded-2xl bg-gray-100 p-5 dark:bg-gray-800">{children}</pre>
          ),
          code: ({ className, children, ...props }) => {
            const isInline = !className;
            return isInline ? (
              <code className="rounded-lg bg-gray-100 px-1.5 py-0.5 text-sm text-pink-600 dark:bg-gray-800 dark:text-pink-400" {...props}>{children}</code>
            ) : (
              <code className={className} {...props}>{children}</code>
            );
          },
          table: ({ children }) => (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border border-gray-200 bg-gray-50 px-4 py-2 text-left font-semibold dark:border-gray-700 dark:bg-gray-800">{children}</th>
          ),
          td: ({ children }) => (
            <td className="border border-gray-200 px-4 py-2 dark:border-gray-700">{children}</td>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-[#5B7CFF] bg-[#5B7CFF]/5 pl-4 pr-2 py-2 rounded-r-2xl my-4">{children}</blockquote>
          )
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
