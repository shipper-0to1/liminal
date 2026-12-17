export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-8 mt-auto">
      <div className="page flex flex-col sm:flex-row items-center justify-between gap-3 !py-0 text-sm text-[var(--ink-muted)]">
        <p className="m-0">
          <span className="display text-[var(--ink-soft)]">Liminal</span>
          {' — '}spaces between places
        </p>
        <p className="m-0 text-xs">
          No accounts. No likes. Just atmosphere.
        </p>
      </div>
    </footer>
  )
}
