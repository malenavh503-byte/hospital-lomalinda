function actualizarFechaHora() {

    const ahora = new Date();

    const opcionesFecha = {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    };

    document.getElementById("fecha").textContent =
        ahora.toLocaleDateString("es-MX", opcionesFecha);

    document.getElementById("hora").textContent =
        ahora.toLocaleTimeString("es-MX");
}

actualizarFechaHora();

setInterval(actualizarFechaHora, 1000);
// ==========================
// INICIAR SESIÓN
// ==========================

function iniciarSesion(){

    let usuario = document.getElementById("usuario").value;
    let password = document.getElementById("password").value;

    if(usuario === "" || password === ""){

        alert("Por favor completa todos los campos.");
        return;

    }

    alert("¡Bienvenida " + usuario + "!");

    window.location.href = "index.html";
    localStorage.setItem("usuario", usuario);

}
function mostrarPassword(){

    let password = document.getElementById("password");

    if(password.type === "password"){
        password.type = "text";
    }else{
        password.type = "password";
    }

}
// ==========================
// EDITAR PERFIL
// ==========================

// ==========================
// EDITAR PERFIL
// ==========================

function editarPerfil(){

    document.getElementById("nombre").disabled = false;
    document.getElementById("edad").disabled = false;
    document.getElementById("sangre").disabled = false;
    document.getElementById("telefono").disabled = false;
    document.getElementById("correo").disabled = false;
    document.getElementById("alergias").disabled = false;
    document.getElementById("nss").disabled = false;

    alert("✏️ Ahora puedes editar tu información.");

}

function guardarPerfil(){

    document.getElementById("nombre").disabled = true;
    document.getElementById("edad").disabled = true;
    document.getElementById("sangre").disabled = true;
    document.getElementById("telefono").disabled = true;
    document.getElementById("correo").disabled = true;
    document.getElementById("alergias").disabled = true;
    document.getElementById("nss").disabled = true;

    localStorage.setItem("nombre", document.getElementById("nombre").value);
    localStorage.setItem("edad", document.getElementById("edad").value);
    localStorage.setItem("sangre", document.getElementById("sangre").value);
    localStorage.setItem("telefono", document.getElementById("telefono").value);
    localStorage.setItem("correo", document.getElementById("correo").value);
    localStorage.setItem("alergias", document.getElementById("alergias").value);
    localStorage.setItem("nss", document.getElementById("nss").value);

    alert("✅ Perfil actualizado correctamente.");

}

window.addEventListener("load", function(){

    if(localStorage.getItem("nombre")){
        document.getElementById("nombre").value = localStorage.getItem("nombre");
        document.getElementById("edad").value = localStorage.getItem("edad");
        document.getElementById("sangre").value = localStorage.getItem("sangre");
        document.getElementById("telefono").value = localStorage.getItem("telefono");
        document.getElementById("correo").value = localStorage.getItem("correo");
        document.getElementById("alergias").value = localStorage.getItem("alergias");
        document.getElementById("nss").value = localStorage.getItem("nss");
    }

});

// ==========================
// CHAT MÉDICO
// ==========================

function preguntaRapida(texto){

    document.getElementById("mensaje").value = texto;

    enviarMensaje();

}

function borrarChat(){

    document.getElementById("chatBox").innerHTML = `
        <div class="mensaje-bot">
            👨‍⚕️ Hola Elena 👋<br><br>
            Soy el asistente virtual del Hospital Loma Linda.<br><br>
            ¿En qué puedo ayudarte?
        </div>
    `;

}

    // El bot está escribiendo...
chat.innerHTML += `
    <div class="mensaje-usuario">
        👤 ${mensaje}
        <br>
        <small>${hora}</small>
    </div>
`;

entrada.value = "";

chat.scrollTop = chat.scrollHeight;

// Espera 1 segundo antes de responder
setTimeout(function(){

    document.getElementById("escribiendo").remove();

    chat.innerHTML += `
    <div class="mensaje-bot">
        ${respuesta}
        <br>
        <small>${hora}</small>
    </div>
`;

    chat.scrollTop = chat.scrollHeight;

localStorage.setItem("chatGuardado", chat.innerHTML);



},1000);



// ==========================
// MODO OSCURO
// ==========================

function cambiarModo(){

    document.body.classList.toggle("dark");

}
// ==========================
// CONFIRMAR CITA
// ==========================

function confirmarCita(){

    alert("✅ Tu cita ha sido agendada correctamente.");

}
// ==========================
// GRÁFICA PANEL ADMIN
// ==========================

if(document.getElementById("graficaCitas")){

const ctx = document.getElementById("graficaCitas");

new Chart(ctx,{

type:"bar",

data:{

labels:["Cardiología","Pediatría","Ginecología","Traumatología"],

datasets:[{

label:"Citas del mes",

data:[42,35,28,19]

}]

}

});

}
// ==========================
// CONTADORES ANIMADOS
// ==========================

const contadores = document.querySelectorAll(".contador");

contadores.forEach(contador => {

    const actualizar = () => {

        const objetivo = +contador.getAttribute("data-target");
        const actual = +contador.innerText;

        const incremento = Math.ceil(objetivo / 80);

        if(actual < objetivo){

            contador.innerText = actual + incremento;

            setTimeout(actualizar, 20);

        }else{

            contador.innerText = objetivo;

        }

    };

    actualizar();

});
// ==========================
// NOTIFICACIONES
// ==========================

function mostrarNotificaciones(){

    alert(
`🔔 NOTIFICACIONES

📅 Tienes una cita mañana a las 10:30 AM.

🧪 Tus resultados de laboratorio ya están disponibles.

💊 Recuerda tomar tu medicamento a las 8:00 PM.

¡Que tengas un excelente día!`
    );

}
// ==========================
// BUSCADOR DE MÉDICOS
// ==========================

function buscarDoctor(){

    let texto = document.getElementById("buscarDoctor").value.toLowerCase();

    let tarjetas = document.querySelectorAll(".doctor-card");

    tarjetas.forEach(function(tarjeta){

        let datos = tarjeta.getAttribute("data-doctor");

        if(datos.includes(texto)){
            tarjeta.style.display = "block";
        }else{
            tarjeta.style.display = "none";
        }

    });

}
// ==========================
// MENSAJES
// ==========================

function mostrarMensajes(){

    alert(
`📩 MENSAJES

🏥 Bienvenida al Portal del Paciente.

📅 Recuerda llegar 15 minutos antes de tu cita.

💙 Gracias por confiar en Hospital Loma Linda.`
    );

}
// ==========================
// FOTO DE PERFIL
// ==========================

function cambiarFoto(event){

    const archivo = event.target.files[0];

    if(!archivo){
        return;
    }

    const lector = new FileReader();

    lector.onload = function(e){

        document.getElementById("fotoPerfil").src = e.target.result;

        localStorage.setItem("fotoPerfil", e.target.result);

    };

    lector.readAsDataURL(archivo);

}

window.addEventListener("load", function(){

    const foto = localStorage.getItem("fotoPerfil");

    if(foto && document.getElementById("fotoPerfil")){

        document.getElementById("fotoPerfil").src = foto;

    }

});
// ==========================
// CERRAR SESIÓN
// ==========================

function cerrarSesion(){

    let salir = confirm("¿Deseas cerrar sesión?");

    if(salir){

        window.location.href = "login.html";

    }

}
// ==========================
// CARGAR CHAT GUARDADO
// ==========================

window.addEventListener("load", function(){

    const chat = document.getElementById("chatBox");

    if(chat){

        const conversacion = localStorage.getItem("chatGuardado");

        if(conversacion){

            chat.innerHTML = conversacion;

        }

    }

});
// ==========================
// BIENVENIDA DEL CHAT
// ==========================

window.addEventListener("load", function(){

    const bienvenida = document.getElementById("bienvenidaBot");

    if(bienvenida){

        const usuario = localStorage.getItem("usuario") || "Paciente";

        bienvenida.innerHTML = `
            👨‍⚕️ Hola <strong>${usuario}</strong> 👋<br><br>
            Soy el asistente virtual del Hospital Loma Linda.<br><br>
            ¿En qué puedo ayudarte hoy?
        `;

    }

});