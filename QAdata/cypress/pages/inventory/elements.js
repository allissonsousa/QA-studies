export const elements = {
  cartCount: '[data-test="shopping-cart-badge"]',
  addToCart: (itemName) => `[data-test="add-to-cart-${transform(itemName)}"]`,
  removeFromCart: (itemName) => `[data-test="remove-${transform(itemName)}"]`,
};

function transform(itemName) {
  return itemName.replaceAll(" ", "-").toLowerCase();
}
