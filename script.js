/* --- VARIABLES GLOBALES --- */
let errores = { ap: false, av: false, poe: false, pf: false, pef: false };
// Credenciales fijas
const PASS_CORRECTA = "uapa2025"; 
const CODIGO_CORRECTO = "10002025";

/* --- FUNCIONES DE ACCESO (LOGIN) --- */
function validarEntrada() {
    // 1. Obtener los valores de los dos campos
    let codigoInput = document.getElementById('input-codigo').value;
    let passInput = document.getElementById('input-password').value;
    let errorMsg = document.getElementById('error-login');

    // 2. Validar que AMBOS sean correctos
    if (codigoInput === CODIGO_CORRECTO && passInput === PASS_CORRECTA) {
        // Ocultar login y mostrar sistema
        document.getElementById('pantalla-login').style.display = 'none';
        document.getElementById('pantalla-sistema').style.display = 'block';
    } else {
        // Mensaje de error genérico por seguridad
        errorMsg.innerText = "Código o contraseña incorrectos. Intente de nuevo.";
        
        // Animación de error
        let loginBox = document.getElementById('pantalla-login');
        loginBox.classList.add('shake');
        setTimeout(() => loginBox.classList.remove('shake'), 300);
    }
}

function cerrarSesion() {
    // Limpiar campos del sistema
    document.querySelectorAll('#pantalla-sistema input[type="number"]').forEach(input => input.value = "");
    document.getElementById('resultado').style.display = 'none';
    
    // Limpiar campos del login
    document.getElementById('input-codigo').value = "";
    document.getElementById('input-password').value = "";
    document.getElementById('error-login').innerText = "";
    
    // Volver al login
    document.getElementById('pantalla-sistema').style.display = 'none';
    document.getElementById('pantalla-login').style.display = 'block';
}

/* --- FUNCIONES DE LA CALCULADORA (Sin cambios importantes) --- */
function validarNota(elemento, maximo) {
    let valor = parseFloat(elemento.value);
    let idError = "error-" + elemento.id;
    let spanError = document.getElementById(idError);

    elemento.classList.remove('error');
    spanError.innerText = "";
    errores[elemento.id] = false;

    if (elemento.value === "") { checkBoton(); return; }

    if (valor < 0) {
        mostrarError(elemento, spanError, "No negativo");
    } else if (valor > maximo) {
        mostrarError(elemento, spanError, `Máximo ${maximo}`);
    }
    checkBoton();
}

function mostrarError(elemento, span, mensaje) {
    elemento.classList.add('error');
    span.innerText = mensaje;
    errores[elemento.id] = true;
    checkBoton();
}

function checkBoton() {
    let btn = document.getElementById('btn-calcular');
    let hayError = Object.values(errores).includes(true);
    btn.disabled = hayError;
}

function generarReporte() {
    let ap = parseFloat(document.getElementById('ap').value) || 0;
    let av = parseFloat(document.getElementById('av').value) || 0;
    let poe = parseFloat(document.getElementById('poe').value) || 0;
    let pf = parseFloat(document.getElementById('pf').value) || 0;
    let pef = parseFloat(document.getElementById('pef').value) || 0;

    let notaFinal = ap + av + poe + pf + pef;
    let letra = "";
    let estadoTexto = "";
    let claseEstado = "";

    if (notaFinal >= 90) { letra = "A"; estadoTexto = "APROBADO"; claseEstado = "aprobado"; }
    else if (notaFinal >= 80) { letra = "B"; estadoTexto = "APROBADO"; claseEstado = "aprobado"; }
    else if (notaFinal >= 70) { letra = "C"; estadoTexto = "APROBADO"; claseEstado = "aprobado"; }
    else if (notaFinal >= 60) { letra = "D"; estadoTexto = "REPROBADO"; claseEstado = "reprobado"; }
    else { letra = "F"; estadoTexto = "REPROBADO"; claseEstado = "reprobado"; }

    document.getElementById('resultado').style.display = 'block';
    let notaEl = document.getElementById('valor-nota');
    notaEl.innerText = notaFinal + " (" + letra + ")";
    notaEl.style.color = (notaFinal >= 70) ? "#155724" : "#721c24";

    let divEstado = document.getElementById('mensaje-estado');
    divEstado.innerText = estadoTexto;
    divEstado.className = "estado " + claseEstado;
}