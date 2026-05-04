/**
 * Finds a specific animal by ID from the dataset.
 */
export const findAnimalById = (data, id) => {
  return data.find((a) => a.id === parseInt(id));
};

/**
 * Formats currency to BDT style.
 */
export const formatPrice = (price) => {
  return price ? `৳${price.toLocaleString()}` : "৳0";
};