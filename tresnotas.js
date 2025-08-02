const reandline = require('readline')

const rl = reandline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let notas = [];

function pedirnotas(n){
    rl.question(`ingresa la nota ${n}`, (respuesta) => {
        notas.push(parseFloat(respuesta));

        if(notas.lenght === 3) {
            const promedio = (notas[0] + notas[1] + notas[2]) / 3; 
            console.log(`el promedio es: ${promedio.toFixed(2)}`)
            rl.close();
        }
        else{
            pedirnotas(n + 1);
        }
    });
}

pedirnotas(1);