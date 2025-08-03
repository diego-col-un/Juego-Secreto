let numeroScreto= 0;
let intentos = 0;
let numerosSorteados = [];
let numeromaximo = 10;
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;

}
function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('NumeroUsuario').value);
    console.log(intentos);
    if (numeroUsuario === numeroScreto) {
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos ===1) ? 'vez' : 'veces'}`);    
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else
         {
            // El usuario no acertó
        if (numeroUsuario > numeroScreto) {
            asignarTextoElemento('p', 'Numero secreto es menor');
        } else {
            asignarTextoElemento('p', 'Numero secreto es mayor');
        }
         intentos ++;
         limpiarcaja();
    }
    return;
}

function GenerarAleatorio() {
    let numeroGenerado = Math.floor(Math.random()*numeromaximo)+1;
    console.log(numeroGenerado);
    console.log(numerosSorteados)
    if (numerosSorteados.length == numeromaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');
    } else {
        if (numerosSorteados.includes(numeroGenerado)) {
            return GenerarAleatorio();
        }else {
            numerosSorteados.push(numeroGenerado);
            return numeroGenerado;        
    } 
}
}
function limpiarcaja() {
    document.querySelector('#NumeroUsuario').value = '';

}
function condicionesiniciales() {
    
    asignarTextoElemento('h1', 'Juego del numero secreto!');
    asignarTextoElemento('p', `Indica un numero del 1 al ${numeromaximo}`);
    numeroScreto =GenerarAleatorio();
    intentos = 1;
}

function reiniciarjuego() {
    // Limpiar caja
    limpiarcaja();
    // Indicar mensaje de intervalo de numeros Generar el numero aleatorio
    condicionesiniciales();
    // Deshabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', true);

}


condicionesiniciales();