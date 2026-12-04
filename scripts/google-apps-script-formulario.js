/**
 * CÓDIGO ACTUALIZADO DE GOOGLE APPS SCRIPT PARA "Formulario Rueda La Rola"
 * CON COLUMNAS NUEVAS (AA–AF) + NOTIFICACIONES AUTOMÁTICAS POR CORREO
 *
 * INSTRUCCIONES PARA ACTUALIZAR EN TU GOOGLE SHEET:
 * 1. Abre tu hoja "Formulario Rueda La Rola" en Google Sheets.
 * 2. Agrega estos encabezados nuevos en la Fila 1 a partir de la columna AA:
 *      AA: Dirección Casa
 *      AB: Cumpleaños (Mes y Día)
 *      AC: Idioma Principal Web
 *      AD: Dominio Deseado (.com)
 *      AE: Funcionalidades Extra
 *      AF: Enlaces Material (Logo/Fotos/Textos)
 * 3. Ve a "Extensiones" -> "Apps Script".
 * 4. Reemplaza el código actual con este archivo completo.
 * 5. En NOTIFY_EMAILS (línea 24) coloca los correos que deben recibir aviso
 *    (separados por coma si son varios, ej: "info@ruedalarolamedia.com, anton@ruedalarolamedia.com").
 * 6. Haz clic en "Implementar" -> "Administrar implementaciones" -> icono de lápiz
 *    -> Versión: "Nueva versión" -> "Implementar".
 *    (Si Google pide autorizar permisos de correo para MailApp, acepta una sola vez).
 */

var NOTIFY_EMAILS = 'info@ruedalarolamedia.com'; // <-- Agrega aquí más correos separados por coma si deseas
var SEND_CLIENT_CONFIRMATION = true; // Envía correo de confirmación al cliente automáticamente
var WHATSAPP_CONTACT = '+1 (469) 428-6018';

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  try {
    var data = {};

    if (e.postData && e.postData.contents && e.postData.type && e.postData.type.indexOf('application/json') > -1) {
      data = JSON.parse(e.postData.contents);
    } else if (e.parameter && Object.keys(e.parameter).length > 0) {
      data = e.parameter;
    } else if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        var pairs = e.postData.contents.split('&');
        for (var i = 0; i < pairs.length; i++) {
          var pair = pairs[i].split('=');
          data[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1] || '').replace(/\+/g, ' ');
        }
      }
    }

    sheet.appendRow([
      new Date(), // A: Fecha
      data.empresa || '', // B: Empresa
      data.nombre || '', // C: Nombre Cliente
      data.correo || '', // D: Correo Cliente
      data.whatsapp || '', // E: WhatsApp Cliente
      data.ciudad || '', // F: Ciudad
      data.nombreEmpresaCliente || '', // G: Nombre Empresa Cliente
      data.actividad || '', // H: Actividad Comercial
      data.sitioWebActual || '', // I: Sitio Web Actual
      data.tipoPagina || '', // J: Tipo de Página
      data.objetivos || '', // K: Objetivos
      data.secciones || '', // L: Secciones
      data.tieneLogo || '', // M: Tiene Logo
      data.tieneFotos || '', // N: Tiene Fotos
      data.tieneTextos || '', // O: Tiene Textos
      data.estiloVisual || '', // P: Estilo Visual
      data.colores || '', // Q: Colores Preferidos
      data.referencias || '', // R: Páginas Referencia
      data.mediosContacto || '', // S: Medios Contacto
      data.presupuesto || '', // T: Presupuesto
      data.inicio || '', // U: Cuándo Iniciar
      data.emailNegocio || '', // V: Email Negocio
      data.whatsappNegocio || '', // W: WhatsApp Negocio
      data.telefonoNegocio || '', // X: Teléfono Negocio
      data.direccionNegocio || '', // Y: Dirección Negocio
      data.redesSociales || '', // Z: Redes Sociales
      data.direccionCasa || '', // AA: Dirección Casa
      data.cumpleanos || '', // AB: Cumpleaños (Mes y Día)
      data.idiomaPrincipalWeb || '', // AC: Idioma Principal Web
      data.dominioDeseado || '', // AD: Dominio Deseado (.com)
      data.funcionalidadesExtra || '', // AE: Funcionalidades Extra
      data.enlacesMaterial || '' // AF: Enlaces Material (Logo/Fotos/Textos)
    ]);

    // 1. Notificación interna al equipo de Rueda La Rola Media
    try {
      sendTeamNotification(data);
    } catch (mailErr) {
      Logger.log('Error enviando correo al equipo: ' + mailErr.toString());
    }

    // 2. Confirmación automática al cliente
    if (SEND_CLIENT_CONFIRMATION && data.correo) {
      try {
        sendClientConfirmation(data);
      } catch (clientMailErr) {
        Logger.log('Error enviando confirmación al cliente: ' + clientMailErr.toString());
      }
    }

    return ContentService.createTextOutput(
      JSON.stringify({
        status: 'success',
        message: 'Datos guardados correctamente'
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({
        status: 'error',
        message: error.toString()
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function rowHtml(label, value) {
  if (!value) return '';
  return (
    '<tr>' +
    '<td style="padding:8px 12px;border-bottom:1px solid #eceef2;color:#64748b;font-size:13px;font-weight:600;width:36%;vertical-align:top;">' +
    escapeHtml(label) +
    '</td>' +
    '<td style="padding:8px 12px;border-bottom:1px solid #eceef2;color:#0f172a;font-size:13px;vertical-align:top;">' +
    escapeHtml(value) +
    '</td>' +
    '</tr>'
  );
}

function sendTeamNotification(data) {
  if (!NOTIFY_EMAILS) return;
  var projectName = data.nombreEmpresaCliente || 'Nuevo proyecto web';
  var subject = 'Nuevo Formulario Web: ' + projectName + ' (' + (data.nombre || 'Cliente') + ')';

  var htmlBody =
    '<div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">' +
    '<div style="background:linear-gradient(135deg,#5B2D90 0%,#A21E7E 55%,#D81684 100%);padding:20px 24px;color:#ffffff;">' +
    '<h2 style="margin:0;font-size:18px;">Nuevo Briefing Web Recibido</h2>' +
    '<p style="margin:4px 0 0;font-size:13px;opacity:0.9;">' +
    escapeHtml(projectName) +
    ' — ' +
    escapeHtml(data.nombre || '') +
    '</p>' +
    '</div>' +
    '<div style="padding:20px 24px;">' +
    '<table style="width:100%;border-collapse:collapse;">' +
    rowHtml('Cliente', data.nombre) +
    rowHtml('Correo', data.correo) +
    rowHtml('WhatsApp', data.whatsapp) +
    rowHtml('Ciudad', data.ciudad) +
    rowHtml('Dirección de casa (facturación)', data.direccionCasa) +
    rowHtml('Cumpleaños', data.cumpleanos) +
    rowHtml('Empresa / Proyecto', data.nombreEmpresaCliente) +
    rowHtml('Actividad', data.actividad) +
    rowHtml('Sitio Web Actual', data.sitioWebActual) +
    rowHtml('Dominio deseado (.com)', data.dominioDeseado) +
    rowHtml('Idioma principal (Bilingüe)', data.idiomaPrincipalWeb) +
    rowHtml('Tipo de página', data.tipoPagina) +
    rowHtml('Objetivos', data.objetivos) +
    rowHtml('Secciones', data.secciones) +
    rowHtml('Funcionalidades extra', data.funcionalidadesExtra) +
    rowHtml('Logotipo', data.tieneLogo) +
    rowHtml('Fotografías', data.tieneFotos) +
    rowHtml('Textos', data.tieneTextos) +
    rowHtml('Enlaces de material', data.enlacesMaterial) +
    rowHtml('Estilo visual', data.estiloVisual) +
    rowHtml('Colores de marca', data.colores) +
    rowHtml('Referencias', data.referencias) +
    rowHtml('Medios de contacto web', data.mediosContacto) +
    rowHtml('Email negocio (web)', data.emailNegocio) +
    rowHtml('WhatsApp negocio', data.whatsappNegocio) +
    rowHtml('Teléfono negocio', data.telefonoNegocio) +
    rowHtml('Dirección negocio', data.direccionNegocio) +
    rowHtml('Redes sociales', data.redesSociales) +
    '</table>' +
    '</div>' +
    '</div>';

  MailApp.sendEmail({
    to: NOTIFY_EMAILS,
    subject: subject,
    htmlBody: htmlBody,
    replyTo: data.correo || undefined
  });
}

function sendClientConfirmation(data) {
  var projectName = data.nombreEmpresaCliente || 'tu proyecto web';
  var subject = 'Recibimos tu solicitud web — Rueda La Rola Media';

  var htmlBody =
    '<div style="font-family:Arial,Helvetica,sans-serif;max-width:580px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">' +
    '<div style="background:linear-gradient(135deg,#5B2D90 0%,#A21E7E 55%,#D81684 100%);padding:22px 24px;color:#ffffff;">' +
    '<h2 style="margin:0;font-size:18px;">¡Gracias, ' +
    escapeHtml(data.nombre || '') +
    '!</h2>' +
    '<p style="margin:4px 0 0;font-size:13px;opacity:0.92;">Rueda La Rola Media</p>' +
    '</div>' +
    '<div style="padding:24px;color:#334155;font-size:14px;line-height:1.6;">' +
    '<p style="margin-top:0;">Hemos recibido correctamente la información para <strong>' +
    escapeHtml(projectName) +
    '</strong>.</p>' +
    '<p>Nuestro equipo ya está revisando tus respuestas para prepararte una propuesta a la medida.</p>' +
    '<p>Si tienes logotipos, fotografías o textos adicionales que quieras compartirnos, puedes responder a este correo o escribirnos directo por WhatsApp al <strong>' +
    WHATSAPP_CONTACT +
    '</strong>.</p>' +
    '<p style="margin-bottom:0;color:#64748b;font-size:12px;">— Equipo Rueda La Rola Media<br/>ruedalarolamedia.com</p>' +
    '</div>' +
    '</div>';

  MailApp.sendEmail({
    to: data.correo,
    subject: subject,
    htmlBody: htmlBody
  });
}

function doOptions(e) {
  var output = ContentService.createTextOutput();
  return output.setMimeType(ContentService.MimeType.TEXT);
}
