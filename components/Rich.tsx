// Renders **bold** and `code` segments inside plain text.
export default function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : part.startsWith("`") && part.endsWith("`") && part.length > 2 ? (
          <code key={i} className="inline-code">{part.slice(1, -1)}</code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/** Question text: the first line is the question, any further lines are a code snippet. */
export function QText({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const [lead, ...code] = text.split("\n");
  return (
    <>
      <p className={className} style={style}>{lead}</p>
      {code.length > 0 && <pre className="code-block">{code.join("\n")}</pre>}
    </>
  );
}
