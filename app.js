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
function enviarMensaje(){

    let entrada = document.getElementById("mensaje");
    let mensaje = entrada.value.trim();

    if(mensaje === ""){
        return;
    }

    let chat = document.getElementById("chatBox");

    const hora = new Date().toLocaleTimeString("es-MX",{
hour:"2-digit",
minute:"2-digit"
});

chat.innerHTML += `
<div class="mensaje-usuario">
👤 Tú<br>
${mensaje}
<br>
<small>${hora}</small>
</div>
`;

    let texto = mensaje.toLowerCase();
    let respuesta = "";

    if(texto.includes("hola") || texto.includes("buenos días") || texto.includes("buenas")){
        respuesta = "👨‍⚕️ ¡Hola! Soy el asistente virtual del Hospital Loma Linda. ¿En qué puedo ayudarte?";
    }

    else if(texto.includes("cita")){
        respuesta = "📅 Puedes agendar una cita desde el apartado 'Citas' del menú principal.";
    }

    else if(texto.includes("doctor") || texto.includes("médico")){
        respuesta = "👨‍⚕️ Contamos con especialistas en Medicina General, Cardiología, Pediatría, Ginecología y Traumatología.";
    }

    else if(texto.includes("laboratorio")){
        respuesta = "🧪 Tus resultados de laboratorio pueden consultarse desde el apartado 'Laboratorio'.";
    }

    else if(texto.includes("urgencia") || texto.includes("emergencia")){
        respuesta = "🚑 Si se trata de una emergencia acude inmediatamente al área de Urgencias o llama al 911.";
    }

    else if(texto.includes("gracias")){
        respuesta = "💙 Con gusto. Estoy para ayudarte.";
    }

    else if(texto.includes("horario")){
        respuesta = "🕒 El Hospital Loma Linda brinda atención las 24 horas en Urgencias.";
    }

    else if(texto.includes("dirección") || texto.includes("ubicación")){
        respuesta = "📍 Hospital Loma Linda. Consulta la ubicación desde la sección de contacto.";
    }
else if(
texto.includes("dolor de cabeza") ||
texto.includes("me duele la cabeza") ||
texto.includes("migraña")
){
    respuesta = `
🩺 Entiendo que tienes dolor de cabeza.

Para orientarte mejor necesito saber:

• ¿Cuántos años tienes?
• ¿El dolor es leve, moderado o intenso?
• ¿Tienes fiebre?
• ¿Presentas vómito o visión borrosa?

Respóndeme esas preguntas y con gusto te orientaré.
`;
}

else if(
texto.includes("tengo") &&
texto.includes("años")
){
    respuesta = `
Gracias por la información. 😊

Si eres mayor de edad y el dolor es leve o moderado, puedes considerar un medicamento de venta libre como Paracetamol o Ibuprofeno, siguiendo siempre las indicaciones del envase y evitando tomarlo si eres alérgico o tu médico te ha indicado no usarlo.

💧 Descansa.
🥤 Mantente hidratado.
😴 Procura dormir lo suficiente.

🚑 Si el dolor es muy intenso, apareció de forma repentina o se acompaña de fiebre alta, dificultad para hablar, debilidad, convulsiones o pérdida del conocimiento, acude inmediatamente al servicio de Urgencias.
`;
}

else if(
texto.includes("tos")
){
    respuesta = `
🤧 Para ayudarte con la tos necesito saber:

• ¿Cuántos años tienes?
• ¿La tos es seca o con flemas?
• ¿Desde hace cuántos días comenzó?
• ¿Tienes fiebre o dificultad para respirar?
`;
}

else if(
texto.includes("gripa") ||
texto.includes("gripe")
){
    respuesta = `
🤒 Parece que presentas síntomas de gripe.

Por favor dime:

• ¿Qué edad tienes?
• ¿Tienes fiebre?
• ¿Tienes dolor de garganta?
• ¿Tienes congestión nasal?
• ¿Cuántos días llevas así?
`;
}

else if(
texto.includes("fiebre") ||
texto.includes("calentura")
){
    respuesta = `
🌡️ Para orientarte necesito saber:

• ¿Cuántos años tienes?
• ¿Cuál es tu temperatura?
• ¿Desde cuándo tienes fiebre?

Mientras tanto procura mantenerte hidratado y descansar.

Si la temperatura supera los 39°C o presentas dificultad para respirar, convulsiones o confusión, acude inmediatamente a Urgencias.
`;
}
else if(
texto.includes("dolor de garganta")
){
    respuesta=`
😷 El dolor de garganta puede deberse a una infección viral o bacteriana.

• ¿Cuántos años tienes?
• ¿Tienes fiebre?
• ¿Te duele al tragar?
• ¿Desde cuándo comenzaron los síntomas?
`;
}

else if(
texto.includes("diarrea")
){
    respuesta=`
🚰 Si tienes diarrea:

💧 Bebe abundantes líquidos.

🥣 Come alimentos ligeros.

Evita alimentos grasosos.

Si hay sangre en las evacuaciones o dura más de 48 horas, acude a Urgencias.

¿Cuántos años tienes?
`;
}

else if(
texto.includes("vomito") ||
texto.includes("vómito")
){
    respuesta=`
🤢 El vómito puede provocar deshidratación.

• Toma pequeños sorbos de agua.

• Evita alimentos pesados.

• ¿Cuántos años tienes?

Si no puedes retener líquidos o vomitas sangre, acude a Urgencias.
`;
}

else if(
texto.includes("alergia")
){
    respuesta=`
🤧 ¿Presentas ronchas, comezón, estornudos o dificultad para respirar?

Si tienes dificultad para respirar o inflamación de labios o garganta, acude inmediatamente a Urgencias.
`;
}
else if(
texto.includes("paracetamol")
){
    respuesta=`
💊 El Paracetamol se utiliza comúnmente para aliviar el dolor y reducir la fiebre.

⚠️ Sigue siempre la dosis indicada en el envase o la recomendada por un profesional de la salud.

Si la fiebre o el dolor persisten por varios días, consulta a un médico.
`;
}

else if(
texto.includes("ibuprofeno")
){
    respuesta=`
💊 El Ibuprofeno puede ayudar a aliviar dolor, inflamación y fiebre.

⚠️ Tómalo con alimentos si el envase lo recomienda y evita usarlo si tienes contraindicaciones indicadas por un profesional de la salud.

Si los síntomas empeoran, acude a consulta médica.
`;
}

else if(
texto.includes("loratadina")
){
    respuesta=`
🤧 La Loratadina se utiliza para aliviar síntomas de alergias como estornudos, comezón y escurrimiento nasal.

Si presentas dificultad para respirar o inflamación de labios o garganta, acude inmediatamente a Urgencias.
`;
}
else if(
texto.includes("cardiología") ||
texto.includes("cardiólogo")
){
    respuesta="❤️ El área de Cardiología atiende enfermedades del corazón. Puedes solicitar una cita desde el apartado 'Citas'.";
}

else if(
texto.includes("pediatra") ||
texto.includes("pediatría")
){
    respuesta="👶 El servicio de Pediatría brinda atención médica a bebés, niños y adolescentes.";
}

else if(
texto.includes("ginecología") ||
texto.includes("ginecólogo")
){
    respuesta="🌸 El servicio de Ginecología ofrece atención especializada para la salud de la mujer.";
}
else if(
texto.includes("dolor de estómago") ||
texto.includes("dolor de estomago") ||
texto.includes("me duele el estómago")
){
    respuesta=`
🤕 El dolor de estómago puede tener diferentes causas.

Necesito saber:

• ¿Cuántos años tienes?
• ¿Dónde duele exactamente?
• ¿Tienes diarrea o vómito?
• ¿Tienes fiebre?

Si el dolor es intenso o no desaparece, acude a consulta médica.
`;
}

else if(
texto.includes("náuseas") ||
texto.includes("nauseas")
){
    respuesta=`
🤢 Las náuseas pueden deberse a distintas causas.

💧 Mantente hidratado.

🥣 Consume alimentos ligeros.

Si presentas vómitos constantes o sangre, acude inmediatamente a Urgencias.
`;
}

else if(
texto.includes("me corté") ||
texto.includes("cortada") ||
texto.includes("herida")
){
    respuesta=`
🩹 Lava la herida con agua y jabón.

Cubre con una gasa limpia.

Si el sangrado no se detiene, la herida es profunda o fue causada por un objeto sucio, acude a Urgencias.
`;
}

else if(
texto.includes("quemadura") ||
texto.includes("me quemé") ||
texto.includes("me queme")
){
    respuesta=`
🔥 Coloca la zona afectada bajo agua fresca durante 20 minutos.

No revientes ampollas ni apliques pasta dental o mantequilla.

Si la quemadura es extensa o afecta cara, manos o genitales, acude inmediatamente a Urgencias.
`;
}

else if(
texto.includes("diabetes")
){
    respuesta=`
🩸 La diabetes es una enfermedad en la que el cuerpo tiene dificultad para controlar los niveles de glucosa en sangre.

Es importante acudir a revisiones médicas periódicas y seguir el tratamiento indicado por el médico.
`;
}

else if(
texto.includes("presión alta") ||
texto.includes("hipertensión")
){
    respuesta=`
❤️ La hipertensión es el aumento de la presión arterial.

Reduce el consumo de sal, mantén una alimentación saludable y acude a revisiones médicas.

Si presentas dolor intenso en el pecho, dificultad para respirar o pérdida del conocimiento, llama al 911 o acude a Urgencias.
`;
}
else if(
texto.includes("precio") ||
texto.includes("costo") ||
texto.includes("cuánto cuesta") ||
texto.includes("consulta")
){
    respuesta=`
💰 Los costos pueden variar según la especialidad.

🏥 Medicina General: desde $500 MXN.

👨‍⚕️ Para conocer el costo de otras especialidades puedes comunicarte con recepción o consultar el apartado de Citas.
`;
}
else if(
texto.includes("teléfono") ||
texto.includes("telefono") ||
texto.includes("contacto")
){
    respuesta=`
☎️ Puedes comunicarte al Hospital Loma Linda al:

📞 (55) 5555-5555

📧 contacto@hospitallomalinda.com

Nuestro personal estará disponible para ayudarte.
`;
}
else if(
texto.includes("abren") ||
texto.includes("horas") ||
texto.includes("horario")
){
    respuesta=`
🕒 Horarios

🏥 Consulta externa:
Lunes a Viernes
8:00 AM a 8:00 PM

🚑 Urgencias:
24 horas los 365 días del año.
`;
}
else if(
texto.includes("años") ||
texto.includes("leve") ||
texto.includes("moderado") ||
texto.includes("intenso") ||
texto.includes("sí tengo fiebre") ||
texto.includes("si tengo fiebre") ||
texto.includes("no tengo fiebre")
){
    respuesta = `
💙 Gracias por la información.

Con base en lo que me comentas, te recomiendo:

💧 Mantente hidratado.

😴 Descansa adecuadamente.

💊 Si eres mayor de edad y no tienes contraindicaciones, puedes considerar un medicamento de venta libre como Paracetamol o Ibuprofeno, siguiendo siempre las indicaciones del envase.

⚠️ Si los síntomas empeoran, duran varios días o presentas dificultad para respirar, fiebre muy alta, pérdida del conocimiento o dolor intenso, acude inmediatamente a Urgencias o consulta a un médico.
`;
}
   else{
    respuesta = `🤖 Lo siento, aún no tengo información sobre esa consulta.

Puedes preguntarme sobre:

🩺 Dolor de cabeza
🤒 Fiebre
🤧 Tos
🤢 Náuseas
🤕 Dolor de estómago
🩹 Heridas
🔥 Quemaduras
💊 Paracetamol
💊 Ibuprofeno
📅 Citas
👨‍⚕️ Especialidades
🧪 Laboratorio
🚑 Urgencias`;
}

    entrada.value="";

    chat.innerHTML += `
<div class="mensaje-bot">
👨‍⚕️ LomaBot<br>
${respuesta}
<br>
<small>${hora}</small>
</div>
`;

    chat.scrollTop = chat.scrollHeight;

    localStorage.setItem("chatGuardado", chat.innerHTML);

}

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
            Soy LomaBot, el asistente virtual del Hospital Loma Linda.<br><br>

            Puedo ayudarte con:
            <br>📅 Agendar citas
            <br>👨‍⚕️ Especialidades
            <br>💊 Medicamentos
            <br>🧪 Laboratorio
            <br>🚑 Urgencias

            <br><br>¿En qué puedo ayudarte hoy?
        `;

    }

});
window.addEventListener("load", function(){

    const usuario = localStorage.getItem("usuario");

    if(usuario && document.getElementById("nombreUsuario")){

        document.getElementById("nombreUsuario").innerHTML = "👤 " + usuario;

    }

});