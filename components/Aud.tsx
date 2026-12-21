import type { ReactNode } from 'react'

// Audience-specific copy. Both variants are always in the HTML (good for SEO); CSS on
// html[data-audience] shows one and hides the other with display:none, so the hidden one
// is also removed from the accessibility tree. Server-safe: no hooks.

/** Inline text that differs per audience. */
export function Aud({ agent, landlord }: { agent: ReactNode; landlord: ReactNode }) {
  return (
    <>
      <span className="aud aud--agent aud--inline">{agent}</span>
      <span className="aud aud--landlord aud--inline">{landlord}</span>
    </>
  )
}

/** A block that is only visible to one audience. */
export function AudBlock({ only, children, className = '' }: { only: 'agent' | 'landlord'; children: ReactNode; className?: string }) {
  return <div className={`aud aud--${only} ${className}`.trim()}>{children}</div>
}
