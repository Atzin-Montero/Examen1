let tabla = document.getElementById("tareas")
let tarea = document.getElementById("tarea")
let NewText = ""
let OldText = tabla.innerHTML.toString()
let id = 0
function Agregar() {
    OldText = tabla.innerHTML.toString()
    id ++
    NewText = OldText + "<tr id = t" + id + "> <td>" + tarea.value.toString() 
    + "</td> <td><button onclick = Seleccionar(" + id + ")><img src = completada_no.png width=20 height=20 id = " + id + "></button></td> "
    +"<td><button onclick = Eliminar(" + id + ")><img src = eliminar.png width=20 height=20 id = " + id + "></button></td></tr>"
    tabla.innerHTML = NewText
}
function Seleccionar (id_tarea) {
    let imagen = document.getElementById(id_tarea)
    imagen.src = "completada.png"
}
function Eliminar (id_cosa) {
    let texto = document.getElementById("t" + id_cosa)
    texto.innerHTML = ""
}