/**
 * Injects a schema.org JSON-LD block. Rendered server-side so crawlers that do not
 * execute JavaScript still see the structured data in the initial HTML.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is escaped for `<` to avoid breaking out of the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}
