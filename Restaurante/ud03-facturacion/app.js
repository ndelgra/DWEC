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
    iva:  0.10,
    moneda: "€"
});

//agregamos constantes para añadirlas en un objeto
const nombre = "Sushisom"
const ciudad = "Jaén"
const nif = "77834551C"
const restaurante = {nombre, ciudad, nif};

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
delete factura.hora;
//Cambiar el valor de una propiedad
factura.precioUnitario = 10;

//Mostrar la ficha
const importe = factura.unidades * factura.precioUnitario;

pintarFicha("#ficha-principal", `Factura ${factura.numero}`, {
  Cliente: factura.cliente.nombreCliente,
  Concepto: factura.concepto,
  Unidades: factura.unidades,
  "Precio unitario": `${factura.precioUnitario} ${configuracion.moneda}`, // Clave con espacio: va entre comillas
  Importe: `${importe} ${configuracion.moneda}`,
  Mesa: `${factura.mesa.numero} ${factura.mesa.zona}`
});

//Asignar factura a un alias y comprobar que son lo mismo
const alias = factura;
console.log(factura === alias);

//Crear una copia superficial (Se copia la referencia al objeto anidado original)
const copiaSuperficial = {...factura};
console.log(copiaSuperficial.cliente === factura.cliente);

//duplicado con structuredClone
const duplicado = structuredClone(factura);

//Cambiar algunos datos al duplicado
duplicado.unidades = 30;
duplicado.cliente.nombreCliente = "Paco";


/*Mostramos la nueva factura, la ficha principal no ha cambiado. una copia
superficial no sería suficiente porque al conservar la referencia al objeto anidado
cambiar algún dato del cliente haría que se cambie en ambas facturas*/
const importe2 = duplicado.unidades * duplicado.precioUnitario;

pintarFicha("#oferta", `duplicado ${duplicado.numero}`, {
  Cliente: duplicado.cliente.nombreCliente,
  Concepto: duplicado.concepto,
  Unidades: duplicado.unidades,
  "Precio unitario": `${duplicado.precioUnitario} ${configuracion.moneda}`, // Clave con espacio: va entre comillas
  Importe: `${importe2} ${configuracion.moneda}`,
  Mesa: `${duplicado.mesa.numero} ${duplicado.mesa.zona}`
});

console.log(copiaSuperficial.cliente === factura.cliente);
console.log(duplicado.cliente === factura.cliente);

//Creamos objeto operaciones con sus métodos usando this.
const operaciones = {

    calcularBase() {
        return this.unidades * this.precioUnitario;
    },

    calcularIva() {
        /* He decidido co usar this.iva para manener coherencia y reutilizar la variable,
        al final, las unidades y precio unitario pueden variar entre ejecuciones,
        pero el IVA siempre será el mismo */
        return this.calcularBase() * (configuracion.iva);
    },

    calcularTotal() {
        return this.calcularBase() + this.calcularIva();
    }
}

// Asignamos los métodos de operaciones a factura y duplicado.
factura.calcularBase = operaciones.calcularBase;
factura.calcularIva = operaciones.calcularIva;
factura.calcularTotal = operaciones.calcularTotal;

duplicado.calcularBase = operaciones.calcularBase;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularTotal = operaciones.calcularTotal;

//Mostrar las fichas agrupadas en una función
function pintarFacturas() {
  pintarFicha("#ficha-principal", `Factura ${factura.numero}`, {
  Fecha: factura.fecha,
  NIF: `${restaurante.nif}`,
  Ciudad: `${restaurante.ciudad}`, 
  Cliente: factura.cliente.nombreCliente,
  Concepto: factura.concepto,
  Unidades: factura.unidades,
  "Precio unitario": `${factura.precioUnitario} ${configuracion.moneda}`, // Clave con espacio: va entre comillas
  Importe: `${factura.calcularBase()} ${configuracion.moneda}`,
  Mesa: `${factura.mesa.numero} ${factura.mesa.zona}`,
  IVA: `${factura.calcularIva()} ${configuracion.moneda}`,
  Total: `${factura.calcularTotal()} ${configuracion.moneda}`,
  División: `${factura.division} ${configuracion.moneda}`
});

  pintarFicha("#oferta", `duplicado ${duplicado.numero}`, {
  Fecha: duplicado.fecha,
  NIF: `${restaurante.nif}`,
  Ciudad: `${restaurante.ciudad}`, 
  Cliente: duplicado.cliente.nombreCliente,
  Concepto: duplicado.concepto,
  Unidades: duplicado.unidades,
  "Precio unitario": `${duplicado.precioUnitario} ${configuracion.moneda}`, // Clave con espacio: va entre comillas
  Importe: `${duplicado.calcularBase()} ${configuracion.moneda}`,
  Mesa: `${duplicado.mesa.numero} ${duplicado.mesa.zona}`,
  IVA: `${duplicado.calcularIva()} ${configuracion.moneda}`,
  Total: `${duplicado.calcularTotal()} ${configuracion.moneda}`,
  División: `${duplicado.division} ${configuracion.moneda}`
});

}

pintarFacturas();

//Al pulsar recalcular sumamos una unidad a la factura y volvemos a mostrar el total.
const recalcular = document.getElementById("recalcular");

recalcular.addEventListener("click", () => {
    factura.unidades++;
    pintarFacturas();
    mostrarEstado(`Total recalculado: ${factura.calcularTotal()} ${configuracion.moneda}`);
})

/* (addEventListener("click", factura.calcularTotal))
Esa línea está mal porque el navegador llama a la función usando this, entonces no tiene
calcularBase()*/


// Exigencia propia del restaurante
operaciones.calcularPorComensal = function() {
    this.division = this.calcularTotal() / this.comensales;
};

factura.comensales = 2;
factura.calcularPorComensal = operaciones.calcularPorComensal;
factura.calcularPorComensal();

duplicado.comensales = 2;
duplicado.calcularPorComensal = operaciones.calcularPorComensal;
duplicado.calcularPorComensal();

pintarFacturas();

recalcular.addEventListener("click", () => {
    factura.unidades++;
    factura.calcularPorComensal();
    pintarFacturas();
    mostrarEstado(`Total recalculado: ${factura.calcularTotal()} ${configuracion.moneda}`);
});

// console.log(configuracion.pais.idioma);
console.log(configuracion.moneda?.idioma??"LOQUESEA");