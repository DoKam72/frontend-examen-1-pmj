fetch("https://localhost:3000/tiendas")
.then(response => response.json())
.then(data => {

    const tabla = document.getElementById("tablaGet");

    data.forEach(v => {
        const fila = `
        <tr>
            <td>${v.id}</td>
            <td>${v.nombre}</td>
            <td>${v.direccion}</td>
            <td>${v.telefono}</td>
            <td>${v.ciudad}</td>
        </tr>
        `;

        tabla.innerHTML += fila;
    });

});