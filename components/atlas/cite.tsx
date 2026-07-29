import { getSource, sources } from "@/lib/sources"

export function Cite({ ids }: { ids: string[] }) {
  const items = ids.map((id) => getSource(id)).filter(Boolean)
  if (!items.length) return null
  return (
    <p className="mt-3 text-xs leading-relaxed text-[#071009]/45">
      Source
      {items.length > 1 ? "s" : ""}:{" "}
      {items.map((s, i) => (
        <span key={s!.id}>
          {i > 0 ? "; " : ""}
          <a
            href={s!.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#102818] underline-offset-2 hover:underline"
          >
            {s!.org} — {s!.title}
          </a>
        </span>
      ))}
      .
    </p>
  )
}

export function SourceList({ ids }: { ids?: string[] }) {
  const entries = ids
    ? ids.map((id) => getSource(id)).filter(Boolean)
    : sources

  return (
    <ul className="mt-6 space-y-3">
      {entries.map((s) =>
        s ? (
          <li key={s.id} className="text-sm text-[#071009]/60">
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#102818] hover:underline"
            >
              {s.org}: {s.title}
            </a>
            <span className="block text-xs text-[#071009]/40">
              Accessed {s.accessed}
            </span>
          </li>
        ) : null
      )}
    </ul>
  )
}
