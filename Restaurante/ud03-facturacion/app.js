// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Restaurante
// =============================================================================

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

//Creamos objeto configuracion
const configuracion = Object.freeze ({
    iva:  10,
    moneda: "€"
});

//agregamos constantes para añadirlas en un objeto
const nombre = "Sushisom"
const ciudad = "Jaén"
const restaurante = {nombre, ciudad};

//Creamos objeto factura con la exigencia de restaurante
const factura = {
    numero: 1,
    fecha: "2/12/26",
    cliente: {
        nombreCliente: "Emiliano",
        idCliente: 1
    },
    concepto: "Gyozas de ternera",
    unidades: 5,
    precioUnitario: 2,
    pagada: true,
    mesa: {
        numero: 1,
        zona: "salón"
    }
};

//Leer propiedades con punto y corchetes con variable campo y mostrarlas en consola
const campo = "cliente";
console.log(factura[campo]);
console.log(factura.concepto);

//Crear una propiedad
factura.hora = "21:00";
//Eliminar una propiedad
delete factura.fecha;
//Cambiar el valor de una propiedad
factura.precioUnitario = 10;

//Mostrar la ficha
const importe = factura.unidades * factura.precioUnitario;

pintarFicha("#ficha-principal", `Factura ${factura.numero}`, {
  Fecha: factura.fecha,
  Cliente: factura.cliente.nombreCliente,
  Concepto: factura.concepto,
  Unidades: factura.unidades,
  "Precio unitario": `${factura.precioUnitario} ${configuracion.moneda}`, // Clave con espacio: va entre comillas
  Importe: `${importe} ${configuracion.moneda}`
});