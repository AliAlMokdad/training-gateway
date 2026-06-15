import type { LandingContent } from './types'

/**
 * ============================================================
 *  THE ONLY FILE THE NEXT AGENT NEEDS TO EDIT.
 *
 *  Replace the placeholder copy below with the final training
 *  name, descriptions, module names, and link. The structure is
 *  fixed and type-checked, so editing the words here cannot break
 *  the layout.
 *
 *  Quick start:
 *   1. Set TRAINING_URL to the real platform link.
 *   2. Set brand.name to the real training name.
 *   3. Replace the section copy + journey / feature / preview items.
 *
 *  Images live in /public — see README.md ("Replacing content").
 * ============================================================
 */

/** PLACEHOLDER: the destination of every primary CTA. Set this once. */
export const TRAINING_URL = '#'

/** Single CTA label, reused so every button stays consistent. */
const ENTER_LABEL = 'Enter the Training'

export const landingContent: LandingContent = {
  brand: {
    name: 'Meridian', // PLACEHOLDER: final training name
    kicker: 'Guided Learning',
  },

  hero: {
    eyebrow: 'A guided learning experience',
    headline: 'Cross the threshold into deliberate mastery.',
    headlineAccent: 'deliberate mastery',
    subheadline:
      'This is not a course you scroll through and forget. It is a guided journey, built to carry you from uncertainty to real, lasting capability, one deliberate step at a time.',
    trustLine: 'Structured. Human. Made for people who are serious about getting better.',
    cta: { label: ENTER_LABEL, href: TRAINING_URL },
    preview: {
      contextLabel: 'Your path',
      title: 'Foundations',
      activeStep: 'Lesson 2 of 6',
      progress: 38,
      upcoming: ['Practice', 'Reflection', 'Application'],
    },
  },

  transformation: {
    eyebrow: 'Why it matters',
    heading: 'Most learning leaves you with notes. This leaves you changed.',
    intro:
      'Real progress is not more information. It is structure, momentum, and the quiet confidence that you are actually moving forward.',
    before: {
      caption: 'Before',
      points: [
        'Scattered resources and open tabs',
        'No clear path or order',
        'Motivation that fades by week two',
        'Knowledge you can never quite apply',
      ],
    },
    after: {
      caption: 'After',
      points: [
        'One guided path, start to finish',
        'Progress you can see and measure',
        'Momentum that carries you through',
        'Skill you can use the same day',
      ],
    },
  },

  journey: {
    eyebrow: 'The journey',
    heading: 'Seven steps. One continuous path.',
    intro:
      'Every stop builds on the one before it, so you always know where you are and what comes next.',
    steps: [
      { id: 'orientation', label: 'Step One', name: 'Orientation', description: 'Get your bearings and see exactly where the path leads.' },
      { id: 'foundations', label: 'Step Two', name: 'Foundations', description: 'Build the core ideas everything else rests on, with nothing assumed.' },
      { id: 'practice', label: 'Step Three', name: 'Practice', description: 'Move from knowing to doing with guided, low-stakes repetition.' },
      { id: 'reflection', label: 'Step Four', name: 'Reflection', description: 'Pause to make the learning yours while it is still fresh.' },
      { id: 'application', label: 'Step Five', name: 'Application', description: 'Bring the skill into real situations that look like your world.' },
      { id: 'assessment', label: 'Step Six', name: 'Assessment', description: 'Check your progress with clarity, never pressure.' },
      { id: 'completion', label: 'Step Seven', name: 'Completion', description: 'Close the loop, earn your certificate, and leave ready.' },
    ],
  },

  experience: {
    eyebrow: 'Inside the experience',
    heading: 'A real product, not a page of links.',
    intro:
      'Every part of the platform is designed to keep you oriented, engaged, and moving toward the finish.',
    items: [
      { kind: 'dashboard', name: 'Dashboard', caption: 'See your whole journey at a glance and pick up exactly where you left off.' },
      { kind: 'lesson', name: 'Lesson player', caption: 'Calm, focused lessons you can read or listen to, at your own pace.' },
      { kind: 'journal', name: 'Reflection journal', caption: 'Capture insight in the moment and watch your thinking take shape.' },
      { kind: 'assessment', name: 'Assessment', caption: 'Short, fair checkpoints that show what landed and what to revisit.' },
      { kind: 'progress', name: 'Progress tracker', caption: 'Clear signals of how far you have come and what remains.' },
      { kind: 'certificate', name: 'Certificate', caption: 'A polished record of completion, ready to share.' },
      { kind: 'admin', name: 'Admin managed', caption: 'Content stays current, curated, and consistent for every learner.' },
    ],
  },

  features: {
    eyebrow: 'What makes it different',
    heading: 'Designed around how people actually learn.',
    intro: 'Not a folder of videos. A complete experience with the right support at every step.',
    items: [
      { icon: 'modules', title: 'Guided modules', description: 'A clear sequence that always tells you what to do next.' },
      { icon: 'interactive', title: 'Interactive lessons', description: 'Active learning that beats passive watching.' },
      { icon: 'reflection', title: 'Reflection moments', description: 'Built-in pauses that turn information into understanding.' },
      { icon: 'assessment', title: 'Quizzes and assessments', description: 'Low-pressure checks that make progress visible.' },
      { icon: 'progress', title: 'Progress tracking', description: 'Always know exactly how far you have come.' },
      { icon: 'journal', title: 'Personal journal', description: 'A private space to capture and revisit your thinking.' },
      { icon: 'certificate', title: 'Certificate of completion', description: 'A credible record of what you finished.' },
      { icon: 'language', title: 'Multilingual and RTL ready', description: 'Designed to welcome learners in their own language.' },
      { icon: 'mobile', title: 'Mobile friendly', description: 'A first-class experience on any device.' },
      { icon: 'admin', title: 'Admin managed content', description: 'Kept current and consistent behind the scenes.' },
    ],
  },

  trust: {
    eyebrow: 'Built to be trusted',
    heading: 'Quality you can feel in the first ten seconds.',
    points: [
      { title: 'Structured learning', description: 'A deliberate path, not a pile of content.' },
      { title: 'Secure access', description: 'Your progress and your space, protected.' },
      { title: 'Clear progress', description: 'No guessing where you stand.' },
      { title: 'Responsive design', description: 'Beautiful on phone, tablet, and desktop.' },
      { title: 'Built for real users', description: 'Shaped around how people actually learn.' },
      { title: 'Not a static PDF', description: 'A living product, not a basic LMS page.' },
    ],
  },

  finalCta: {
    eyebrow: 'The threshold',
    line: 'Your path is ready when you are.',
    cta: { label: ENTER_LABEL, href: TRAINING_URL },
    reassurance: 'It only takes one step to begin.',
  },

  footer: {
    note: 'A guided learning journey.',
    legal: 'Meridian', // PLACEHOLDER: brand name used in the copyright line
  },
}
