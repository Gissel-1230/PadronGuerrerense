(function () {
  'use strict';

  var data = window.EMPRESAS || [];

  function norm(v) {
    return String(v || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  /* Formato ortográfico: Primera letra mayúscula de cada palabra (excepto conectores) */
  function toTitleCase(str) {
    if (!str) return '';
    var lowers = ['de', 'la', 'las', 'el', 'los', 'y', 'en', 'del', 'con', 'para', 'a', 'por'];
    return String(str).toLowerCase().split(/\s+/).map(function (word, index) {
      if (index !== 0 && lowers.indexOf(word) !== -1) {
        return word;
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(' ');
  }

  function initials(name) {
    var parts = String(name).trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function formatPhone(t) {
    var d = String(t).replace(/\D/g, '');
    return d.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
  }

  function icon(name) {
    var paths = {
      pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
      building: '<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4"/><line x1="8" y1="6" x2="10" y2="6"/><line x1="8" y1="10" x2="10" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="6" x2="16" y2="6"/><line x1="14" y1="10" x2="16" y2="10"/><line x1="14" y1="14" x2="16" y2="14"/>',
      home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
      phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
      mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
      facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
      instagram: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
      x: '<path d="M4 4l16 16M20 4L4 20"/>'
    };
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
  }

  function socialHTML(e) {
    var items = [];
    if (e.facebook) items.push('<a href="' + e.facebook + '" target="_blank" rel="noopener" aria-label="Facebook de ' + e.nombre + '">' + icon('facebook') + '</a>');
    if (e.instagram) items.push('<a href="' + e.instagram + '" target="_blank" rel="noopener" aria-label="Instagram de ' + e.nombre + '">' + icon('instagram') + '</a>');
    if (e.x) items.push('<a href="' + e.x + '" target="_blank" rel="noopener" aria-label="X de ' + e.nombre + '">' + icon('x') + '</a>');
    return items.length ? '<div class="empresa-social">' + items.join('') + '</div>' : '<span class="no-data">Sin redes sociales registradas</span>';
  }

  /* ===== Menú móvil ===== */
  var trigger = document.getElementById('menuTrigger');
  var offcanvas = document.getElementById('offcanvas');
  var backdrop = document.getElementById('offcanvasBackdrop');
  var closeBtn = document.getElementById('offcanvasClose');

  function openMenu() {
    offcanvas.classList.add('open');
    backdrop.classList.add('open');
    offcanvas.setAttribute('aria-hidden', 'false');
    trigger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    offcanvas.classList.remove('open');
    backdrop.classList.remove('open');
    offcanvas.setAttribute('aria-hidden', 'true');
    trigger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (trigger && offcanvas) {
    trigger.addEventListener('click', function () {
      if (offcanvas.classList.contains('open')) closeMenu();
      else openMenu();
    });
    closeBtn.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ===== Render del detalle ===== */
  function render() {
    var wrap = document.getElementById('detailCard');
    var id = parseInt(new URLSearchParams(window.location.search).get('id'), 10);
    var e = data.filter(function (x) { return x.id === id; })[0];

    if (!e) {
      wrap.innerHTML = '<div class="empresas-empty"><strong>Empresa no encontrada</strong>El enlace puede ser incorrecto o la empresa ya no está en el padrón.<br><br><a class="btn btn-primary" href="index.html#directorio">Volver al directorio</a></div>';
      return;
    }

    document.title = toTitleCase(e.nombre) + ' - Padrón de Empresas Guerrerenses';

    var thumb = e.imagen ? '<img src="' + e.imagen + '" alt="' + e.nombre + '">' : '<span class="thumb-placeholder">' + initials(e.nombre) + '</span>';
    var tel = e.telefono ? '<a href="tel:' + e.telefono + '">' + icon('phone') + formatPhone(e.telefono) + '</a>' : '<span class="no-data">Sin teléfono registrado</span>';
    var mail = e.correo ? '<a href="mailto:' + e.correo + '">' + icon('mail') + e.correo + '</a>' : '<span class="no-data">Sin correo registrado</span>';

    // Formateo de todos los campos con la primera letra en mayúscula (Title Case)
    var empresaNombre = toTitleCase(e.nombre);
    var empresaSector = toTitleCase(e.sector);
    var empresaActividad = toTitleCase(e.actividad);
    var empresaProducto = toTitleCase(e.producto);
    
    var regionTitle = toTitleCase(e.region);
    var municipioTitle = toTitleCase(e.municipio);
    var localidadTitle = toTitleCase(e.localidad);

    wrap.innerHTML = '<div class="detail-layout">' +
      '<div class="detail-thumb">' + thumb + '</div>' +
      '<div class="detail-info">' +
      
      // Título de la empresa
      '<span class="detail-eyebrow">Empresa</span>' +
      '<h3 class="detail-title">' + empresaNombre + '</h3>' +

      // Bloque de datos como etiquetas píldora
      '<div class="detail-fields">' +
        '<p><span class="badge-pill">Sector: <span class="badge-value">' + empresaSector + '</span></span></p>' +
        '<p><span class="badge-pill">Actividad: <span class="badge-value">' + empresaActividad + '</span></span></p>' +
        '<p><span class="badge-pill">Producto: <span class="badge-value">' + empresaProducto + '</span></span></p>' +
      '</div>' +

      // Bloque de ubicación sin negritas en las etiquetas
      '<div class="detail-block">' +
        '<span class="empresa-contact-title">Ubicación</span>' +
        '<div class="detail-location">' +
          '<p>' + icon('pin') + '<span class="label-field">Región:</span> ' + regionTitle + '</p>' +
          '<p>' + icon('building') + '<span class="label-field">Municipio:</span> ' + municipioTitle + '</p>' +
          '<p>' + icon('home') + '<span class="label-field">Localidad:</span> ' + localidadTitle + '</p>' +
        '</div>' +
      '</div>' +

      '<div class="detail-block">' +
        '<span class="empresa-contact-title">Medios de contacto</span>' +
        '<div class="detail-contact">' + tel + mail + '</div>' +
      '</div>' +

      '<div class="detail-block">' +
        '<span class="empresa-contact-title">Redes sociales</span>' +
        '<div class="detail-contact">' + socialHTML(e) + '</div>' +
      '</div>' +

      '</div>' +
      '</div>' +
      '<div class="detail-footer">' +
      '<p>¿Quieres que tu empresa aparezca en el padrón?</p>' +
      '<a class="btn btn-primary" href="index.html#registro">Quiero registrarme</a>' +
      '</div>';
  }

  render();
})();