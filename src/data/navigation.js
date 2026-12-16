/** Single-page navigation: every item points at a section anchor on the homepage. */
export const mainNav = [
  { label: 'Home', id: 'top' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services', menu: 'services' },
  { label: 'Industries', id: 'solutions', menu: 'solutions' },
  { label: 'Work', id: 'portfolio', menu: 'work' },
  { label: 'Dashboards', id: 'dashboards' },
  { label: 'Contact', id: 'contact' },
]

export const secondaryNav = []

export const legalNav = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms' },
]

/** Options shared by enquiry forms (kept here so a CRM can map them later). */
export const enquiryOptions = {
  industries: ['Thermal Power Plants', 'Aluminium & Metals', 'Steel', 'Cement, Chemicals & Process', 'Manufacturing', 'Other'],
}
