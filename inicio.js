function cerrarSesion() {
    ["nombre", "color", "fuente", "numero"].forEach(function(nombre) {
        document.cookie = nombre + "=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/";
    });
    window.location.replace("./login.html");
}

function leerCookies() {
    const cookies = document.cookie.split(";");
    let nombre = null;
    let color = null;
    let fuente = null;
    let numero = null;

    for (let c of cookies) {
        c = c.trim();
        if (c.startsWith("nombre=")) {
            nombre = decodeURIComponent(c.substring("nombre=".length));
        } else if (c.startsWith("color=")) {
            color = decodeURIComponent(c.substring("color=".length));
        } else if (c.startsWith("fuente=")) {
            fuente = decodeURIComponent(c.substring("fuente=".length));
        } else if (c.startsWith("numero=")) {
            numero = decodeURIComponent(c.substring("numero=".length));
        }
    }

    if (!nombre) {
        window.location.replace("./login.html");
        return;
    }

    document.getElementById("nom").innerText = "Bienvenido, " + nombre + " aquí tienes el resumen:";

    if (color) {
        document.body.style.background = color;
    }
    if (fuente) {
        document.body.style.fontFamily = fuente;
    }
    if (numero) {
        document.body.style.fontSize = numero + "px";
    }
}

window.onload = leerCookies;
