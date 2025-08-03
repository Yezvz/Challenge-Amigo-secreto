let listaAmigos=[];
let nombre;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function agregarAmigo(){
    nombre = document.getElementById('amigo').value.trim();

        let nombreMinus = nombre.toLowerCase();
    // Compara en minúsculas
    if (listaAmigos.some(amigo => amigo.toLowerCase() === nombreMinus)) {
        alert('amigo en la lista');
        limpiarCaja();
        return;
    }
    //poner nombres en el array
    if(nombre.trim() != ""){
    listaAmigos.push(nombre);
        
    document.getElementById('listaAmigos').innerText = listaAmigos.join('\n');
    limpiarCaja();
    }
     
else{
 alert('escriba un nombre');   
}
}
function sortearAmigo(){
   let A = document.getElementById('random').value;  
    A= Math.floor(Math.random()*listaAmigos.length);
    document.getElementById('resultado').innerText = listaAmigos[A];
    
    //asignarTextoElemento('ul','El amigo secreto es: '+ listaAmigos[A]);
    
}
//reiniciar juego
function reiniciarSorteo(){
    document.getElementById('reinicio').value;
    asignarTextoElemento('h2','Digite el nombre de sus amigos');
     listaAmigos.length = 0;
     document.getElementById('listaAmigos').innerText = listaAmigos;
     document.getElementById('resultado').innerText = listaAmigos;
     
   limpiarCaja();
}
function limpiarCaja() {
    document.querySelector('#amigo').value = '';
}