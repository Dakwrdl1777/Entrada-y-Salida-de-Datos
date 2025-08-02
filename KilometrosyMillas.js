const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Ingresa los kilómetros: ', (respuesta) => {
  const km = parseFloat(respuesta);
  if (isNaN(km)) {
    console.log('Por favor ingresa un número válido.');
  } else {
    const millas = km * 0.621371;
    console.log(`${km} kilómetros son ${millas.toFixed(2)} millas.`);
  }
  rl.close();
});
