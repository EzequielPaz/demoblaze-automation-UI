const fs = require('fs');
const path = require('path');

function saveProductsToFile(products) {
  const filePath = path.join(__dirname, '../products.txt');

  let content = '';

  products.forEach(product => {
    content += `Producto: ${product.name}\n`;
    content += `Precio: ${product.price}\n`;
    content += `Link: ${product.link}\n`;
    content += `-----------------------------\n`;
  });

  fs.writeFileSync(filePath, content, 'utf-8');
  console.log('Archivo creado correctamente en:', filePath);
}

module.exports = { saveProductsToFile };