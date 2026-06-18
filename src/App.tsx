import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  ExternalLink,
  FileText,
  Gauge,
  Layers3,
  Mail,
  MapPin,
  Network,
  ShieldCheck,
} from 'lucide-react'
import { useEffect, type CSSProperties, type ReactNode } from 'react'
import './App.css'
import {
  alternanceFrame,
  atlasSignals,
  experiences,
  fieldNotes,
  getProjectBySlug,
  operationalCapabilities,
  profile,
  proofTypeLabels,
  proofs,
  projects,
  siteUrl,
  skillGroups,
  type Project,
} from './data/evidenceData'

type RouteMeta = {
  title: string
  description: string
  url: string
}

function App() {
  const path = normalizePath(window.location.pathname)
  useDocumentMeta(getRouteMeta(path))

  if (path.startsWith('/projets/')) {
    const project = getProjectBySlug(path.replace('/projets/', ''))
    return project ? <ProjectDetail project={project} /> : <NotFound />
  }

  if (path === '/') return <Portfolio />

  return <NotFound />
}

function normalizePath(path: string) {
  return path.length > 1 ? path.replace(/\/$/, '') : path
}

function getRouteMeta(path: string): RouteMeta {
  if (path.startsWith('/projets/')) {
    const project = getProjectBySlug(path.replace('/projets/', ''))
    if (project) {
      return {
        title: `${project.shortName} — Dossier infrastructure & cybersécurité`,
        description: project.summaryProof,
        url: `${siteUrl}${path}`,
      }
    }
  }

  return {
    title: 'Mathieu Kuhnapfel — Portfolio infrastructure & cybersécurité',
    description:
      'Architecture Evidence Atlas : preuves concrètes en infrastructure, systèmes, réseaux et cybersécurité opérationnelle.',
    url: siteUrl,
  }
}

function useDocumentMeta(meta: RouteMeta) {
  useEffect(() => {
    document.title = meta.title
    setMeta('name', 'description', meta.description)
    setMeta('property', 'og:title', meta.title)
    setMeta('property', 'og:description', meta.description)
    setMeta('property', 'og:url', meta.url)
    setMeta('name', 'twitter:title', meta.title)
    setMeta('name', 'twitter:description', meta.description)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = meta.url
  }, [meta.description, meta.title, meta.url])
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  const element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (element) element.content = content
}

function Portfolio() {
  return (
    <main className="site-shell">
      <SiteNav />
      <Hero />
      <EvidenceSystem />
      <Flagship />
      <ProjectsSection />
      <FieldNotesSection />
      <CapabilitySection />
      <AlternanceSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactFooter />
    </main>
  )
}

function SiteNav() {
  return (
    <nav className="site-nav" aria-label="Navigation principale">
      <a href="/" className="site-mark" aria-label="Accueil Mathieu Kuhnapfel">
        MK
      </a>
      <div>
        <a href="/#preuves">Preuves</a>
        <a href="/#dossier-phare">Dossier</a>
        <a href="/#projets">Projets</a>
        <a href="/#alternance">Cadre</a>
        <a href={`https://${profile.linkedin}`} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="nav-contact" href={`mailto:${profile.email}`}>
          Contact
        </a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="section-inner hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Atlas First / alternance septembre 2026</p>
          <h1>
            Mathieu Kuhnapfel <span>Concevoir. Isoler. Exploiter.</span>
          </h1>
          <p className="hero-lead">
            Je recherche une alternance cybersécurité / infrastructure. Mon axe : transformer des projets en preuves
            lisibles d’architecture, de sécurité opérationnelle et de run documenté.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href={`mailto:${profile.email}`}>
              <Mail size={18} />
              Me contacter
            </a>
            <a className="secondary-action" href="#preuves">
              <ShieldCheck size={18} />
              Voir les preuves
            </a>
            <a className="secondary-action" href="#projets">
              <FileText size={18} />
              Lire les dossiers
            </a>
          </div>
        </div>
        <aside className="hero-panel" aria-label="Carte de preuves recruteur">
          <div className="panel-topline">
            <span>Mini-atlas opérationnel</span>
            <strong>3 preuves</strong>
          </div>
          <AtlasMap />
          <div className="proof-chain">
            {atlasSignals.map((signal) => (
              <a key={signal.arc} href={signal.href}>
                <span>{signal.arc}</span>
                <strong>{signal.proof}</strong>
                <small>{signal.project}</small>
              </a>
            ))}
          </div>
          <dl>
            <div>
              <dt>Recherche</dt>
              <dd>Alternance cyber / infrastructure</dd>
            </div>
            <div>
              <dt>Cadre</dt>
              <dd>Sept. 2026 · 24 mois · 2 sem. / 5 sem.</dd>
            </div>
            <div>
              <dt>Preuves</dt>
              <dd>Gaston, Cisco, FitPick reliés par décisions, validation et livrables</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  )
}

function AtlasMap() {
  return (
    <div className="signal-map" aria-hidden="true">
      <svg viewBox="0 0 520 320">
        <path className="flow flow-cyan" d="M98 92 C180 52 268 68 334 118 S438 196 472 160" />
        <path className="flow flow-nickel" d="M78 230 C154 190 226 214 292 176 S412 112 460 118" />
        <path className="flow flow-amber" d="M128 156 C206 154 240 252 326 252 S420 226 460 246" />
      </svg>
      <span className="map-node node-core">
        <strong>Gaston</strong>
        <small>SI complet + run</small>
      </span>
      <span className="map-node node-cisco">
        <strong>Cisco</strong>
        <small>segmentation validée</small>
      </span>
      <span className="map-node node-fitpick">
        <strong>FitPick</strong>
        <small>produit repris</small>
      </span>
      <span className="map-check check-one">concevoir</span>
      <span className="map-check check-two">exploiter</span>
      <span className="map-check check-three">isoler</span>
    </div>
  )
}

function EvidenceSystem() {
  return (
    <section className="section-band evidence-system" id="preuves" aria-label="Système de preuves">
      <div className="section-inner">
        <div className="proof-heading">
          <div>
            <p className="eyebrow">Evidence system</p>
            <h2>Les preuves sont classées par usage, pas empilées comme une liste d’outils.</h2>
          </div>
          <p>Chaque preuve répond à quatre questions : problème, décision, résultat et signal recruteur.</p>
        </div>
        <div className="proof-category-grid">
          {(Object.keys(proofTypeLabels) as Array<keyof typeof proofTypeLabels>).map((type) => {
            const items = proofs.filter((proof) => proof.type === type)
            return (
              <article className="proof-category" key={type}>
                <span>{proofTypeLabels[type]}</span>
                <strong>{items.length} preuve{items.length > 1 ? 's' : ''}</strong>
                {items.slice(0, 2).map((proof) => (
                  <p key={proof.id}>{proof.title}</p>
                ))}
              </article>
            )
          })}
        </div>
        <div className="proof-detail-grid">
          {proofs.slice(0, 6).map((proof) => (
            <ProofCard proof={proof} key={proof.id} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProofCard({ proof }: { proof: (typeof proofs)[number] }) {
  const project = projects.find((item) => item.id === proof.project)
  return (
    <article className={`proof-detail proof-detail-${proof.project}`}>
      <div className="proof-detail-top">
        <span>{proofTypeLabels[proof.type]}</span>
        <strong>{project?.name}</strong>
      </div>
      <h3>{proof.title}</h3>
      <dl>
        <div>
          <dt>Problème</dt>
          <dd>{proof.problem}</dd>
        </div>
        <div>
          <dt>Décision</dt>
          <dd>{proof.decision}</dd>
        </div>
        <div>
          <dt>Résultat</dt>
          <dd>{proof.result}</dd>
        </div>
        <div>
          <dt>Signal recruteur</dt>
          <dd>{proof.recruiterSignal}</dd>
        </div>
      </dl>
    </article>
  )
}

function Flagship() {
  const project = projects[0]
  const steps = [
    ['Problème', 'Un SI large à rendre lisible et exploitable.'],
    ['Décision', 'Segmenter, documenter, superviser et prévoir la reprise.'],
    ['Architecture', 'Proxmox, VLAN, firewall, AD, GLPI, web, sauvegardes.'],
    ['Sécurité', 'Flux contrôlés, VPN, annuaire, audit et analyse des risques.'],
    ['Exploitation', 'Runbooks, supervision, maintenance, incidents, PRA/PCA.'],
    ['Validation', 'Livrables, procédures et preuves redessinées ou anonymisées.'],
    ['Résultat', 'Un dossier SI complet orienté entreprise.'],
  ]

  return (
    <section className="section-band flagship" id="dossier-phare">
      <div className="section-inner flagship-grid">
        <div className="flagship-copy">
          <p className="eyebrow">Pièce maîtresse</p>
          <h2>{project.name}</h2>
          <p>
            Gaston est le cœur de l’Atlas : un système complet où les choix d’architecture, de sécurité et
            d’exploitation sont reliés à des livrables concrets.
          </p>
          <a className="text-link" href={`/projets/${project.slug}`}>
            Ouvrir le dossier phare
            <ArrowRight size={18} />
          </a>
        </div>
        <div className="flagship-visual" aria-label="Atlas opérationnel du projet phare">
          <OperationalDiagram project={project} compact />
          <div className="flagship-proof-rail">
            {project.proofPoints.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="dossier-flow" aria-label="Lecture opérationnelle du projet phare">
            {steps.map(([label, text], index) => (
              <article key={label}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{label}</strong>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectsSection() {
  return (
    <section className="section-band projects" id="projets">
      <div className="section-inner">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Dossiers de preuves</p>
            <h2>Trois lectures complémentaires : exploiter, valider, livrer.</h2>
          </div>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" style={{ '--project-accent': project.accent } as CSSProperties}>
      <OperationalDiagram project={project} compact />
      <div className="project-content">
        <p className="eyebrow">{project.field}</p>
        <h3>{project.name}</h3>
        <p>{project.summaryProof}</p>
        <div className="card-result">
          <span>{project.resultLabel}</span>
          <strong>{project.resultText}</strong>
        </div>
        <div className="proof-tags">
          {project.proofPoints.slice(0, 6).map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <a href={`/projets/${project.slug}`} className="case-link">
          Lire le dossier
          <ArrowRight size={18} />
        </a>
      </div>
    </article>
  )
}

function FieldNotesSection() {
  return (
    <section className="section-band field-notes">
      <div className="section-inner">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Notes de terrain</p>
            <h2>Des notes courtes pour garder le portfolio humain.</h2>
          </div>
        </div>
        <div className="note-grid">
          {fieldNotes.map((note) => {
            const project = projects.find((item) => item.id === note.project)
            return (
              <article className="note-card" key={note.marker} style={{ '--project-accent': project?.accent } as CSSProperties}>
                <span>{note.marker} / {project?.name}</span>
                <h3>{note.title}</h3>
                <p><strong>Vérifié.</strong> {note.checked}</p>
                <p><strong>Documenté.</strong> {note.documented}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function CapabilitySection() {
  return (
    <section className="section-band capabilities">
      <div className="section-inner">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Ce que je peux prendre en charge en alternance</p>
            <h2>Des sujets concrets, utiles au run et à la sécurité opérationnelle.</h2>
          </div>
        </div>
        <div className="capability-grid">
          {operationalCapabilities.map(([title, proof]) => (
            <article key={title}>
              <CheckCircle2 size={20} />
              <h3>{title}</h3>
              <p>{proof}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function AlternanceSection() {
  return (
    <section className="section-band alternance" id="alternance">
      <div className="section-inner">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Cadre d’alternance</p>
            <h2>Un cadre clair : septembre 2026, 24 mois, rythme long en entreprise.</h2>
          </div>
          <a href={`mailto:${profile.email}`} className="text-link">
            Échanger
            <ArrowRight size={18} />
          </a>
        </div>
        <div className="alternance-grid">
          {alternanceFrame.map(([label, value, detail]) => (
            <article className="alternance-card" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceSection() {
  return (
    <section className="section-band experience">
      <div className="section-inner split">
        <div>
          <p className="eyebrow">Expérience</p>
          <h2>AltCorp crédibilise l’axe infra/cyber. INGEDUS crédibilise le terrain.</h2>
          <p className="section-lead">
            Ces expériences montrent ce qu’elles apportent à une entreprise qui cherche quelqu’un de fiable sur
            l’exploitation, le support, la documentation et la sécurité opérationnelle.
          </p>
        </div>
        <div className="experience-cards">
          {experiences.map((experience) => (
            <article className="experience-card" key={experience.company}>
              <div className="experience-top">
                <BriefcaseBusiness size={22} />
                <div>
                  <h3>{experience.company}</h3>
                  <strong>{experience.role}</strong>
                </div>
              </div>
              <p>{experience.context}</p>
              <p className="experience-detail">{experience.detail}</p>
              <div className="experience-columns">
                <EvidenceList title="Missions" items={experience.missions} />
                <EvidenceList title="Livrables" items={experience.deliverables} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillsSection() {
  return (
    <section className="section-band skills" id="competences">
      <div className="section-inner">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Compétences</p>
            <h2>Classées comme un recruteur les lit : systèmes, réseaux, sécurité, run, DevSecOps.</h2>
          </div>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="skill-tags">
                {group.items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectDetail({ project }: { project: Project }) {
  const { caseStudy } = project
  const projectProofs = proofs.filter((proof) => proof.project === project.id)
  const projectNote = fieldNotes.find((note) => note.project === project.id)

  return (
    <main className="site-shell project-page" style={{ '--project-accent': project.accent } as CSSProperties}>
      <SiteNav />
      <section className="project-hero">
        <div className="section-inner project-hero-grid">
          <div>
            <a className="back-link" href="/#projets">
              <ArrowLeft size={18} />
              Retour aux dossiers
            </a>
            <p className="eyebrow">{project.field}</p>
            <h1>{project.name}</h1>
            <p className="project-lead">{project.headline}</p>
            <p className="project-copy">{project.summaryProof}</p>
          </div>
          <aside className="project-proof">
            <span>{project.resultLabel}</span>
            <strong>{project.resultText}</strong>
            <p>{project.deliverable}</p>
            <OperationalDiagram project={project} compact />
          </aside>
        </div>
      </section>

      <section className="section-band recruiter-read">
        <div className="section-inner recruiter-grid">
          <article className="recruiter-card">
            <p className="eyebrow">Résumé recruteur en 20 secondes</p>
            <h2>{caseStudy.recruiterRead}</h2>
          </article>
          <article className="detail-block recruiter-proof-list">
            <div className="detail-block-title">
              <ShieldCheck size={22} />
              <h2>Ce que cela démontre</h2>
            </div>
            <EvidenceList items={caseStudy.recruiterProofs} />
          </article>
        </div>
      </section>

      <section className="section-band project-atlas">
        <div className="section-inner project-atlas-grid">
          <div>
            <p className="eyebrow">Architecture Evidence Atlas</p>
            <h2>Une lecture par flux, preuves et validations, sans visuel sensible brut.</h2>
            <div className="project-proof-stack">
              {projectProofs.map((proof) => (
                <ProofCard proof={proof} key={proof.id} />
              ))}
            </div>
          </div>
          <OperationalDiagram project={project} />
        </div>
      </section>

      <section className="section-band architecture">
        <div className="section-inner architecture-grid">
          <div>
            <p className="eyebrow">Architecture / périmètre</p>
            <h2>{caseStudy.architecture}</h2>
            <div className="meta-grid">
              <DetailBlock title="Contexte" icon={<FileText size={22} />}>
                <p>{caseStudy.context}</p>
              </DetailBlock>
              <DetailBlock title="Objectif" icon={<Gauge size={22} />}>
                <p>{caseStudy.objective}</p>
              </DetailBlock>
              <DetailBlock title="Rôle" icon={<ShieldCheck size={22} />}>
                <p>{caseStudy.role}</p>
              </DetailBlock>
            </div>
          </div>
          <OperationalDiagram project={project} />
        </div>
      </section>

      <section className="section-band decisions">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Décisions techniques</p>
              <h2>Les choix sont formulés comme des décisions vérifiables, pas comme une liste d’outils.</h2>
            </div>
          </div>
          <div className="decision-grid">
            {caseStudy.decisions.map((decision) => (
              <article key={decision.label}>
                <span>Décision</span>
                <h3>{decision.label}</h3>
                <p>{decision.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band run">
        <div className="section-inner run-grid">
          <DetailBlock title="Périmètre" icon={<Network size={22} />}>
            <EvidenceList items={caseStudy.perimeter} />
          </DetailBlock>
          <DetailBlock title="Sécurité" icon={<ShieldCheck size={22} />}>
            <EvidenceList items={caseStudy.security} />
          </DetailBlock>
          <DetailBlock title="Exploitation" icon={<Gauge size={22} />}>
            <EvidenceList items={caseStudy.operations} />
          </DetailBlock>
          <DetailBlock title="Technologies" icon={<Layers3 size={22} />}>
            <div className="skill-tags compact-tags">
              {caseStudy.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </DetailBlock>
        </div>
      </section>

      <section className="section-band visual-proofs">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Preuves visuelles limitées</p>
              <h2>Priorité aux schémas redessinés et aux extraits vérifiés, jamais aux captures sensibles brutes.</h2>
            </div>
          </div>
          <div className="visual-grid">
            {caseStudy.visualProofs.map((proof) => (
              <article key={proof.title}>
                <span className={`proof-status proof-status-${proof.status.replace('à ', '').replace(' ', '-')}`}>
                  {proof.status}
                </span>
                <h3>{proof.title}</h3>
                <strong>{proof.kind}</strong>
                <p>{proof.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {projectNote && (
        <section className="section-band field-notes project-note-section">
          <div className="section-inner">
            <article className="note-card project-note-card">
              <span>{projectNote.marker} / Note de terrain</span>
              <h2>{projectNote.title}</h2>
              <p><strong>Ce que j’ai vérifié.</strong> {projectNote.checked}</p>
              <p><strong>Ce que j’ai documenté.</strong> {projectNote.documented}</p>
              <p><strong>Ce que je referais mieux.</strong> {projectNote.betterNext}</p>
            </article>
          </div>
        </section>
      )}

      <section className="section-band outcome">
        <div className="section-inner outcome-grid">
          <article className="outcome-card">
            <p className="eyebrow">Livrables</p>
            <EvidenceList items={caseStudy.deliverables} />
          </article>
          <article className="outcome-card">
            <p className="eyebrow">Résultat</p>
            <h2>{caseStudy.result}</h2>
          </article>
          <article className="outcome-card muted-card">
            <p className="eyebrow">Limite honnête</p>
            <p>{caseStudy.honestLimit}</p>
          </article>
          <article className="outcome-card wide">
            <p className="eyebrow">Compétences démontrées</p>
            <div className="skill-tags">
              {caseStudy.demonstratedSkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        </div>
      </section>
      <ContactFooter />
    </main>
  )
}

function OperationalDiagram({ project, compact = false }: { project: Project; compact?: boolean }) {
  const labels =
    project.id === 'gaston'
      ? ['VLAN', 'pfSense', 'AD', 'GLPI', 'PBS', 'PRA']
      : project.id === 'cisco'
        ? ['Admin', 'Serveurs', 'Clients', 'Pentest', 'ACL', 'Audit']
        : ['React', 'API', 'JWT', 'Docker', 'CI/CD', 'Adoption']

  return (
    <div className={`diagram diagram-${project.id} ${compact ? 'diagram-compact' : ''}`} aria-hidden="true">
      <div className="diagram-grid">
        {labels.map((label, index) => (
          <span key={label} style={{ '--node-index': index } as CSSProperties}>
            {label}
          </span>
        ))}
      </div>
      <div className="diagram-line" />
    </div>
  )
}

function DetailBlock({ title, icon, children }: { title: string; icon?: ReactNode; children: ReactNode }) {
  return (
    <article className="detail-block">
      <div className="detail-block-title">
        {icon}
        <h2>{title}</h2>
      </div>
      {children}
    </article>
  )
}

function EvidenceList({ title, items }: { title?: string; items: string[] }) {
  return (
    <div className="evidence-list">
      {title && <h4>{title}</h4>}
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

function ContactFooter() {
  return (
    <footer className="portfolio-footer" id="contact">
      <div className="section-inner footer-inner">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Disponible pour échanger sur une alternance cybersécurité / infrastructure dès septembre 2026.</h2>
        </div>
        <div className="footer-links">
          <a href={`mailto:${profile.email}`}>
            <Mail size={18} />
            {profile.email}
          </a>
          <a href={`https://${profile.linkedin}`} target="_blank" rel="noreferrer">
            <ExternalLink size={18} />
            {profile.linkedin}
          </a>
          <span>
            <MapPin size={18} />
            {profile.location}
          </span>
        </div>
      </div>
    </footer>
  )
}

function NotFound() {
  return (
    <main className="site-shell project-page">
      <SiteNav />
      <section className="project-hero">
        <div className="section-inner">
          <a className="back-link" href="/">
            <ArrowLeft size={18} />
            Retour au portfolio
          </a>
          <h1>Page introuvable</h1>
          <p className="project-copy">Le dossier demandé n’existe pas ou a changé d’adresse.</p>
        </div>
      </section>
    </main>
  )
}

export default App
