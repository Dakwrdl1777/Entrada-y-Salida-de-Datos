const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Ingresa el precio unitario: ', (precioStr) => {
  const precio = parseFloat(precioStr);

  if (isNaN(precio)) {
    console.log('El precio debe ser un número.');
    rl.close();
    return;
  }

  rl.question('Ingresa la cantidad de productos: ', (cantidadStr) => {
    const cantidad = parseInt(cantidadStr);

    if (isNaN(cantidad)) {
      console.log('La cantidad debe ser un número entero.');
    } else {
      const total = precio * cantidad;
      console.log(`El costo total es: $${total.toFixed(2)}`);
    }

    rl.close();
  });
});
