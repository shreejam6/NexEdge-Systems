/**
 * Portfolio: industrial case studies and demo dashboards.
 *
 * Client confidentiality: no client names, logos or real plant data appear on this site.
 * Case-study videos are walkthroughs recreated with sample data, and the demo dashboards
 * are copies of client screens with names removed and every value changed.
 *
 * `type` must honestly describe each entry:
 *   - 'client'   Problem solved for a client (client name withheld)
 *   - 'internal' Built by NexEdge Systems for its own use or as its own product
 *   - 'concept'  Concept demonstration showing how we would approach a problem
 *
 * `results` must only contain verified outcomes. Leave it empty otherwise.
 * `video`: { src, poster, duration, uploaded }.
 */
export const projectTypes = {
  client: { label: 'Client project', description: 'Solved for a client. Client name withheld.' },
  internal: { label: 'Internal product', description: 'Built by NexEdge Systems.' },
  concept: { label: 'Concept demonstration', description: 'Illustrates our approach — not a client engagement.' },
}

export const projectCategories = ['Predictive Maintenance', 'Process Monitoring', 'Quality Prediction', 'Recommendation System']

const video = (slug) => ({ src: `/work/${slug}.mp4`, poster: `/work/${slug}-poster.jpg`, duration: '0:58', uploaded: '2026-12-16', sample: true })

export const projects = [
  {
    slug: 'soot-blower-effectiveness',
    title: 'Soot Blower Effectiveness',
    type: 'client',
    category: 'Recommendation System',
    industry: 'Thermal Power Plants',
    video: video('soot-blower-effectiveness'),
    summary: 'Measuring whether every soot-blowing cycle actually cleans the boiler, and advising when each section should be blown.',
    overview:
      'Soot blowers keep boiler heat-transfer surfaces clean, but they usually run on fixed schedules. We built a system that calculates the cleanliness of each section from live plant data, scores every blowing cycle by how much heat transfer it recovered, flags weak blowers for maintenance and gives operators a blow / wait / skip recommendation per section.',
    challenge:
      'Fixed schedules over-blow clean sections, wasting steam and eroding tubes, while dirty sections wait. Nobody could see whether a given blowing cycle had worked.',
    solution:
      'Section-wise cleanliness factors from a heat-transfer model, an effectiveness score per blowing cycle, a short-term forecast of when each section crosses its limit, and recommendations on the operator dashboard.',
    technologies: ['Plant historian data', 'Heat-transfer modelling', 'Python', 'Live dashboards'],
    results: [],
  },
  {
    slug: 'anode-density-prediction',
    title: 'Anode Density Prediction',
    type: 'client',
    category: 'Quality Prediction',
    industry: 'Aluminium & Metals',
    video: video('anode-density-prediction'),
    summary: 'Predicting green anode density from process data for every batch, instead of waiting hours for lab results.',
    overview:
      'In a carbon plant, anode density is confirmed by lab tests long after the anodes are formed. We built a prediction model that estimates density for every batch from recipe and process data, shows which conditions drive it, warns before batches drift out of specification and recommends recipe corrections.',
    challenge:
      'Low-density anodes burn faster in the pots and raise carbon consumption, but the signal arrived from the lab too late to correct the process.',
    solution:
      'A machine-learning soft sensor trained on historical batch and lab data, validated against lab samples, with drivers, out-of-spec warnings and recipe advice on a live dashboard.',
    technologies: ['Machine learning', 'Soft sensors', 'Python', 'Live dashboards'],
    results: [],
  },
  {
    slug: 'turbine-efficiency-predictive-maintenance',
    title: 'Turbine Efficiency & Predictive Maintenance',
    type: 'client',
    category: 'Predictive Maintenance',
    industry: 'Thermal Power Plants',
    video: video('turbine-efficiency-predictive-maintenance'),
    summary: 'Live turbine cylinder efficiency against expected values, with early warnings from vibration and temperature trends.',
    overview:
      'We built a turbine performance and health system that calculates HP and IP cylinder efficiency and heat rate from live data, compares them with what the turbine should deliver at current conditions, and watches bearing vibration and temperatures for early signs of wear, with estimates of the time left before action limits are reached.',
    challenge:
      'Efficiency losses were found only in periodic performance tests, and vibration alarms triggered only once damage had started.',
    solution:
      'A thermodynamic performance model for expected values, anomaly detection and trend forecasting on condition signals, and condition-based maintenance advice on the dashboard.',
    technologies: ['Thermodynamic modelling', 'Anomaly detection', 'Python', 'Live dashboards'],
    results: [],
  },
  {
    slug: 'id-fan-breakdown-prediction',
    title: 'ID Fan Breakdown Prediction',
    type: 'client',
    category: 'Predictive Maintenance',
    industry: 'Thermal Power Plants',
    video: video('id-fan-breakdown-prediction'),
    summary: 'Predicting induced draft fan failures days ahead, so the repair can be planned instead of forcing a unit trip.',
    overview:
      'An ID fan failure forces a load reduction or a unit trip. We built models that learn the normal behaviour of each ID fan from bearing temperatures, vibration, motor current and damper position, detect early deviations, estimate failure risk and forecast when limits will be reached.',
    challenge:
      'Bearing and imbalance problems were visible in the data days before a failure, but were lost in alarm floods.',
    solution:
      'A normal-behaviour model per fan, an anomaly score per signal, a failure-risk estimate and an alert timeline that gives maintenance time to plan.',
    technologies: ['Machine learning', 'Anomaly detection', 'Python', 'Alerts & dashboards'],
    results: [],
  },
]

/**
 * Demo dashboards: interactive copies of screens we built for clients, with client
 * names removed and every value changed. Each opens at /demos/<slug>.html.
 */
export const dashboards = [
  { slug: 'fleet-overview', title: 'Fleet Overview', service: 'Business Intelligence', text: 'Generation, capacity and plant load factor across every plant and business unit, on one map.' },
  { slug: 'plant-overview', title: 'Plant Overview', service: 'Business Intelligence', text: 'All units of a power station: load, heat rate, auxiliary power and coal consumption.' },
  { slug: 'unit-overview', title: 'All Units Overview', service: 'Automation Dashboard', text: 'Unit-wise key parameters side by side, with min, average and current values.' },
  { slug: 'boiler-efficiency', title: 'Boiler Efficiency', service: 'Process Monitoring', text: 'Boiler efficiency by the heat-loss method, metal temperatures and air preheater parameters, design vs actual.' },
  { slug: 'mill-monitoring', title: 'Mill Monitoring', service: 'Process Monitoring', text: 'Every coal mill: flow, outlet temperature, current and the best mill combination for the load.' },
  { slug: 'air-preheater-performance', title: 'Air Preheater Performance', service: 'Process Monitoring', text: 'Gas-side efficiency, air leakage and X-ratio for both air preheaters.' },
  { slug: 'cooling-tower-performance', title: 'Cooling Tower Performance', service: 'Process Monitoring', text: 'Range, approach and cooling tower capability against design conditions.' },
].map((d) => ({ ...d, href: `/demos/${d.slug}.html`, poster: `/demos/posters/${d.slug}.webp` }))

export const getProject = (slug) => projects.find((p) => p.slug === slug)
export const getDashboard = (slug) => dashboards.find((d) => d.slug === slug)
