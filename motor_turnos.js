
// =========================================================================
// PROYECTO INTEGRADOR - MÓDULO 2: MOTOR DE DATOS Y DECISIONES DE TURNOS
// Emprendimiento: WashTime
// =========================================================================

// 1. DICCIONARIO DE DATOS Y CONFIGURACIÓN INICIAL
const NOMBRE_NEGOCIO = "WashTime";
const IVA_PORCENTAJE = 0.21;

// Datos de la solicitud de reserva actual
let nombreCliente = "Lucia Gomez";
let servicioSeleccionado = "Lavado completo";
let precioBaseServicio = 25000;
let cuposDisponiblesDia = 5;
let esClienteVIP = false;
let codigoCuponIngresado = "";
let agendaAbierta = true;

console.log(`====================================================`);
console.log(`BIENVENIDO A ${NOMBRE_NEGOCIO.toUpperCase()}`);
console.log(`Procesando solicitud de turno para: ${nombreCliente}`);
console.log(`====================================================`);

// 2. REGLA DE NEGOCIO 1: EVALUACIÓN DE DISPONIBILIDAD DE AGENDA
let reservaAutorizada = false;

if (cuposDisponiblesDia > 0 && agendaAbierta === true) {
    reservaAutorizada = true;
    cuposDisponiblesDia--; // Reducimos un cupo por el turno reservado
    console.log(`[ÉXITO] Turno autorizado. Cupos restantes para el día: ${cuposDisponiblesDia}`);
} else {
    console.log(`[RECHAZADO] No es posible reservar. Cupos agotados o agenda cerrada.`);
}

// 3. REGLA DE NEGOCIO 2: CÁLCULO DE DESCUENTOS Y TARIFA FINAL
if (reservaAutorizada === true) {
    let porcentajeDescuento = 0;

    // Evaluación con operador lógico OR (||)
    if (esClienteVIP === true || codigoCuponIngresado === "PROMO20") {
        porcentajeDescuento = 0.20;
        console.log(`[BENEFICIO] Se aplicó un 20% de descuento por categoría VIP o cupón válido.`);
    } else {
        console.log(`[TARIFA ESTÁNDAR] No se registran descuentos aplicables.`);
    }

    // Cálculos matemáticos
    const montoDescuento = precioBaseServicio * porcentajeDescuento;
    const precioConDescuento = precioBaseServicio - montoDescuento;
    const montoIVA = precioConDescuento * IVA_PORCENTAJE;
    const precioFinalTotal = precioConDescuento + montoIVA;

    // Muestra de resultados procesados con Template Literals
    console.log(`
----------------------------------------------------`);
    console.log(`RESUMEN DE FACTURACIÓN DEL TURNO:`);
    console.log(`- Cliente: ${nombreCliente}`);
    console.log(`- Servicio: ${servicioSeleccionado}`);
    console.log(`- Precio Base: $${precioBaseServicio}`);
    console.log(`- Descuento Aplicado: -$${montoDescuento}`);
    console.log(`- IVA (21%): +$${montoIVA}`);
    console.log(`- TOTAL FINAL A PAGAR: $${precioFinalTotal}`);
    console.log(`----------------------------------------------------`);
} else {
    console.log(`
Proceso finalizado sin emisión de cobro.`);
}