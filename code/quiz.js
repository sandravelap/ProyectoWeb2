//document.getElementsByTagName()[0].addEventListener("click", explica())
const lblForm = document.getElementsByTagName("legend")[0];
lblForm.addEventListener("click", explica);
function explica() {
        alert('Este es mi formulario');
}

const btnComprobar = document.getElementById("btnComprobar");
btnComprobar.addEventListener("click", comprobarIntereses);

function comprobarIntereses(){
    let cbIntereses = document.getElementsByName("intereses");
    let interesesUsuario = [];
    for (elInteres of cbIntereses){
        if (elInteres.checked()){
            interesesUsuario.push(elInteres);
        }
    }
    alert('Tu primer interés es: '+ interesesUsuario[0].value);
    alert('Tu segundo interés es: '+ interesesUsuario[1].innerHTML);
}


