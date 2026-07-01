const codigo = document.getElementById("codigo");
const letras = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generarCaptcha() {

    let texto = "";

    for (let i = 0; i < 5; i++) {
        texto += letras[Math.floor(Math.random() * letras.length)];
    }

    codigo.textContent = texto;
}

generarCaptcha();

document.getElementById("recargar").onclick = generarCaptcha;

document.getElementById("limpiar").onclick = () => {

    document.getElementById("matricula").value = "";
    document.getElementById("captcha").value = "";

    generarCaptcha();
};

document.getElementById("buscar").onclick = () => {

    const matricula = document.getElementById("matricula").value.trim().toUpperCase();
    const captcha = document.getElementById("captcha").value.trim().toUpperCase();

    if (matricula === "") {
        alert("Ingrese la matrícula.");
        return;
    }

    if (captcha !== codigo.textContent) {
        alert("Código de verificación incorrecto.");
        generarCaptcha();
        return;
    }

    fetch("alumnos.json")
        .then(res => res.json())
        .then(alumnos => {

            const alumno = alumnos.find(a => a.matricula === matricula);

            if (!alumno) {
                alert("No se encontró ningún certificado.");
                return;
            }

            sessionStorage.setItem("alumno", JSON.stringify(alumno));

            window.location.href = "certificado.html";

        });

};
// ===== Autocompletar matrícula desde el QR =====

const parametros = new URLSearchParams(window.location.search);

const matriculaQR = parametros.get("matricula");

if (matriculaQR) {

    document.getElementById("matricula").value = matriculaQR;

}