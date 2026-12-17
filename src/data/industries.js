/**
 * Industries we build for. Add a new object to add a new industry tab —
 * navigation, footer, enquiry forms and service pages all read from this list.
 * `demo` names the case study (projects.js) or demo dashboard shown on the tab.
 */
export const industries = [
  {
    slug: 'power-generation',
    title: 'Thermal Power Plants',
    icon: 'Zap',
    short: 'Boiler, turbine, mill, fan, air preheater and cooling tower monitoring, plant and fleet BI, and predictive maintenance for power stations.',
    intro:
      'A power station runs on hundreds of interacting systems, and small losses in each add up to real fuel cost. We turn the plant historian into live performance screens and predictive models, from the boiler and turbine to the whole fleet.',
    challenges: [
      'Heat-rate and efficiency losses found late',
      'Unplanned outages of fans, mills and other rotating equipment',
      'Soot blowing and other routine operations run on fixed schedules',
      'Fleet reporting compiled by hand every day',
    ],
    solutions: [
      { title: 'Boiler & turbine performance', text: 'Efficiency, heat rate and losses calculated live and compared with design.' },
      { title: 'Auxiliary equipment monitoring', text: 'Mills, ID/FD/PA fans, air preheaters and cooling towers on one screen each.' },
      { title: 'Predictive maintenance', text: 'Early warnings for fans, turbines and other critical assets, with time to plan.' },
      { title: 'Plant & fleet BI', text: 'Generation, PLF, fuel and auxiliary power from unit level to enterprise level.' },
    ],
    features: ['Boiler efficiency', 'Turbine heat rate', 'Mill monitoring', 'APH performance', 'Cooling tower', 'Fleet overview'],
    demo: 'soot-blower-effectiveness',
  },
  {
    slug: 'metals-aluminium',
    title: 'Aluminium & Metals',
    icon: 'Flame',
    short: 'Quality prediction, process monitoring and equipment health for smelters, carbon (anode) plants, steel and metals operations.',
    intro:
      'In metals production, quality is often confirmed by the lab hours after the product is made. We build soft sensors and process dashboards that predict quality earlier and show which process conditions drive it.',
    challenges: [
      'Quality known only from lab results, hours later',
      'Recipe and process changes made on experience',
      'High energy consumption with little visibility of where it goes',
      'Critical equipment without condition monitoring',
    ],
    solutions: [
      { title: 'Quality prediction', text: 'Predict properties such as anode density from process data, before lab results.' },
      { title: 'Process monitoring', text: 'Live views of paste plants, furnaces and lines against target conditions.' },
      { title: 'Recipe recommendations', text: 'Advice on the settings that keep the next batches within specification.' },
      { title: 'Energy & production BI', text: 'Consumption and output KPIs by line, shift and plant.' },
    ],
    features: ['Anode density prediction', 'Soft sensors', 'Batch quality tracking', 'Energy KPIs', 'Equipment health'],
    demo: 'anode-density-prediction',
  },
  {
    slug: 'manufacturing',
    title: 'Manufacturing Plants',
    icon: 'Factory',
    short: 'Line and machine monitoring, OEE and downtime analysis, production BI and predictive maintenance for manufacturing companies.',
    intro:
      'Manufacturing teams need to see what every line and machine is doing, why it stopped and what to fix first. We connect machine and production data to dashboards and models that make downtime and losses visible.',
    challenges: [
      'Downtime reasons recorded by hand, or not at all',
      'OEE calculated differently on every line',
      'Breakdowns of critical machines with no early warning',
      'Production reports compiled at the end of each day',
    ],
    solutions: [
      { title: 'Line & machine dashboards', text: 'Live status, output, rejects and stoppages for every line.' },
      { title: 'OEE & downtime analysis', text: 'Availability, performance and quality losses, with their causes.' },
      { title: 'Predictive maintenance', text: 'Condition monitoring and failure prediction for critical machines.' },
      { title: 'Production BI', text: 'Shift, day and month views for plant heads and leadership.' },
      { title: 'Paper & Excel to apps', text: 'Log sheets, checklists and shift reports that fill in, check and send themselves.' },
    ],
    features: ['OEE', 'Downtime analysis', 'Digital log sheets', 'Machine health', 'Energy monitoring', 'Shift reports'],
    demo: 'shop-floor-digital-logbook',
  },
  {
    slug: 'process-industries',
    title: 'Cement, Chemicals & Process',
    icon: 'FlaskConical',
    short: 'Process monitoring, energy performance and predictive maintenance for cement, chemicals and other continuous process plants.',
    intro:
      'Continuous process plants depend on kilns, mills, fans, pumps and heat exchangers running close to their best. We build performance dashboards and predictive models around that equipment and its energy use.',
    challenges: [
      'Specific energy consumption drifting without a clear cause',
      'Fans, mills and heat exchangers losing performance slowly',
      'Process upsets detected only after they affect quality',
      'Data spread across DCS, LIMS and spreadsheets',
    ],
    solutions: [
      { title: 'Equipment performance', text: 'Fans, mills, heat exchangers and cooling towers measured against design.' },
      { title: 'Energy monitoring', text: 'Specific energy and fuel consumption by section and product.' },
      { title: 'Early warning of upsets', text: 'Models that flag unusual process behaviour before it reaches quality.' },
      { title: 'Plant BI', text: 'One view of production, energy and availability for the whole site.' },
    ],
    features: ['Fan & mill performance', 'Heat exchanger fouling', 'Specific energy', 'Process anomaly detection'],
    demo: 'cooling-tower-performance',
  },
]

export const getIndustry = (slug) => industries.find((i) => i.slug === slug)
