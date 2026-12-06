import type { Metadata } from 'next'
import Link from 'next/link'
import { PrintButton } from '@/components/PrintButton'
import { ResumeDoc } from '@/components/ResumeDoc'
import { ResumeFit } from '@/components/ResumeFit'
import { resume } from '@/lib/resume'

export const metadata: Metadata = {
  title: `Profile & Resume — ${resume.name}`,
  description: `${resume.name}'s developer resume: skills, communities, FiveM scripts, Discord bots, and web projects.`,
}

export default function ResumePage() {
  return (
    <main className="resume-page">
      <div className="resume-bar">
        <Link href="/" className="resume-back">
          ← Back to the site
        </Link>
        <PrintButton className="btn-dark" label="Print / Save PDF" />
      </div>
      <ResumeFit>
        <ResumeDoc />
      </ResumeFit>
    </main>
  )
}
