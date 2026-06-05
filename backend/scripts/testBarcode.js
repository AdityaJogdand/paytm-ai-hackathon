const { findProductByBarcode } = require("../services/inventoryService");

const product = findProductByBarcode("8901058862166");

console.log(product);