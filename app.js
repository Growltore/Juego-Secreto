let numeroSecreto = 0
let parrafo = document.querySelector("p");
parrafo.innerHTML = "indica un numero del 1 al 10";
let intentos = 0;
let numeroMaximo = 10;
let listaNumerosSorteados = [];


function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los numeros
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento("p","ya se sortearon todos los numeros posibles")
        

    }else {
   

 // si el numero generado esta incluido en la lista
    if(listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();

    }else
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
        }
}

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
function verificarIntento() {
    
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    console.log(numeroSecreto);
    //console.log(numeroDeUsuario)
    //console.log(typeof(numeroSecreto));
    //console.log(typeof(numeroSecreto));

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento(`p`,`Acertaste el numero en ${intentos} ${(intentos === 1) ? `intento` : `intentos`}`);
        document.getElementById("reiniciar").removeAttribute("disabled");

    } else {
        if(numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento("p", "El numero secreto es menor");
        }else{
            asignarTextoElemento("p","El numero secreto es mayor");
        }
        intentos++;
        limpiarCaja();
    }


    return;
}

function limpiarCaja(){
    document.querySelector("#valorUsuario").value = "";;
}
function condicionesIniciales(){
asignarTextoElemento("h1","juego del numero secreto" );
asignarTextoElemento("p",`indica un numero del 1 al ${numeroMaximo}` );
numeroSecreto = generarNumeroSecreto();
intentos = 1;

}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.getElementById("reiniciar").setAttribute("disabled","true");



}
condicionesIniciales();
verificarLimiteIntentos();

