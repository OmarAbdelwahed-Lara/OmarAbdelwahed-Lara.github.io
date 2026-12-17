import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Every project is one folder in src/content/projects/<project-name>/
 * containing an index.md file (plus any images that page uses).
 * The fields below are the "frontmatter" at the top of that index.md.
 */
export const CATEGORIES = [
  'CAD',
  'CFD',
  'FEA',
  'Thermodynamics',
  'Heat Transfer',
  'Mechanical Design',
  'Experimental',
  'MATLAB',
  'Manufacturing',
  'Mechatronics',
  'Multidisciplinary',
] as const;

export const GROUPS = {
  'mech-design': { title: 'Mechanical design & product development', blurb: 'Mechanisms, vehicles and parts, from CAD to prototype.' },
  mechatronics: { title: 'Mechatronics & automation', blurb: 'Sensors, motors and code working together.' },
  manufacturing: { title: 'Manufacturing case studies', blurb: 'From my co-op as a Production/Manufacturing Assistant at The STEAM Project, summer 2026. Numbers marked ~ are approximate.' },
  capstone: { title: 'Capstone', blurb: 'My senior interdisciplinary capstone, in progress.' },
  'thermal-fluid': { title: 'Thermal & fluid engineering', blurb: 'Thermodynamics and fluid mechanics, applied and measured.' },
  computational: { title: 'Computational engineering', blurb: 'Modelling and analysis in MATLAB.' },
  planned: { title: 'Up next: independent projects', blurb: "Self-directed design and simulation studies I'm planning. No results are shown until the work exists." },
} as const;

export const STATUSES = ['Planned', 'In progress', 'Completed'] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/projects', generateId: ({ entry }) => entry.replace(/\/index\.md$/, '') }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      type: z.enum(['professional', 'university', 'independent']),
      group: z.enum(['mech-design', 'mechatronics', 'manufacturing', 'capstone', 'thermal-fluid', 'computational', 'planned']),
      status: z.enum(STATUSES),
      categories: z.array(z.enum(CATEGORIES)).default([]),
      tools: z.array(z.string()).default([]),

      // "2025-04" or "April 2025" — leave empty until confirmed
      completed: z.string().optional().default(''),
      // e.g. "MECH 3xxx — Fluid Mechanics" — leave empty until confirmed
      course: z.string().optional().default(''),

      // "Individual" or "Team of 4" — leave empty until confirmed
      team: z.string().optional().default(''),
      myContribution: z.array(z.string()).default([]),
      teamContribution: z.array(z.string()).default([]),

      // true while the write-up still waits for your real materials
      writeupPending: z.boolean().default(false),

      // short line shown on the card when there is no cover image
      highlight: z.string().optional().default(''),
      cover: image().optional(),
      coverAlt: z.string().optional().default(''),

      // files placed in public/reports/, e.g. "/reports/wind-tunnel-report.pdf"
      downloads: z
        .array(z.object({ label: z.string(), file: z.string() }))
        .default([]),

      // true hides the page until there is real material to show
      hidden: z.boolean().default(false),
      featured: z.boolean().default(false),
      order: z.number().default(100),
    }),
});

export const collections = { projects };
