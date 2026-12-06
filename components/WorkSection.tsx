'use client'

import { useState } from 'react'
import { content, type ProjectCategory } from '@/lib/content'
import { PosterCard } from './PosterCard'

type Filter = 'Featured' | 'All' | ProjectCategory
type LicenseFilter = 'All' | 'Free' | 'Paid' | 'WIP'

const FILTERS: Filter[] = ['Featured', 'All', 'Websites', 'Discord Bots', 'FiveM Scripts']
const LICENSES: LicenseFilter[] = ['All', 'Free', 'Paid', 'WIP']
const POSTER_TILTS = [-1.2, 1, -0.6, 1.4, -1]

export function WorkSection() {
  const [filter, setFilter] = useState<Filter>('Featured')
  const [license, setLicense] = useState<LicenseFilter>('All')

  const projects = content.projects.filter((p) => {
    if (filter === 'Featured') return p.featured
    if (filter !== 'All' && p.category !== filter) return false
    if (filter === 'FiveM Scripts' && license !== 'All' && p.priceType !== license) return false
    return true
  })

  return (
    <>
      <div className="work-bar">
        <div className="work-filters" role="tablist" aria-label="Filter projects by category">
          {FILTERS.map((f) => {
            const count =
              f === 'Featured'
                ? content.projects.filter((p) => p.featured).length
                : f === 'All'
                  ? content.projects.length
                  : content.projects.filter((p) => p.category === f).length
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                className={`work-pill${filter === f ? ' is-active' : ''}`}
                onClick={() => {
                  setFilter(f)
                  if (f !== 'FiveM Scripts') setLicense('All')
                }}
              >
                {f} <span>{count}</span>
              </button>
            )
          })}
        </div>

        {filter === 'FiveM Scripts' && (
          <div className="work-subfilters" role="group" aria-label="Filter FiveM scripts by license">
            {LICENSES.map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={license === l}
                className={`work-subpill${license === l ? ' is-active' : ''}`}
                onClick={() => setLicense(l)}
              >
                {l}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="posters">
        {projects.map((p, i) => (
          <PosterCard key={p.slug} project={p} index={i} tilt={POSTER_TILTS[i % POSTER_TILTS.length]} />
        ))}
      </div>
    </>
  )
}
