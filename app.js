//Funcion para generar número entero random 
let NumeroSecreto=0;
let listaNumerosSorteados =[];
let intentos=0;
let NumeroMaximo=10;

function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*10)+1; 
    //si el número generado está incluido en la lista hacemos la operación sino no
    //aqui va a checkear si en la lista está registrado el valor
    // esto lo hace el "include"
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    //Si ya sorteamos todos los números podemos dar fin al juego
    if(listaNumerosSorteados.length==NumeroMaximo){
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    }else{
        if(listaNumerosSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto();
        }else{
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
        }

    }

    
}




//Funcion para asignar texto a las etiquetas de HTML indicadas
function asignarTextoElemento (elemento,texto){
    let elementoHTLM = document.querySelector(elemento);
    elementoHTLM.innerHTML = texto;
    return
}

//Funcion para obtener el numero ingresado al input
//1° el numero ingresado se asigna a la variable numeroDeUsuario
//el console.log se 
function verificarIntento (){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    //getElementbyId es obtener el elemento por su id en el index
    //console.log(typeof(NumeroSecreto));
    //console.log(NumeroSecreto);
    //console.log(typeof(numeroDeUsuario));
    console.log(numeroDeUsuario);
    //console.log(NumeroSecreto===numeroDeUsuario);
    console.log(intentos);
    if(numeroDeUsuario===NumeroSecreto){
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos===1)?'vez':'veces'}`);
        //con el getElementbyId buscó el id "reiniciar" y cada que se acierte el numero secreto se remueve la palabra disabled (atributo) del boton "nuevo juego"
        document.getElementById('reiniciar').removeAttribute('disabled')
    }else{

        //El usuario no acertó

        if(numeroDeUsuario>NumeroSecreto){
            asignarTextoElemento('p','El número secreto es menor');
        }else{
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
        //Despues de intentar, se limpia la caja" es decir asigno valor nulo para que automaticamente luego del intento se borre el contenido para el próximo intento hasta acertar
        limpiarCaja();
    }
    return
}

function limpiarCaja(){
    //el uso de # es porque en si nuestro identificador es un id del HTML al que le hemos puesto valorUsuario para diferenciarlo del resto
    //let valorCaja=document.querySelector('#valorUsuario');
    //valorCaja.value ='';
    document.querySelector('#valorUsuario').value='';
}

function condicionesIniciales(){
    asignarTextoElemento('h1','Juego del número secreto!');
    asignarTextoElemento('p',`Indica un número del 1 al ${NumeroMaximo}`);
    NumeroSecreto =generarNumeroSecreto(); 
    console.log(NumeroSecreto);  
    intentos=1;
}


function reiniciarJuego(){
    //Limpiar la caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números
    //Generar el número aleatorio   
    //Inicializar el número de intentos
    condicionesIniciales(); 
    //Deshabilitar el boton de nuevo juego
    //al colocar el set es para adicional la palabra disabled
    document.querySelector('#reiniciar').setAttribute('disabled','true')

}

//ponemos así para que se ejecuten las funciones establecidas
condicionesIniciales();

asignarTextoElemento('h1','Juego del número secreto!');
asignarTextoElemento('p','Indica un número del 1 al 10');