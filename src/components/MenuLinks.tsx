import type { SiteMenu } from '@/lib/types'

export default function MenuLinks({ menus, light = true }: { menus: SiteMenu[]; light?: boolean }) {
  if (!menus.length) return null
  return (
    <>
      {menus.map((m) => (
        <a
          key={m.id}
          href={m.pdf_url}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn ${light ? 'btn-light' : 'btn-dark'}`}
        >
          {m.title}
        </a>
      ))}
    </>
  )
}
