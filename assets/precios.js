/* Precios de DescifraLab. Copia de api/precios.json del servidor de cobros: el servidor es quien manda al cobrar.
   Si se cambia un precio, cambiarlo en las dos copias. API_PAGOS: direccion del servidor de cobros (vacia = pedido por mail). */
window.API_PAGOS='';
window.PRECIOS={tramos:[{desde:12,descuento:30},{desde:6,descuento:20}],monedas:{ARS:{simbolo:'$',cuadernillo:3000,resumen:1500,redondeo:100,decimales:0},USD:{simbolo:'US$',cuadernillo:5,resumen:2.5,redondeo:0.5,decimales:2}}};
