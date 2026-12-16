/**
 * NexEdge Systems products. The industrial site has none yet: the home page shows
 * demo dashboards instead (projects.js). Add an object here to launch a product.
 */
export const products = []

export const getProduct = (slug) => products.find((p) => p.slug === slug)

/** Ready-to-deliver offerings. They also appear in the contact form's "Service Required" list. */
export const productSolutions = []

export const getProductSolution = (slug) => productSolutions.find((p) => p.slug === slug)
