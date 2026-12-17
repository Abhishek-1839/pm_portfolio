import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const headingTags = ["h2", "h3", "h4", "h5", "h6"] as const;

/**
 * Renders Markdown with the site's styles (.prose). `headingLevel` is the level that
 * a top `##` in the file should become, so the page outline stays correct.
 */
export function Markdown({ children, headingLevel = 2 }: { children: string; headingLevel?: 2 | 3 }) {
  const tag = (offset: number) => headingTags[Math.min(headingLevel - 2 + offset, headingTags.length - 1)];
  const Top = tag(0);
  const Sub = tag(1);
  const Minor = tag(2);

  const components: Components = {
    h1: ({ node, ...props }) => <Top {...props} />,
    h2: ({ node, ...props }) => <Top {...props} />,
    h3: ({ node, ...props }) => <Sub {...props} />,
    h4: ({ node, ...props }) => <Minor {...props} />,
    a: ({ node, href, ...props }) =>
      href?.startsWith("http") ? (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
      ) : (
        <a href={href} {...props} />
      ),
    table: ({ node, ...props }) => (
      <div className="table-scroll">
        <table {...props} />
      </div>
    ),
    img: ({ node, alt, ...props }) => <img alt={alt ?? ""} loading="lazy" {...props} />,
  };

  return (
    <div className="prose">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
