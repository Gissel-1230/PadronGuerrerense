(function () {
  'use strict';

  /* ===== Header sticky con encogido (shrink) ===== */
  var headerMiddle = document.getElementById('headerMiddle');
  function onScroll() {
    if (!headerMiddle) return;
    if (window.scrollY > 60) {
      headerMiddle.classList.add('shrink', 'stuck');
    } else {
      headerMiddle.classList.remove('shrink', 'stuck');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ===== Menú móvil (off-canvas) ===== */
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

  /* ===== Back to top ===== */
  var backToTop = document.getElementById('backToTop');
  function onScrollBt() {
    if (!backToTop) return;
    if (window.scrollY > 400) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  }
  window.addEventListener('scroll', onScrollBt, { passive: true });
  onScrollBt();
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ===== FAQ (acordeón) ===== */
  document.querySelectorAll('.faq-question').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.parentElement;
      var answer = item.querySelector('.faq-answer');
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq-answer').style.maxHeight = null;
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ================================================================
     DIRECTORIO: datos, búsqueda, filtros y paginación
     ================================================================ */
  var PER_PAGE = 9;
  var data = window.EMPRESAS || [];
  var currentList = [];
  var state = { search: '', sector: '', region: '', municipio: '', page: 1 };
  
  var grid = document.getElementById('empresasGrid');
  var info = document.getElementById('resultsInfo');
  var pagination = document.getElementById('pagination');
  var searchInput = document.getElementById('searchInput');
  var filterSector = document.getElementById('filterSector');
  var filterRegion = document.getElementById('filterRegion');
  var filterMunicipio = document.getElementById('filterMunicipio');
  var clearBtn = document.getElementById('clearFilters');

  function norm(v) {
    return String(v || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  /* Corrección ortográfica automática para nombres propios */
  function toTitleCase(str) {
    var lowers = ['de', 'la', 'las', 'el', 'los', 'y', 'en', 'del'];
    return String(str).toLowerCase().split(/\s+/).map(function (word, index) {
      if (index !== 0 && lowers.indexOf(word) !== -1) {
        return word;
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(' ');
  }

  function unique(list) {
    return list.filter(function (v, i) { return list.indexOf(v) === i; });
  }

  function fillSelect(select, values) {
    values.forEach(function (v) {
      var opt = document.createElement('option');
      opt.value = v;
      opt.textContent = toTitleCase(v);
      select.appendChild(opt);
    });
  }

  /* Opciones de filtros generadas desde los datos */
  fillSelect(filterSector, unique(data.map(function (e) { return e.sector; })).sort());
  fillSelect(filterRegion, unique(data.map(function (e) { return e.region; })).sort());
  fillSelect(filterMunicipio, unique(data.map(function (e) { return e.municipio; })).sort());

  /* Municipios dependientes de la región seleccionada */
  filterRegion.addEventListener('change', function () {
    var region = filterRegion.value;
    state.municipio = '';
    filterMunicipio.innerHTML = '<option value="">Todos los municipios</option>';
    var municipios = unique(
      data.filter(function (e) { return !region || e.region === region; })
        .map(function (e) { return e.municipio; })
    ).sort();
    fillSelect(filterMunicipio, municipios);
    render();
  });

  function getFiltered() {
    var q = norm(state.search);
    return data.filter(function (e) {
      if (state.sector && e.sector !== state.sector) return false;
      if (state.region && e.region !== state.region) return false;
      if (state.municipio && e.municipio !== state.municipio) return false;
      if (q) {
        var hay = norm(e.nombre) + ' ' + norm(e.producto) + ' ' + norm(e.actividad) + ' ' + norm(e.localidad);
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function icon(name) {
    var paths = {
      arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>'
    };
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
  }

  function cardHTML(e) {
    var thumb = e.imagen ? '<img src="' + e.imagen + '" alt="' + e.nombre + '" loading="lazy">' : '<span class="thumb-placeholder">' + initials(e.nombre) + '</span>';
    return '<a class="empresa-card" href="empresa.html?id=' + e.id + '">' +
      '<div class="empresa-thumb">' + thumb + '</div>' +
      '<div class="empresa-body">' +
      '<div class="empresa-head"><h3>' + e.nombre + '</h3><span class="badge-sector">' + e.sector + '</span></div>' +
      '<span class="empresa-producto">' + e.producto + '</span>' +
      '<p class="empresa-actividad">' + e.actividad + '</p>' +
      '<span class="empresa-more">Ver detalles' + icon('arrow') + '</span>' +
      '</div></a>';
  }

  function initials(name) {
    var parts = String(name).trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function render() {
    var list = getFiltered();
    currentList = list;
    var totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    if (state.page > totalPages) state.page = totalPages;
    var start = (state.page - 1) * PER_PAGE;
    var pageItems = list.slice(start, start + PER_PAGE);
    info.textContent = 'Mostrando ' + (list.length === 0 ? 0 : start + 1) + ' a ' + (start + pageItems.length) + ' de ' + list.length + ' empresa' + (list.length === 1 ? '' : 's');
    
    if (pageItems.length === 0) {
      grid.innerHTML = '<div class="empresas-empty"><strong>Sin resultados</strong>No encontramos empresas con los criterios seleccionados. Intenta con otra búsqueda o limpia los filtros.</div>';
    } else {
      grid.innerHTML = pageItems.map(cardHTML).join('');
    }
    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    pagination.innerHTML = '';
    if (totalPages <= 1) return;
    
    var prev = document.createElement('button');
    prev.textContent = ' ';
    prev.setAttribute('aria-label', 'Página anterior');
    prev.disabled = state.page === 1;
    prev.addEventListener('click', function () {
      state.page--; render();
      window.scrollTo({ top: grid.offsetTop - 120, behavior: 'smooth' });
    });
    pagination.appendChild(prev);

    for (var i = 1; i <= totalPages; i++) {
      (function (p) {
        var btn = document.createElement('button');
        btn.textContent = p;
        if (p === state.page) {
          btn.classList.add('active');
          btn.setAttribute('aria-current', 'page');
        }
        btn.addEventListener('click', function () {
          state.page = p; render();
          window.scrollTo({ top: grid.offsetTop - 120, behavior: 'smooth' });
        });
        pagination.appendChild(btn);
      })(i);
    }

    var next = document.createElement('button');
    next.textContent = ' ';
    next.setAttribute('aria-label', 'Página siguiente');
    next.disabled = state.page === totalPages;
    next.addEventListener('click', function () {
      state.page++; render();
      window.scrollTo({ top: grid.offsetTop - 120, behavior: 'smooth' });
    });
    pagination.appendChild(next);
  }

  searchInput.addEventListener('input', function () {
    state.search = searchInput.value; state.page = 1; render();
  });
  filterSector.addEventListener('change', function () {
    state.sector = filterSector.value; state.page = 1; render();
  });
  filterMunicipio.addEventListener('change', function () {
    state.municipio = filterMunicipio.value; state.page = 1; render();
  });
  clearBtn.addEventListener('click', function () {
    state.search = state.sector = state.region = state.municipio = '';
    state.page = 1; searchInput.value = ''; filterSector.value = ''; filterRegion.value = '';
    filterMunicipio.innerHTML = '<option value="">Todos los municipios</option>';
    fillSelect(filterMunicipio, unique(data.map(function (e) { return e.municipio; })).sort());
    render();
  });

  /* ================================================================
     MODAL DE ESTADÍSTICAS Y ANIMACIONES
     ================================================================ */

  // 1. Crear e inyectar el Modal en el DOM
  var statsModal = document.createElement('div');
  statsModal.className = 'stats-modal-backdrop';
  statsModal.setAttribute('role', 'dialog');
  statsModal.setAttribute('aria-modal', 'true');
  statsModal.innerHTML = '<div class="stats-modal"><div class="stats-modal-header"><h3 id="statsModalTitle"></h3><button id="statsModalClose" aria-label="Cerrar" class="stats-modal-close">&times;</button></div><div class="stats-modal-body"><ul id="statsModalList" class="modal-list"></ul></div></div>';
  document.body.appendChild(statsModal);

  var statsModalTitle = document.getElementById('statsModalTitle');
  var statsModalList = document.getElementById('statsModalList');
  var statsModalClose = document.getElementById('statsModalClose');

  function openStatsModal(title, itemsHtml) {
    statsModalTitle.textContent = title;
    statsModalList.innerHTML = itemsHtml;
    statsModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeStatsModal() {
    statsModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  statsModalClose.addEventListener('click', closeStatsModal);
  statsModal.addEventListener('click', function(e) {
    if (e.target === statsModal) closeStatsModal();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && statsModal.classList.contains('open')) closeStatsModal();
  });

  function animateCounter(el, target, duration) {
    var startTime = null;
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  function renderStats() {
    var wrap = document.getElementById('statsBreakdown');
    if (!wrap) return;

    // Obtener listas únicas desde los datos dinámicos y aplicar formato ortográfico
    var sectores = unique(data.map(function(e) { return toTitleCase(e.sector); })).sort();
    
    // Regiones base por si están vacías, sumando las que vengan de DB
    var baseRegiones = ['Acapulco', 'Centro', 'Costa Chica', 'Costa Grande', 'Montaña', 'Norte', 'Tierra Caliente'];
    var dynamicRegiones = unique(data.map(function(e) { return toTitleCase(e.region); }));
    var allRegiones = unique(baseRegiones.concat(dynamicRegiones)).sort();

    // Municipios base requeridos + todos los dinámicos (formateados)
    var baseMunicipios = ['Acapulco de Juárez', 'Chilpancingo de los Bravo', 'Iguala de la Independencia', 'Taxco de Alarcón', 'Zihuatanejo de Azueta', 'Tlapa de Comonfort', 'Tepecoacuilco de Trujano'];
    var dynamicMunicipios = unique(data.map(function(e) { return toTitleCase(e.municipio); }));
    var allMunicipios = unique(baseMunicipios.concat(dynamicMunicipios)).sort();

    // Actualizar contadores superiores
    var statEmpresas = document.getElementById('statEmpresas');
    var statSectores = document.getElementById('statSectores');
    var statMunicipios = document.getElementById('statMunicipios');
    if (statEmpresas) statEmpresas.setAttribute('data-target', data.length);
    if (statSectores) statSectores.setAttribute('data-target', sectores.length);
    if (statMunicipios) statMunicipios.setAttribute('data-target', allMunicipios.length);

    // Animación IntersectionObserver
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.value').forEach(function (el) {
            var target = parseInt(el.getAttribute('data-target'));
            animateCounter(el, target, 2000);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    if (document.getElementById('dataCol')) observer.observe(document.getElementById('dataCol'));

    // Función constructora para las columnas principales (sectores: todos; región/municipio: máx 4 + Ver Más)
    function createColumnHTML(title, items, countFn, type) {
      var limit = type === 'sector' ? 5 : 4;
      var html = '<div class="stat-col-breakdown"><h4>' + title + '</h4><ul>';
      var visibleItems = items.slice(0, limit);
      
      visibleItems.forEach(function(item) {
        html += '<li><span>' + item + '</span><strong>' + countFn(item) + '</strong></li>';
      });
      html += '</ul>';

      if (items.length > limit) {
        html += '<button type="button" class="btn-ver-mas" data-type="' + type + '">Ver Más</button>';
      }
      html += '</div>';
      return html;
    }

    // Funciones de conteo (usando 'norm' para evitar problemas de mayúsculas/acentos)
    var countSector = function(s) { return data.filter(function(e) { return norm(e.sector) === norm(s); }).length; };
    var countRegion = function(r) { return data.filter(function(e) { return norm(e.region) === norm(r); }).length; };
    var countMuni = function(m) { return data.filter(function(e) { return norm(e.municipio) === norm(m); }).length; };

    // Inyectar HTML de las tres columnas
    wrap.innerHTML = 
      createColumnHTML('Por sector', sectores, countSector, 'sector') +
      createColumnHTML('Por región', allRegiones, countRegion, 'region') +
      createColumnHTML('Por municipio', allMunicipios, countMuni, 'municipio');

    // Asignar eventos a los botones de "Ver todos"
    wrap.querySelectorAll('.btn-ver-mas').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var type = this.getAttribute('data-type');
        var title = ''; var listItems = []; var countFn = null;

        if (type === 'sector') { title = 'Todos los sectores'; listItems = sectores; countFn = countSector; }
        else if (type === 'region') { title = 'Todas las regiones'; listItems = allRegiones; countFn = countRegion; }
        else if (type === 'municipio') { title = 'Todos los municipios'; listItems = allMunicipios; countFn = countMuni; }

        var modalHtml = listItems.map(function(item) {
          return '<li><span>' + item + '</span><strong>' + countFn(item) + '</strong></li>';
        }).join('');

        openStatsModal(title, modalHtml);
      });
    });
  }

  renderStats();
  render();

})();