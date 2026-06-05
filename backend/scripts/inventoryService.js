const catalog = require("../data/barcodeCatalog.json");

function findProductByBarcode(barcode) {
  return catalog.find(
    (product) => product.barcode === barcode
  );
}

module.exports = {
  findProductByBarcode,
};