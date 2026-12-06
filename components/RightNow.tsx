import { content, type Project } from '@/lib/content'

const CAT_COLOR: Record<Project['category'], string> = {
  'FiveM Scripts': '#e3141e',
  'Discord Bots': '#5865f2',
  Websites: '#2f81f7',
}

const SHIPPED_SLUGS = ['trd-pvp-ban', 'trd-announcements', 'trd-loading-screen', 'vegacity-web', 'vegacity-bot']
const WIP_SLUGS = ['trd-queue', 'trd-chat', 'trd-bossmenu', 'trd-report', 'trd-territories']

function WorkbenchCard({ project }: { project: Project }) {
  const status = project.price ? `${project.priceType} · ${project.price}` : project.priceType ?? 'Live'
  const inner = (
    <>
      <span className="repo-name">
        <span className="repo-owner">{project.category} / </span>
        {project.title}
      </span>
      <span className="repo-desc">{project.tagline}</span>
      <span className="repo-meta">
        <span>
          <i style={{ background: CAT_COLOR[project.category] }} />
          {project.tech[0]}
        </span>
        <span>{status}</span>
      </span>
    </>
  )

  if (project.url) {
    return (
      <a className="repo reveal" href={project.url} target="_blank" rel="noreferrer">
        {inner}
      </a>
    )
  }

  return <div className="repo reveal">{inner}</div>
}

/** what's on the workbench: real shipped releases and active WIP builds from MADDY's portfolio */
export function RightNow() {
  const bySlug = new Map<string, Project>(content.projects.map((p) => [p.slug, p]))
  const shipped = SHIPPED_SLUGS.map((s) => bySlug.get(s)).filter((p): p is Project => !!p)
  const wip = WIP_SLUGS.map((s) => bySlug.get(s)).filter((p): p is Project => !!p)

  return (
    <div className="now-grid">
      <div>
        <h3 className="now-label">
          <span className="now-pulse" aria-hidden /> Recently shipped
        </h3>
        <div className="repos">
          {shipped.map((p) => (
            <WorkbenchCard key={p.slug} project={p} />
          ))}
        </div>
      </div>

      <div>
        <h3 className="now-label">In the works (WIP)</h3>
        <div className="repos">
          {wip.map((p) => (
            <WorkbenchCard key={p.slug} project={p} />
          ))}
        </div>
      </div>

      <p className="now-foot">
        Full script catalog on{' '}
        <a href={content.tebexStore} target="_blank" rel="noreferrer">
          vertex.tebex.io ↗
        </a>{' '}
        · {content.projects.length} total projects built
      </p>
    </div>
  )
}
