// Precios base por servicio
const precios = {
    hospedaje: {
        economico: 50,
        turista: 100,
        primera: 200,
        lujo: 400
    },
    transporte: {
        aereo: 300,
        terrestre: 50,
        renta: 80
    },
    servicios: {
        seguro: 50,
        excursiones: 150,
        desayuno: 30,
        wifi: 25,
        guia: 200
    }
};

// Nombres amigables para los servicios
const nombres = {
    hospedaje: {
        economico: 'Económico',
        turista: 'Turista',
        primera: 'Primera Clase',
        lujo: 'Lujo'
    },
    destino: {
        cancun: 'Cancún, México',
        maldives: 'Maldivas',
        bali: 'Bali, Indonesia',
        santorini: 'Santorini, Grecia',
        miami: 'Miami, USA',
        paris: 'París, Francia',
        tokyo: 'Tokio, Japón',
        dubai: 'Dubái, Emiratos Árabes'
    },
    transporte: {
        aereo: 'Vuelo Aéreo',
        terrestre: 'Transporte Terrestre',
        renta: 'Renta de Auto'
    },
    servicios: {
        seguro: 'Seguro de Viaje',
        excursiones: 'Paquete de Excursiones',
        desayuno: 'Desayuno Incluido',
        wifi: 'WiFi Internacional',
        guia: 'Guía Turístico'
    }
};

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('reservationForm');
    const btnImprimir = document.getElementById('btnImprimir');
    const btnNuevaReserva = document.getElementById('btnNuevaReserva');

    // Actualizar año automáticamente en el footer
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }

    // Establecer fecha mínima como hoy
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('fechaSalida').setAttribute('min', today);
    document.getElementById('fechaRegreso').setAttribute('min', today);

    // Validar que fecha de regreso sea posterior a fecha de salida
    document.getElementById('fechaSalida').addEventListener('change', function() {
        const fechaSalida = this.value;
        document.getElementById('fechaRegreso').setAttribute('min', fechaSalida);
    });

    // Formatear y validar teléfono de Panamá
    const telefonoInput = document.getElementById('telefono');
    telefonoInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, ''); // Solo números
        
        // Si no empieza con 507, agregarlo automáticamente
        if (value.length > 0 && !value.startsWith('507')) {
            value = '507' + value;
        }
        
        // Formatear: +507 1234-5678
        if (value.length > 3) {
            const codigo = value.substring(0, 3);
            const resto = value.substring(3, 11); // Máximo 8 dígitos adicionales
            
            if (resto.length > 4) {
                e.target.value = `+${codigo} ${resto.substring(0, 4)}-${resto.substring(4)}`;
            } else if (resto.length > 0) {
                e.target.value = `+${codigo} ${resto}`;
            } else {
                e.target.value = `+${codigo}`;
            }
        } else if (value.length > 0) {
            e.target.value = `+${value}`;
        }
    });

    // Validar formato del teléfono al enviar
    telefonoInput.addEventListener('blur', function(e) {
        const value = e.target.value.replace(/\D/g, '');
        if (value.length < 11 || !value.startsWith('507')) {
            e.target.setCustomValidity('Por favor ingrese un teléfono válido de Panamá (+507 XXXX-XXXX)');
        } else {
            e.target.setCustomValidity('');
        }
    });

    // Manejar envío del formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        generarCotizacion();
    });

    // Botón imprimir PDF
    btnImprimir.addEventListener('click', function() {
        imprimirPDF();
    });

    // Botón nueva reserva
    btnNuevaReserva.addEventListener('click', function() {
        document.getElementById('cotizacionSection').style.display = 'none';
        document.getElementById('reservationForm').reset();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Función para calcular el total de la cotización
function calcularCotizacion(datos) {
    let subtotal = 0;
    const desglose = [];
    const personas = parseInt(datos.personas);
    const fechaSalida = new Date(datos.fechaSalida);
    const fechaRegreso = new Date(datos.fechaRegreso);
    const dias = Math.ceil((fechaRegreso - fechaSalida) / (1000 * 60 * 60 * 24));
    
    if (dias <= 0) {
        alert('La fecha de regreso debe ser posterior a la fecha de salida');
        return null;
    }

    // Calcular costo de hospedaje
    const precioHospedaje = precios.hospedaje[datos.hospedaje];
    const costoHospedaje = precioHospedaje * dias * personas;
    subtotal += costoHospedaje;
    desglose.push({
        concepto: `Hospedaje ${nombres.hospedaje[datos.hospedaje]} (${dias} noches)`,
        cantidad: `${personas} personas`,
        precio: costoHospedaje
    });

    // Calcular costo de transporte
    if (datos.transporte) {
        datos.transporte.forEach(tipo => {
            let costoTransporte = 0;
            let concepto = '';
            
            if (tipo === 'aereo') {
                costoTransporte = precios.transporte.aereo * personas;
                concepto = nombres.transporte.aereo;
            } else if (tipo === 'terrestre') {
                costoTransporte = precios.transporte.terrestre * personas;
                concepto = nombres.transporte.terrestre;
            } else if (tipo === 'renta') {
                costoTransporte = precios.transporte.renta * dias;
                concepto = `${nombres.transporte.renta} (${dias} días)`;
            }
            
            subtotal += costoTransporte;
            desglose.push({
                concepto: concepto,
                cantidad: tipo === 'renta' ? '1 unidad' : `${personas} personas`,
                precio: costoTransporte
            });
        });
    }

    // Calcular servicios adicionales
    if (datos.servicios) {
        datos.servicios.forEach(servicio => {
            let costoServicio = 0;
            let cantidad = '';
            
            if (servicio === 'desayuno') {
                costoServicio = precios.servicios.desayuno * dias * personas;
                cantidad = `${personas} personas × ${dias} días`;
            } else if (servicio === 'guia') {
                costoServicio = precios.servicios.guia;
                cantidad = '1 grupo';
            } else {
                costoServicio = precios.servicios[servicio] * personas;
                cantidad = `${personas} personas`;
            }
            
            subtotal += costoServicio;
            desglose.push({
                concepto: nombres.servicios[servicio],
                cantidad: cantidad,
                precio: costoServicio
            });
        });
    }

    // Calcular impuestos (10%)
    const impuestos = subtotal * 0.10;
    const total = subtotal + impuestos;

    return {
        dias,
        personas,
        subtotal,
        impuestos,
        total,
        desglose
    };
}

// Función para generar la cotización
function generarCotizacion() {
    const form = document.getElementById('reservationForm');
    const formData = new FormData(form);
    
    // Recopilar datos del formulario
    const datos = {
        nombre: formData.get('nombre'),
        email: formData.get('email'),
        telefono: formData.get('telefono'),
        documento: formData.get('documento'),
        destino: formData.get('destino'),
        personas: formData.get('personas'),
        fechaSalida: formData.get('fechaSalida'),
        fechaRegreso: formData.get('fechaRegreso'),
        hospedaje: form.querySelector('input[name="hospedaje"]:checked').value,
        transporte: [],
        servicios: [],
        observaciones: formData.get('observaciones')
    };

    // Recopilar transporte seleccionado
    const transporteCheckboxes = formData.getAll('transporte');
    datos.transporte = transporteCheckboxes.length > 0 ? transporteCheckboxes : null;

    // Recopilar servicios seleccionados
    const serviciosCheckboxes = formData.getAll('servicios');
    datos.servicios = serviciosCheckboxes.length > 0 ? serviciosCheckboxes : null;

    // Calcular cotización
    const calculo = calcularCotizacion(datos);
    if (!calculo) return;

    // Guardar datos para el PDF
    window.cotizacionData = { ...datos, ...calculo };

    // Generar HTML de la cotización
    mostrarCotizacion(datos, calculo);
}

// Función para mostrar la cotización en pantalla
function mostrarCotizacion(datos, calculo) {
    const cotizacionSection = document.getElementById('cotizacionSection');
    const cotizacionContent = document.getElementById('cotizacionContent');

    const fechaSalidaFormatted = new Date(datos.fechaSalida).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const fechaRegresoFormatted = new Date(datos.fechaRegreso).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    let html = `
        <div class="cotizacion-header">
            <h3>Cotización de Viaje</h3>
            <p>Tropical Dreams Tours</p>
            <p>Fecha: ${new Date().toLocaleDateString('es-ES')}</p>
        </div>

        <div class="cotizacion-info">
            <div class="info-item">
                <strong>Cliente:</strong>
                ${datos.nombre}
            </div>
            <div class="info-item">
                <strong>Email:</strong>
                ${datos.email}
            </div>
            <div class="info-item">
                <strong>Teléfono:</strong>
                ${datos.telefono}
            </div>
            <div class="info-item">
                <strong>Destino:</strong>
                ${nombres.destino[datos.destino]}
            </div>
            <div class="info-item">
                <strong>Personas:</strong>
                ${datos.personas}
            </div>
            <div class="info-item">
                <strong>Duración:</strong>
                ${calculo.dias} noches
            </div>
            <div class="info-item">
                <strong>Salida:</strong>
                ${fechaSalidaFormatted}
            </div>
            <div class="info-item">
                <strong>Regreso:</strong>
                ${fechaRegresoFormatted}
            </div>
        </div>

        <div class="desglose-cotizacion">
            <h4 style="margin-bottom: 15px; color: var(--secondary-color);">Desglose de Costos</h4>
    `;

    calculo.desglose.forEach(item => {
        html += `
            <div class="detalle-item">
                <div>
                    <strong>${item.concepto}</strong><br>
                    <small style="color: #666;">${item.cantidad}</small>
                </div>
                <div style="font-weight: 700; color: var(--success-color);">
                    $${item.precio.toFixed(2)}
                </div>
            </div>
        `;
    });

    html += `
        </div>

        <div class="resumen-total">
            <div style="margin-bottom: 15px;">
                <div class="detalle-item" style="border-bottom: 1px solid rgba(255,255,255,0.3); padding: 10px 0;">
                    <span>Subtotal:</span>
                    <span>$${calculo.subtotal.toFixed(2)}</span>
                </div>
                <div class="detalle-item" style="border-bottom: 1px solid rgba(255,255,255,0.3); padding: 10px 0;">
                    <span>Impuestos (10%):</span>
                    <span>$${calculo.impuestos.toFixed(2)}</span>
                </div>
            </div>
            <h4>Total a Pagar</h4>
            <div class="precio-total">$${calculo.total.toFixed(2)}</div>
        </div>
    `;

    if (datos.observaciones) {
        html += `
            <div style="margin-top: 20px; padding: 15px; background: #fff3cd; border-radius: 8px; border-left: 4px solid #ffc107;">
                <strong>Observaciones:</strong><br>
                ${datos.observaciones}
            </div>
        `;
    }

    cotizacionContent.innerHTML = html;
    cotizacionSection.style.display = 'block';
    cotizacionSection.scrollIntoView({ behavior: 'smooth' });
}

// Función para imprimir/generar PDF
function imprimirPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const data = window.cotizacionData;

    if (!data) {
        alert('No hay cotización para imprimir');
        return;
    }

    // Configuración de colores
    const primaryColor = [255, 107, 53];
    const secondaryColor = [0, 78, 137];
    const darkColor = [26, 26, 46];

    // Encabezado
    doc.setFillColor(...primaryColor);
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('Tropical Dreams Tours', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Tu viaje perfecto comienza aquí', 105, 28, { align: 'center' });

    // Título
    doc.setTextColor(...darkColor);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('COTIZACIÓN DE VIAJE', 105, 55, { align: 'center' });

    // Fecha de cotización
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Fecha: ${new Date().toLocaleDateString('es-ES')}`, 105, 65, { align: 'center' });

    let y = 75;

    // Información del cliente
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('INFORMACIÓN DEL CLIENTE', 20, y);
    y += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(`Nombre: ${data.nombre}`, 20, y);
    y += 6;
    doc.text(`Email: ${data.email}`, 20, y);
    y += 6;
    doc.text(`Teléfono: ${data.telefono}`, 20, y);
    if (data.documento) {
        y += 6;
        doc.text(`Documento: ${data.documento}`, 20, y);
    }
    y += 10;

    // Detalles del viaje
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('DETALLES DEL VIAJE', 20, y);
    y += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(`Destino: ${nombres.destino[data.destino]}`, 20, y);
    y += 6;
    doc.text(`Personas: ${data.personas}`, 20, y);
    y += 6;
    
    const fechaSalidaFormatted = new Date(data.fechaSalida).toLocaleDateString('es-ES');
    const fechaRegresoFormatted = new Date(data.fechaRegreso).toLocaleDateString('es-ES');
    doc.text(`Salida: ${fechaSalidaFormatted}`, 20, y);
    y += 6;
    doc.text(`Regreso: ${fechaRegresoFormatted}`, 20, y);
    y += 6;
    doc.text(`Duración: ${data.dias} noches`, 20, y);
    y += 6;
    doc.text(`Hospedaje: ${nombres.hospedaje[data.hospedaje]}`, 20, y);
    y += 10;

    // Desglose de costos
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('DESGLOSE DE COSTOS', 20, y);
    y += 8;

    doc.setDrawColor(...secondaryColor);
    doc.setLineWidth(0.5);
    doc.line(20, y - 2, 190, y - 2);
    y += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    
    data.desglose.forEach(item => {
        if (y > 250) {
            doc.addPage();
            y = 20;
        }

        doc.text(item.concepto, 25, y);
        const precioX = 175;
        doc.text(`$${item.precio.toFixed(2)}`, precioX, y, { align: 'right' });
        doc.setFontSize(8);
        doc.setTextColor(100, 100, 100);
        doc.text(item.cantidad, 30, y + 4);
        doc.setTextColor(...darkColor);
        doc.setFontSize(9);
        y += 10;
    });

    y += 5;
    doc.setDrawColor(200, 200, 200);
    doc.line(20, y, 190, y);
    y += 8;

    // Totales
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('Subtotal:', 150, y, { align: 'right' });
    doc.text(`$${data.subtotal.toFixed(2)}`, 175, y, { align: 'right' });
    y += 7;

    doc.text('Impuestos (10%):', 150, y, { align: 'right' });
    doc.text(`$${data.impuestos.toFixed(2)}`, 175, y, { align: 'right' });
    y += 7;

    doc.setFontSize(14);
    doc.setFillColor(...primaryColor);
    doc.roundedRect(120, y - 5, 70, 12, 3, 3, 'F');
    doc.setTextColor(255, 255, 255);
    doc.text('TOTAL:', 135, y + 2, { align: 'right' });
    doc.text(`$${data.total.toFixed(2)}`, 175, y + 2, { align: 'right' });
    y += 15;

    // Observaciones
    if (data.observaciones) {
        y += 5;
        doc.setFillColor(255, 243, 205);
        doc.roundedRect(20, y - 5, 170, 20, 2, 2, 'F');
        doc.setTextColor(...darkColor);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.text('OBSERVACIONES:', 25, y + 2);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        const lines = doc.splitTextToSize(data.observaciones, 160);
        doc.text(lines, 25, y + 7);
    }

    // Pie de página
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(
            `Página ${i} de ${pageCount}`,
            105,
            285,
            { align: 'center' }
        );
        doc.text(
            'Tropical Dreams Tours - info@tropicaldreams.com - Tel: +1 (555) 123-4567',
            105,
            290,
            { align: 'center' }
        );
    }

    // Guardar PDF
    const nombreArchivo = `Cotizacion_${data.nombre.replace(/\s/g, '_')}_${Date.now()}.pdf`;
    doc.save(nombreArchivo);
}
