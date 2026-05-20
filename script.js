// Funcion para cambiar entre estudiantes

function mostrar(id){

let cvs = document.querySelectorAll(".cv");

cvs.forEach(cv=>{
cv.classList.remove("activo");
});

document.getElementById(id).classList.add("activo");

}