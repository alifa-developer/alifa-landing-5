/**
 * CMS HTML is written by admins and rendered with dangerouslySetInnerHTML. Formatting, links,
 * images and embeds are kept as they are; only executable parts are removed: <script> elements,
 * inline on*="" event handlers, iframe srcdoc and javascript:/vbscript:/data:text/html URLs (also when
 * entity-encoded). None of these exist in the content today.
 */
const SCRIPT_BLOCK = /<script\b[^>]*>[\s\S]*?<\/script\s*>/gi;
const SCRIPT_TAG = /<\/?script\b[^>]*>/gi;
const EVENT_HANDLER = /\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi;
const SRCDOC = /\ssrcdoc\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi;
const URL_ATTR = /\b(href|src|xlink:href|action|formaction)\s*=\s*(["'])([^"']*)\2/gi;

/** Decodes numeric/named entities and strips whitespace/control chars, as browsers do before reading a URL scheme. */
function urlScheme(value: string): string {
  return value
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);?/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)))
    .replace(/&colon;/gi, ":")
    .replace(/&tab;|&newline;/gi, "")
    .replace(/[\u0000-\u0020]/g, "")
    .toLowerCase();
}

function isExecutableUrl(value: string): boolean {
  const scheme = urlScheme(value);
  return scheme.startsWith("javascript:") || scheme.startsWith("vbscript:") || scheme.startsWith("data:text/html");
}

export function stripUnsafeHtml<T extends string | null | undefined>(html: T): T {
  if (!html) return html;
  return html
    .replace(SCRIPT_BLOCK, "")
    .replace(SCRIPT_TAG, "")
    .replace(/<[^>]+>/g, (tag) =>
      tag
        .replace(EVENT_HANDLER, "")
        .replace(SRCDOC, "")
        .replace(URL_ATTR, (attr, name, quote, value) => (isExecutableUrl(value) ? `${name}=${quote}#${quote}` : attr))
    ) as T;
}

/**
 * JSON for <script type="application/ld+json">. Escapes "<" so a "</script>" inside CMS text cannot
 * close the tag; JSON parsers (and search engines) read the \u003c escape as the same "<".
 */
export function safeJsonLd(data: unknown): string {
  // Typed like JSON.stringify: at runtime undefined in -> undefined out (renders nothing), as before.
  const json: string | undefined = JSON.stringify(data);
  return (json === undefined ? json : json.replace(/</g, "\\u003c")) as string;
}
