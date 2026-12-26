// Only the file names are used; the PDFs themselves are served from /docs/.
const files = new Set(
  Object.keys(import.meta.glob("/public/docs/*.pdf", { query: "?url" })).map((path) =>
    path.slice(path.lastIndexOf("/") + 1),
  ),
);

/** Link to a PDF in public/docs/, or null while the file is missing. */
export const docHref = (file: string) => (files.has(file) ? `/docs/${file}` : null);
