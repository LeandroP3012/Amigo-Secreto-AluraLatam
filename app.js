let amigos = [];

function asignarTextoElemento( elemento, texto ) {
  let elementoHTML = document.querySelector( elemento );
  elementoHTML.innerHTML = texto;
  return;
}

function limpiarCampo() {
  document.querySelector( '#amigo' ).value = '';
}

function agregarAmigo() {
  let inputAmigo = document.querySelector( '#amigo' );
  let nombre = inputAmigo.value.trim();

  if ( nombre === "" ) {
    alert( "Por favor, ingresa un nombre válido." );
    return;
  }

  if ( amigos.includes( nombre ) ) {
    alert( "Este nombre ya está en la lista." );
    return;
  }

  amigos.push( nombre );
  actualizarLista();
  limpiarCampo();
}

function actualizarLista() {
  let listaAmigos = document.querySelector( "#listaAmigos" );
  listaAmigos.innerHTML = "";

  for ( let i = 0; i < amigos.length; i++ ) {
    let nuevoElemento = document.createElement( "li" );
    nuevoElemento.textContent = amigos[ i ];
    listaAmigos.appendChild( nuevoElemento );
  }
}

function sortearAmigo() {
  if ( amigos.length === 0 ) {
    alert( "No hay nombres para sortear. Agrega al menos un amigo." );
    return;
  }


  let amigoSecreto = amigos[ Math.floor( Math.random() * amigos.length ) ];


  asignarTextoElemento( '#resultado', `<li>El amigo secreto es: <strong>${amigoSecreto}</strong></li>` );
}
