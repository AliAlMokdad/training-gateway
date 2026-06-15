/**
 * Content model for the landing page.
 *
 * Everything a non-developer agent needs in order to rebrand the page lives
 * in src/content/landing.ts and conforms to these types. Because the copy is
 * type-checked, a missing or misshaped field fails the build instead of
 * silently shipping a broken page.
 */

export interface Cta {
  /** Button label shown to the user. */
  label: string
  /** Destination URL. See TRAINING_URL in landing.ts. */
  href: string
}

export interface Brand {
  /** Final product / training name. PLACEHOLDER until provided. */
  name: string
  /** One or two words shown beside the name. */
  kicker: string
}

export interface HeroPreview {
  /** Small label at the top of the floating card (e.g. a section name). */
  contextLabel: string
  /** Title line inside the card. */
  title: string
  /** The currently active lesson/step label shown in the card. */
  activeStep: string
  /** Progress as a percentage, 0-100. */
  progress: number
  /** Upcoming step names rendered as a mini path. */
  upcoming: string[]
}

export interface Hero {
  eyebrow: string
  /** Full headline. The substring matching `headlineAccent` is highlighted. */
  headline: string
  /** Exact substring of `headline` to render in the accent treatment. */
  headlineAccent: string
  subheadline: string
  /** Small reassurance line under the CTA. */
  trustLine: string
  cta: Cta
  preview: HeroPreview
}

export interface BeforeAfter {
  caption: string
  points: string[]
}

export interface Transformation {
  eyebrow: string
  heading: string
  intro: string
  before: BeforeAfter
  after: BeforeAfter
}

export interface JourneyStep {
  /** Stable id used for React keys; not shown to users. */
  id: string
  /** Short label, e.g. "Step One". */
  label: string
  /** Step name, e.g. "Orientation". */
  name: string
  /** One-line description of the step. */
  description: string
}

export interface Journey {
  eyebrow: string
  heading: string
  intro: string
  steps: JourneyStep[]
}

/** Which miniature UI mock a preview card renders. */
export type PreviewKind =
  | 'dashboard'
  | 'lesson'
  | 'journal'
  | 'assessment'
  | 'progress'
  | 'certificate'
  | 'admin'

export interface ExperiencePreviewItem {
  kind: PreviewKind
  name: string
  caption: string
}

export interface ExperiencePreview {
  eyebrow: string
  heading: string
  intro: string
  items: ExperiencePreviewItem[]
}

/** Named icon used by the feature grid (maps to an SVG in components/icons). */
export type FeatureIcon =
  | 'modules'
  | 'interactive'
  | 'reflection'
  | 'assessment'
  | 'progress'
  | 'journal'
  | 'certificate'
  | 'language'
  | 'mobile'
  | 'admin'

export interface Feature {
  icon: FeatureIcon
  title: string
  description: string
}

export interface FeatureSection {
  eyebrow: string
  heading: string
  intro: string
  items: Feature[]
}

export interface TrustPoint {
  title: string
  description: string
}

export interface Trust {
  eyebrow: string
  heading: string
  points: TrustPoint[]
}

export interface FinalCta {
  eyebrow: string
  line: string
  cta: Cta
  reassurance: string
}

export interface Footer {
  /** Short line under the footer mark. */
  note: string
  /** Copyright holder placeholder. */
  legal: string
}

export interface LandingContent {
  brand: Brand
  hero: Hero
  transformation: Transformation
  journey: Journey
  experience: ExperiencePreview
  features: FeatureSection
  trust: Trust
  finalCta: FinalCta
  footer: Footer
}
