//document.getElementsByTagName()[0].addEventListener("click", explica())
const lblForm = document.getElementsByTagName("legend")[0];
lblForm.addEventListener("click", explica);
function explica() {
    alert('Este es mi formulario');
}

const btnComprobar = document.getElementById("btnComprobar");
btnComprobar.addEventListener("click", comprobarIntereses);
//recuperamos el div donde queremos insertar el texto

let divResultado = btnComprobar.parentElement;
const btnBorrar = document.getElementById("btnLimpiarResultado");
btnBorrar.addEventListener("click", borrarResultado);

function comprobarIntereses() {
    let cbIntereses = document.getElementsByName("intereses");
    let interesesUsuario = [];
    for (elInteres of cbIntereses) {
        if (elInteres.checked) {
            interesesUsuario.push(elInteres);
        }
    }
    if (interesesUsuario.length > 0) {     
        //creamos el elemento que contendrá el texto
        let pResultado = document.createElement("p");
        //asignamose el texto al elemento que lo tiene que contener
        pResultado.textContent = "Tu primer interés es: " + interesesUsuario[0].value;
        //colocamos el nuevo elemento p en su sitio dentro del DOM
        divResultado.appendChild(pResultado);
        //alert('Tu primer interés es: ' + interesesUsuario[0].value);
        if (interesesUsuario.length > 1) {
            alert('Tu segundo interés es: ' + interesesUsuario[1].nextElementSibling.innerHTML);
        }
    }

}

function borrarResultado() {
    let pResultado = document.querySelector("div p")
    divResultado.removeChild(pResultado)
}


