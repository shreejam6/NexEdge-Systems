/**
 * Industrial analytics services. Plain, serialisable data (icons are referenced by
 * name) so this list can later be served from a CMS or API unchanged.
 * `featured: true` services appear in the footer.
 */
export const services = [
  {
    slug: 'industrial-automation-dashboards',
    title: 'Industrial Automation Dashboards',
    homeTitle: 'Automation Dashboards',
    icon: 'Gauge',
    featured: true,
    short: 'Live operator and engineer screens built on your plant data: equipment status, alarms, KPIs and drill-down trends.',
    overview:
      'Control systems show thousands of tags, but operators and engineers need the few that matter, in context. We design and build automation dashboards on top of your DCS, SCADA, PLC and historian data, so each team sees live equipment status, the right KPIs and the trend behind every number.',
    problems: [
      'Operators scroll through many DCS and SCADA screens to piece together the state of one unit',
      'Engineers export historian data to spreadsheets to answer routine questions',
      'Alarm floods hide the few events that need attention',
      'Each plant, unit or shift reports the same KPI in a different way',
    ],
    deliverables: [
      'Screen design around how operators and engineers actually work',
      'Live overviews for plant, unit and equipment level',
      'KPI tiles with design vs actual and the trend behind every value',
      'Alarm and event views that rank what needs attention',
      'Deployment on your network, with role-based access',
    ],
    capabilities: ['DCS / SCADA / PLC data', 'Process historians', 'OPC UA & Modbus', 'Real-time KPI calculation', 'Alarm analytics', 'Role-based plant views'],
    useCases: [
      'Unit overview screens for a thermal power station',
      'Equipment status boards for a production line',
      'Shift-handover dashboards with the key events of the shift',
      'Energy and utilities monitoring across a manufacturing site',
    ],
    industries: ['power-generation', 'metals-aluminium', 'manufacturing', 'process-industries'],
  },
  {
    slug: 'process-monitoring-dashboards',
    title: 'Process Monitoring Dashboards',
    homeTitle: 'Process Monitoring',
    icon: 'Activity',
    featured: true,
    short: 'Performance monitoring of boilers, turbines, mills, fans, heat exchangers and process lines, against design values.',
    overview:
      'Process performance drifts slowly: fouling, wear, air leakage and changing raw material all cost efficiency long before an alarm goes off. We build process monitoring dashboards that calculate performance from live data, compare it with design and expected values, and show where losses are building up.',
    problems: [
      'Efficiency losses found only in periodic performance tests',
      'No live comparison of actual performance against design or best-achieved values',
      'Losses that cannot be traced to a specific piece of equipment',
      'Performance calculations kept in personal spreadsheets',
    ],
    deliverables: [
      'Performance calculations from live data (for example heat loss, heat rate and efficiency methods)',
      'Design vs actual comparison for every key parameter',
      'Equipment-level views: boiler, turbine, mills, air preheaters, cooling towers, fans and pumps',
      'Loss trees that show where efficiency is being lost',
      'Min / average / max trends behind every value',
    ],
    capabilities: ['Thermal performance calculations', 'Heat & mass balance', 'Equipment efficiency KPIs', 'Loss analysis', 'Soft sensors', 'Data validation'],
    useCases: [
      'Boiler efficiency monitoring by the indirect (heat-loss) method',
      'Mill, air preheater and cooling tower performance screens',
      'Turbine cylinder efficiency and heat-rate deviation',
      'Process line monitoring for a carbon or metals plant',
    ],
    industries: ['power-generation', 'metals-aluminium', 'process-industries'],
  },
  {
    slug: 'business-intelligence-dashboards',
    title: 'Business Intelligence Dashboards',
    homeTitle: 'BI Dashboards',
    icon: 'ChartColumnBig',
    featured: true,
    short: 'Plant and enterprise BI: generation, production, consumption, costs and KPIs across units, plants and business units.',
    overview:
      'Management needs one trusted view across plants, without waiting for daily reports to be compiled by hand. We build business intelligence dashboards that bring production, consumption, availability and cost data together, from unit level up to the whole enterprise.',
    problems: [
      'Daily and monthly reports compiled by hand from several systems',
      'Different plants reporting the same KPI in different ways',
      'No single view of performance across units, plants or business units',
      'Leadership decisions made on figures that are already a day old',
    ],
    deliverables: [
      'Enterprise, plant and unit overviews with drill-down',
      'KPI definitions agreed once and calculated the same way everywhere',
      'Today vs yesterday, month-to-date and year-to-date views',
      'Automated daily and monthly reports',
      'Role-based views for leadership, plant heads and engineers',
    ],
    capabilities: ['Data modelling', 'KPI standardisation', 'Power BI & custom web dashboards', 'SQL & data pipelines', 'Automated reporting', 'Drill-down & exports'],
    useCases: [
      'Fleet overview of generation and plant load factor across plants',
      'Plant overview of units, fuel consumption and auxiliary power',
      'Production and consumption KPIs for a manufacturing group',
      'Monthly management reporting that builds itself',
    ],
    industries: ['power-generation', 'metals-aluminium', 'manufacturing', 'process-industries'],
  },
  {
    slug: 'predictive-maintenance-recommendations',
    title: 'Predictive Maintenance & Recommendation Systems',
    homeTitle: 'Predictive Maintenance',
    icon: 'BrainCircuit',
    featured: true,
    short: 'Machine-learning and physics-based models that predict equipment failures and quality issues, and tell your teams what to do next.',
    overview:
      'Most failures and quality problems show up in plant data well before they happen. We build predictive maintenance and recommendation systems for industrial assets: models that learn normal behaviour, detect early deviations, estimate when limits will be reached and turn that into a clear recommendation for operators and maintenance teams.',
    problems: [
      'Unplanned trips and breakdowns of critical rotating equipment',
      'Maintenance planned by the calendar rather than by equipment condition',
      'Early warning signs lost in alarm floods',
      'Quality results that arrive from the lab hours after production',
    ],
    deliverables: [
      'Data review and a feasibility study on your historical data',
      'Anomaly detection and failure prediction models for critical assets',
      'Soft sensors that predict quality parameters before lab results',
      'Recommendations: what to do, on which equipment, and how soon',
      'Model monitoring and retraining as the plant changes',
    ],
    capabilities: ['Machine learning', 'Anomaly detection', 'Remaining useful life estimation', 'Physics + data hybrid models', 'Python & MLOps', 'Alerts to dashboards and email'],
    useCases: [
      'ID fan breakdown prediction',
      'Turbine efficiency and predictive maintenance',
      'Soot blower effectiveness and blowing advice',
      'Anode density prediction in a carbon plant',
    ],
    industries: ['power-generation', 'metals-aluminium', 'manufacturing', 'process-industries'],
  },
  {
    slug: 'shop-floor-automation',
    title: 'Shop Floor & Manual Process Automation',
    homeTitle: 'Shop Floor Automation',
    icon: 'Factory',
    featured: true,
    short: 'Replace paper log sheets, Excel registers and manual reports with simple apps for the shop floor: data entered once, checked, and reported automatically.',
    overview:
      'Much of a plant still runs on paper log sheets, Excel registers and reports built by hand at the end of every shift. We turn that manual work into simple web apps that run on a tablet or PC at the machine: readings are entered once and checked against limits, reports and alerts go out on their own, and every record is searchable. Where your machines already record the data, we read it directly instead.',
    problems: [
      'Readings written on paper and typed into Excel again the next day',
      'Shift and daily reports built by hand from several spreadsheets',
      'Downtime and rejects recorded as free text that nobody can analyse',
      'Checklists and sign-offs kept on paper files that are hard to audit',
      'Breakdowns reported by phone, with no record of when they were fixed',
    ],
    deliverables: [
      'A study of your current sheets, registers and reports, and what each one is used for',
      'Digital log sheets and forms with limit checks and required fields',
      'Automatic shift, daily and monthly reports by email, WhatsApp or PDF',
      'Downtime, OEE, rejects and checklist tracking with live dashboards',
      'Work orders and approvals tracked from request to closure',
      'Excel import of your old records and Excel export whenever you need it',
    ],
    capabilities: ['Digital log sheets & forms', 'Excel & report automation', 'OEE & downtime tracking', 'Checklists & approvals', 'Email / WhatsApp alerts', 'Tablet-friendly web apps'],
    useCases: [
      'Hourly production log sheet replaced by a tablet app',
      'Shift report that builds and sends itself at shift end',
      'Downtime reasons and Pareto for a machining line',
      'Start-of-shift safety checklist with supervisor sign-off',
      'Maintenance work orders raised from the shop floor',
    ],
    industries: ['manufacturing', 'metals-aluminium', 'process-industries', 'power-generation'],
  },
]

export const featuredServices = services.filter((s) => s.featured)
export const getService = (slug) => services.find((s) => s.slug === slug)
