import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/lib/projects';
import { ChromaGrid } from './ChromaGrid';
import { DashboardModuleInteractions } from './DashboardModuleInteractions';
import { HomeScrollTransition } from './HomeScrollTransition';
import { MagneticDisciplineList } from './MagneticDisciplineList';
import { ParticleDune } from './ParticleDune';
import { ParticleMountain } from './ParticleMountain';
import { ProjectSpread } from '@/components/work/ProjectCard';

const disciplines = ['UI / UX Design', 'Product Design', 'Design Systems', 'Research', 'Interaction', 'Prototype'];

export function HomeLanding({ projects }: { projects: Project[] }) {
  return (
    <div className="dashboard-home">
      <HomeScrollTransition
        dashboard={<><header className="dashboard-home__nav">
        <span className="dashboard-home__brand"><i />Zephyr Lee</span>
        <nav aria-label="Primary navigation">
          <Link href="/work">01&nbsp; Work</Link>
          <Link href="/about">02&nbsp; About</Link>
          <Link href="/resume">03&nbsp; Note</Link>
          <Link href="/contact">04&nbsp; Contact</Link>
        </nav>
        <span>UI / UX Designer</span>
        <b aria-hidden="true">＋</b>
      </header>

      <main className="dashboard-home__grid">
        <DashboardModuleInteractions>
        <div className="dashboard-home__row dashboard-home__row--top">
          <aside className="dashboard-home__rail">
            <span>◎</span><small>01</small><i /><small>06</small>
          </aside>
          <section className="dashboard-home__hero-card dashboard-module">
            <h1>Zephyr</h1><b>＋</b>
            <MagneticDisciplineList items={disciplines} />
            <p>—<br /><br />31.2304° N<br />121.4737° E</p>
          </section>
          <section className="dashboard-home__terrain dashboard-module">
            <ParticleDune src="/home/dashboard/terrain.png" />
          </section>
        </div>

        <div className="dashboard-home__row dashboard-home__row--middle">
          <aside className="dashboard-home__scroll dashboard-module">Scroll to<br />explore<span>↓</span></aside>
          <section className="dashboard-home__systems dashboard-module">
            <div className="dashboard-globe" aria-hidden="true"><i /><b /><b /><b /></div>
            <div><h2>Systems<br />Thinking<br />—</h2><p>Building scalable<br />design languages<br />and digital systems.</p></div>
            <div className="dashboard-stack" aria-hidden="true"><i /><i /><i /><i /><b /><b /><b /></div>
          </section>
          <section className="dashboard-home__lee dashboard-module" data-portal-origin><strong>Lee</strong></section>
          <section className="dashboard-home__ux dashboard-module">
            <p>Strategy<br />Systems<br />Detail<br />Interface<br />Motion<br />Impact<br />—</p>
            <div><small>// Human centered</small><strong>UI/UX</strong><i /></div>
          </section>
        </div>

        <div className="dashboard-home__row dashboard-home__row--bottom">
          <section className="dashboard-home__landscape dashboard-module"><ParticleMountain src="/home/dashboard/landscape.png" /></section>
          <section className="dashboard-home__motion dashboard-module">
            <h2>Motion<br />Interface<br />Experience<br />—</h2><p>Bringing interaction<br />to life through<br />intent and timing.</p>
            <ol>{disciplines.map((_, index) => <li key={index}><span>{String(index + 1).padStart(2, '0')}</span><i className={index === 2 ? 'is-active' : ''} /></li>)}</ol>
          </section>
          <section className="dashboard-home__network dashboard-module"><Image src="/home/dashboard/network.png" alt="" fill sizes="20vw" /></section>
          <section className="dashboard-home__contact dashboard-module">
            <Link href="/work">View portfolio <span>⟶</span></Link>
            <p>Available for projects<br />hello@zephyrlee.com</p><small>© 2026 Zephyr Lee. All rights reserved.</small><i aria-hidden="true">✺</i>
          </section>
        </div>
        </DashboardModuleInteractions>
      </main></>}
      >
        <section className="lp-statement" aria-label="Approach">
        <span className="lp-eyebrow">Approach / 002</span>
        <p className="lp-statement__body">
          I work end-to-end — research, systems, and high-fidelity craft — turning complex products into calm, legible experiences people actually understand.
        </p>
      </section>
      </HomeScrollTransition>

      <section className="lp-work" aria-label="Selected work">
        <header className="lp-work__head">
          <span className="lp-eyebrow">Selected work / 003</span>
          <h2>Five products,<br />built end-to-end.</h2>
          <span className="lp-work__count">({String(projects.length).padStart(2, '0')})</span>
        </header>
        <ChromaGrid className="lp-work__list" radius={340} damping={0.45} fadeOut={0.6}>
          {projects.map((project, index) => (
            <ProjectSpread key={project.slug} project={project} index={index} />
          ))}
        </ChromaGrid>
      </section>

      <section className="lp-cap" aria-label="Capabilities">
        <div className="lp-cap__marquee" aria-hidden="true">
          <div className="lp-cap__track">
            {[...disciplines, ...disciplines].map((item, index) => <span key={`${item}-${index}`}>{item}<i>◇</i></span>)}
          </div>
        </div>
        <div className="lp-cap__ledger">
          <span className="lp-eyebrow">What I do / 004</span>
          <ul>{disciplines.map((item, index) => <li key={item}><em>{String(index + 1).padStart(2, '0')}</em><span>{item}</span></li>)}</ul>
        </div>
      </section>

      <section className="lp-closing" aria-label="Contact">
        <span className="lp-eyebrow">Get in touch / 005</span>
        <Link href="/contact" className="lp-closing__cta">Let’s build<br />something clear.<i>⟶</i></Link>
        <div className="lp-closing__links"><Link href="/work">Work</Link><Link href="/about">About</Link><Link href="/resume">Resume</Link><a href="mailto:zephyrlee639@gmail.com">Email</a></div>
      </section>
      <span className="sr-only">{projects.length} selected projects</span>
    </div>
  );
}
