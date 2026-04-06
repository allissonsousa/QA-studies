export const elements = {
    cartItem: '[data-test="inventory-item"]',
    cartAdress: 'https://www.saucedemo.com/cart.html',
    btnRemove: (itemName) =>  `[data-test="remove-${transform(itemName)}"]`
}

function transform(itemName){
    return itemName.replaceAll(' ','-').toLowerCase();
}