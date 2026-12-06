import { Connect } from '@/components/Connect'
import { ContactReveal } from '@/components/ContactReveal'
import { DragChip } from '@/components/DragChip'
import { Timeline } from '@/components/Timeline'
import { TimelineProgress } from '@/components/TimelineProgress'
import { FactIcon } from '@/components/icons'
import { IdCard } from '@/components/IdCard'
import { Nav } from '@/components/Nav'
import { ResumeDoc } from '@/components/ResumeDoc'
import { Reveals } from '@/components/Reveals'
import { Robot } from '@/components/Robot'
import { RightNow } from '@/components/RightNow'
import { Services } from '@/components/Services'
import { SkyHero } from '@/components/SkyHero'
import { StackBento } from '@/components/StackBento'
import { WorkSection } from '@/components/WorkSection'
import Link from 'next/link'
import { content } from '@/lib/content'

export default function Home() {
  return (
    <>
      <Nav />
      <Reveals />
      <Robot />
      <TimelineProgress />
      <ContactReveal />
      <main>
        <SkyHero />

        <section className="section about" id="about">
          <div className="container about-grid">
            <div className="reveal about-card">
              <IdCard />
            </div>
            <div className="reveal">
              <span className="chip">Hello!</span>
              <h2 className="section-title">
                A little <em>about me</em>
              </h2>
              <p className="section-lead">{content.bio}</p>
              <ul className="badges">
                {content.stack.map((s) => (
                  <DragChip key={s.name} name={s.name} icon={s.icon} color={s.color} />
                ))}
              </ul>
              <ul className="facts">
                {content.facts.map((f) => (
                  <li key={f.text}>
                    <span className="fact-icon">
                      <FactIcon name={f.icon} />
                    </span>
                    {f.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="container">
            <div className="section-head reveal">
              <span className="chip">Services</span>
              <h2 className="section-title">
                How I can <em>help</em>
              </h2>
              <p className="section-lead">Here&apos;s what I take on, and how a piece of work usually goes — simple, clear, zero-ms.</p>
            </div>
            <Services />
          </div>
        </section>

        <section className="section stack" id="stack">
          <div className="container">
            <div className="section-head reveal">
              <span className="chip">Toolbox</span>
              <h2 className="section-title">
                What I <em>build with</em>
              </h2>
            </div>
            <StackBento />
          </div>
        </section>

        <section className="section work" id="work">
          <p className="work-ghost" aria-hidden>
            Projects
          </p>
          <div className="container">
            <div className="section-head reveal">
              <span className="chip">Selected work</span>
              <h2 className="section-title">
                Things I&apos;ve <em>built</em>
              </h2>
            </div>
            <p className="play-hint play-hint--work">pick them up · tap to flip · read the case study</p>
            <WorkSection />
          </div>
        </section>

        <section className="section now" id="now">
          <div className="container">
            <div className="section-head reveal">
              <span className="chip">Right now</span>
              <h2 className="section-title">
                On the <em>workbench</em>
              </h2>
              <p className="section-lead">Recent releases and upcoming FiveM builds from Vertex Customs and my active projects.</p>
            </div>
            <RightNow />
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="container">
            <div className="section-head reveal">
              <span className="chip">Guilds &amp; Experience</span>
              <h2 className="section-title">
                Where I&apos;ve been <em>shipping</em>
              </h2>
            </div>
            <Timeline />
          </div>
        </section>

        <section className="section resume" id="resume">
          <div className="container resume-grid">
            <div className="reveal">
              <span className="chip">Resume &amp; Vault</span>
              <h2 className="section-title">
                The whole story, <em>on one page</em>
              </h2>
              <p className="section-lead">
                Skills, communities, FiveM scripts, Discord bots, and web projects in one printable sheet — or browse the Vertex Customs store.
              </p>
              <div className="resume-actions">
                <Link className="btn btn--red" href="/resume">
                  View full resume →
                </Link>
                <a className="btn btn--line" href={content.tebexStore} target="_blank" rel="noreferrer">
                  Visit Tebex Store ↗
                </a>
              </div>
            </div>
            <Link href="/resume" className="resume-preview reveal" aria-label="Open the full resume">
              <div className="resume-sheet" aria-hidden>
                <ResumeDoc preview />
              </div>
            </Link>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-moon" aria-hidden />
          <Connect />
          <figure className="quote reveal">
            <blockquote>
              <p>Make it work, make it right, make it fast.</p>
            </blockquote>
            <figcaption>— Kent Beck</figcaption>
          </figure>
          <footer className="footer">
            <span>
              © {new Date().getFullYear()} {content.name}
            </span>
            <span>{content.location}</span>
          </footer>
        </section>
      </main>
    </>
  )
}
