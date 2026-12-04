/* Precios de DescifraLab. Copia de api/precios.json del servidor de cobros: el servidor es quien manda al cobrar.
   Si se cambia un precio, cambiarlo en las dos copias. API_PAGOS: direccion del servidor de cobros (vacia = pedido por mail). */
window.API_PAGOS='https://descifralabpagos.vercel.app';
/* Dolares (PayPal): poner true cuando el servidor tenga las credenciales de PayPal cargadas. */
window.USD_OK=false;
/* Modo de prueba: abrir cuadernillos.html?pago=1 activa el cobro online en ese navegador. Para abrirlo a todos, poner la direccion en API_PAGOS. */
(function(){try{if(location.search.indexOf('pago=1')>-1)localStorage.setItem('dl_pago','1');if(location.search.indexOf('pago=0')>-1)localStorage.removeItem('dl_pago');
if(!window.API_PAGOS&&localStorage.getItem('dl_pago')==='1')window.API_PAGOS='https://descifralabpagos.vercel.app'}catch(e){}})();
window.PRECIOS={tramos:[{desde:12,descuento:30},{desde:6,descuento:20}],monedas:{ARS:{simbolo:'$',cuadernillo:3000,resumen:1500,docente:3000,redondeo:100,decimales:0},USD:{simbolo:'US$',cuadernillo:5,resumen:2.5,docente:5,redondeo:0.5,decimales:2}}};
