const {
  findProductByBarcode,
} = require("../services/inventoryService");

const product = findProductByBarcode(
  "8901725999999"
);

console.log(product);