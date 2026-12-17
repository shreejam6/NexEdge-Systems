/**
 * Search-focused service landing pages (/services/<slug>).
 *
 * Plain data (no JSX) so it is shared by the React pages and by the
 * build-time scripts that pre-render HTML and generate sitemap.xml.
 * Page body content comes from services.js; this file adds
 * the search title, meta description, H1 and FAQs for each page.
 */
import { services } from './services.js'

export const CITY = 'Pune'

/** Shared answers, phrased without promises we can't back up. */
const costFaq = (name) => ({
  q: `How much does a ${name.toLowerCase()} project cost?`,
  a: 'It depends on the scope: the number of plants, units and equipment covered, the data sources to connect and the models involved. After a short introductory call we share a clear proposal with the scope, timeline and cost before any work starts.',
})
const dataFaq = {
  q: 'Does our plant data leave our network?',
  a: 'It does not have to. Dashboards and models can run on servers inside your network, connected to your historian and control systems with read-only access. We agree the hosting and security set-up with your IT and OT teams before any work starts.',
}
const locationFaq = {
  q: 'Where is NexEdge Systems based?',
  a: 'NexEdge Systems is based in Pune, Maharashtra, and works with plants across India. You can reach the team by phone or at admin@nexus-tech.co.in.',
}

/** Per-page search metadata and one service-specific FAQ. */
const meta = {
  'industrial-automation-dashboards': {
    title: 'Industrial Automation Dashboards | SCADA & Historian Dashboards',
    h1: 'Industrial Automation Dashboards',
    description: 'Industrial automation dashboards built on DCS, SCADA, PLC and historian data: live plant, unit and equipment views, KPIs, alarms and drill-down trends.',
    faq: {
      q: 'Which systems can the dashboards read data from?',
      a: 'Process historians, DCS and SCADA systems, PLCs (for example over OPC UA or Modbus) and SQL databases. We review your data sources first and propose the simplest reliable connection.',
    },
  },
  'process-monitoring-dashboards': {
    title: 'Process Monitoring Dashboards | Boiler, Turbine & Equipment Performance',
    h1: 'Process Monitoring Dashboards',
    description: 'Process and performance monitoring dashboards: boiler efficiency, turbine heat rate, mills, fans, air preheaters and cooling towers, calculated live against design.',
    faq: {
      q: 'Are performance calculations done to recognised methods?',
      a: 'Yes. Calculations follow the methods your plant already uses, for example heat-loss methods for boiler efficiency, and are agreed with your performance team before they go live.',
    },
  },
  'business-intelligence-dashboards': {
    title: 'Business Intelligence Dashboards for Plants & Manufacturing',
    h1: 'Business Intelligence Dashboards for Industry',
    description: 'BI dashboards for power plants and manufacturing companies: production, generation, consumption and cost KPIs from unit level to the whole enterprise.',
    faq: {
      q: 'Can you work with Power BI, or do you build custom dashboards?',
      a: 'Both. We build in Power BI where your team already uses it, and as custom web dashboards where you need live plant data, special visuals or screens for the control room.',
    },
  },
  'predictive-maintenance-recommendations': {
    title: 'Predictive Maintenance & Recommendation Systems for Industrial Assets',
    h1: 'Predictive Maintenance & Recommendation Systems',
    description: 'Predictive maintenance and recommendation systems for industrial assets: failure prediction, anomaly detection, quality soft sensors and clear advice for your teams.',
    faq: {
      q: 'How much historical data do you need?',
      a: 'It depends on the equipment and the problem. We start with a short feasibility study on the data you already have, and tell you honestly whether it is enough before any model is built.',
    },
  },
  'shop-floor-automation': {
    title: 'Shop Floor Automation | Replace Excel & Paper Log Sheets',
    h1: 'Shop Floor & Manual Process Automation',
    description: 'Shop floor automation for manufacturing plants: digital log sheets, automatic shift reports, downtime and OEE tracking, checklists and work orders in place of paper and Excel.',
    faq: {
      q: 'Can we keep using Excel?',
      a: 'Yes. We can import your existing Excel records, and every report can be downloaded to Excel. The difference is that nobody has to retype readings or build the report by hand.',
    },
  },
}

const fromService = (s) => ({
  slug: s.slug,
  name: s.title,
  shortName: s.homeTitle ?? s.title,
  icon: s.icon,
  summary: s.short,
  overview: s.overview,
  problems: s.problems,
  deliverables: s.deliverables,
  capabilities: s.capabilities,
  useCases: s.useCases,
  industries: s.industries,
  kind: 'service',
})

/** Every service landing page, in menu order. */
export const servicePages = services.map(fromService).map((p) => {
  const m = meta[p.slug]
  return {
    ...p,
    path: `/services/${p.slug}`,
    seoTitle: m.title,
    h1: m.h1,
    description: m.description,
    faqs: [m.faq, dataFaq, costFaq(p.name), locationFaq],
  }
})

export const getServicePage = (slug) => servicePages.find((p) => p.slug === slug)

/** Home page search metadata. */
export const homeSeo = {
  title: 'NexEdge Systems | Industrial Automation, Process Monitoring & Predictive Maintenance',
  description:
    'NexEdge Systems builds industrial automation dashboards, process monitoring, business intelligence, predictive maintenance and shop floor automation for power plants, metals and manufacturing companies.',
}
