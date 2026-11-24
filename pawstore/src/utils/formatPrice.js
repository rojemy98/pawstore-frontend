function formatPrice(price) {
  return `₡${price.toLocaleString('es-CR')}`;
}

export default formatPrice;
