const alumno = JSON.parse(sessionStorage.getItem("alumno"));

if (!alumno) {
    alert("No hay información para mostrar.");
    window.location.href = "index.html";
}

document.getElementById("nombre").textContent = alumno.nombre;
document.getElementById("matricula").textContent = alumno.matricula;
document.getElementById("curp").textContent = alumno.curp;
document.getElementById("plantel").textContent = alumno.plantel;
document.getElementById("promedio").textContent = alumno.promedio;
document.getElementById("estado").textContent = alumno.estado;
document.getElementById("folio").textContent = alumno.folio;
document.getElementById("timbrado").textContent =
    alumno.fechaTimbrado + " " + alumno.horaTimbrado;   