

//const API_URL = "http://localhost:8081/api/students";
const API_URL = "https://students-api-7lav.onrender.com/api/students";

// ELEMENTOS DEL HTML

const formulario = document.getElementById("formularioEstudiante");
const mensaje = document.getElementById("mensaje");
const tabla = document.getElementById("tablaEstudiantes");

const campoId = document.getElementById("id");
const campoNombre = document.getElementById("nombre");
const campoApellido = document.getElementById("apellido");
const campoEmail = document.getElementById("email");
const campoEdad = document.getElementById("edad");

const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");


// MOSTRAR MENSAJES

function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = tipo === "exito"
        ? "mensaje-exito"
        : "mensaje-error";
}



//GET 
// LISTAR ESTUDIANTES

async function listarEstudiantes() {

    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            const mensajeError = await obtenerMensajeError(respuesta);
            throw new Error(mensajeError);
        }

        const estudiantes = await respuesta.json();

        tabla.innerHTML = "";

        estudiantes.forEach(estudiante => {

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${estudiante.id}</td>
                <td>${estudiante.firstName}</td>
                <td>${estudiante.lastName}</td>
                <td>${estudiante.email}</td>
                <td>${estudiante.age}</td>
                <td>
                    <button onclick="editarEstudiante(${estudiante.id})">Editar</button>
                    <button onclick="eliminarEstudiante(${estudiante.id})">Eliminar</button>
                </td>
            `;

            tabla.appendChild(fila);

        });

    } catch (error) {
        if (error instanceof TypeError) {
            mostrarMensaje("No se pudo conectar con el servidor", "error");
        } else {
            mostrarMensaje(error.message, "error");
        }
    }
}

listarEstudiantes();

// POST
// REGISTRAR ESTUDIANTE

async function guardarEstudiante(estudiante) {

    try {
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(estudiante)
        });

        /*if (!respuesta.ok) {
            throw new Error("Error al registrar el estudiante");
        }
        */
        if (!respuesta.ok) {
            const mensajeError = await obtenerMensajeError(respuesta);
            throw new Error(mensajeError);
        }

        mostrarMensaje("Estudiante registrado correctamente", "exito");

        formulario.reset();

        await listarEstudiantes();

    }
    catch (error) {
        if (error instanceof TypeError) {
            mostrarMensaje("No se pudo conectar con el servidor", "error");
        } else {
            mostrarMensaje(error.message, "error");
        }
    }

    /*catch (error) {
   mostrarMensaje("No se pudo conectar con el servidor", "error");
}*/
}



// EVENTO DEL FORMULARIO EL CUAL NOS PERMITE QUE CADA INGRESO NO SE RECARGUE CUANDO ENVIAMOS LE FORMULARIO

/*formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const estudiante = {
        firstName: campoNombre.value,
        lastName: campoApellido.value,
        email: campoEmail.value,
        age: Number(campoEdad.value)
    };

    guardarEstudiante(estudiante);

});
*/

// EVENTO DEL FORMULARIO

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const estudiante = {
        firstName: campoNombre.value,
        lastName: campoApellido.value,
        email: campoEmail.value,
        age: Number(campoEdad.value)
    };

    if (campoId.value === "") {
        guardarEstudiante(estudiante);
    } else {
        actualizarEstudiante(campoId.value, estudiante);
    }

});


// PUT   
// EDITAR ESTUDIANTE

async function editarEstudiante(id) {

    try {
        const respuesta = await fetch(`${API_URL}/${id}`);

        if (!respuesta.ok) {
            const mensajeError = await obtenerMensajeError(respuesta);
            throw new Error(mensajeError);
        }

        const estudiante = await respuesta.json();

        campoId.value = estudiante.id;
        campoNombre.value = estudiante.firstName;
        campoApellido.value = estudiante.lastName;
        campoEmail.value = estudiante.email;
        campoEdad.value = estudiante.age;

        btnGuardar.textContent = "Actualizar";

        campoNombre.focus();

    } catch (error) {
        if (error instanceof TypeError) {
            mostrarMensaje("No se pudo conectar con el servidor", "error");
        } else {
            mostrarMensaje(error.message, "error");
        }
    }
}



// ACTUALIZAR ESTUDIANTE

async function actualizarEstudiante(id, estudiante) {

    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(estudiante)
        });

        /*if (!respuesta.ok) {
            throw new Error("Error al actualizar el estudiante");
        }*/

        if (!respuesta.ok) {
            const mensajeError = await obtenerMensajeError(respuesta);
            throw new Error(mensajeError);
        }

        mostrarMensaje("Estudiante actualizado correctamente", "exito");

        formulario.reset();
        campoId.value = "";
        btnGuardar.textContent = "Guardar";

        await listarEstudiantes();

    } /*catch (error) {
        mostrarMensaje("No se pudo actualizar el estudiante", "error");
    }*/

    catch (error) {
        if (error instanceof TypeError) {
            mostrarMensaje("No se pudo conectar con el servidor", "error");
        } else {
            mostrarMensaje(error.message, "error");
        }
    }
}


// DELETE
// ELIMINAR ESTUDIANTE

async function eliminarEstudiante(id) {

    const confirmar = confirm("¿Estás seguro de que deseas eliminar este estudiante?");

    if (!confirmar) {
        return;
    }

    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        /*if (!respuesta.ok) {
            throw new Error("Error al eliminar el estudiante");
        }*/
        if (!respuesta.ok) {
            const mensajeError = await obtenerMensajeError(respuesta);
            throw new Error(mensajeError);
        }

        mostrarMensaje("Estudiante eliminado correctamente", "exito");

        await listarEstudiantes();

    } /*catch (error) {
        mostrarMensaje("No se pudo eliminar el estudiante", "error");
    }*/
    catch (error) {
        if (error instanceof TypeError) {
            mostrarMensaje("No se pudo conectar con el servidor", "error");
        } else {
            mostrarMensaje(error.message, "error");
        }
    }
}

// BOTÓN CANCELAR
btnCancelar.addEventListener("click", function () {
    formulario.reset();
    campoId.value = "";
    btnGuardar.textContent = "Guardar";
    mensaje.textContent = "";
});


// OBTENER MENSAJES DE ERROR DE LA API
async function obtenerMensajeError(respuesta) {
    const datos = await respuesta.json();

    if (datos.errors) {
        return Object.values(datos.errors).join(", ");
    }

    if (datos.message) {
        return datos.message;
    }

    return "Ocurrió un error inesperado";
}

// ESTO TE VA CARGAR LOS ESTUDIANTES AL INICIAR LA PÁGINA
