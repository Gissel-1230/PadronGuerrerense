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

	/* ===== Hero slider (fade, autoplay 4s) ===== */
	var slider = document.getElementById('heroSlider');
	var slides = slider ? slider.querySelectorAll('.slide') : [];
	var dotsWrap = document.getElementById('heroDots');
	var current = 0;
	var timer = null;

	if (slides.length > 1) {
		slides.forEach(function (_, i) {
			var dot = document.createElement('button');
			dot.setAttribute('aria-label', 'Ir al slide ' + (i + 1));
			if (i === 0) dot.classList.add('active');
			dot.addEventListener('click', function () {
				goTo(i);
				restart();
			});
			dotsWrap.appendChild(dot);
		});
	}

	function goTo(index) {
		slides[current].classList.remove('active');
		current = (index + slides.length) % slides.length;
		slides[current].classList.add('active');
		var dots = dotsWrap.children;
		for (var i = 0; i < dots.length; i++) {
			dots[i].classList.toggle('active', i === current);
		}
	}

	function next() { goTo(current + 1); }
	function prev() { goTo(current - 1); }

	function restart() {
		if (timer) clearInterval(timer);
		timer = setInterval(next, 4000);
	}

	if (slides.length > 1) {
		var nextBtn = document.getElementById('heroNext');
		var prevBtn = document.getElementById('heroPrev');
		nextBtn.addEventListener('click', function () { next(); restart(); });
		prevBtn.addEventListener('click', function () { prev(); restart(); });
		restart();
	}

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

	/* Submenús desplegables en el menú móvil */
	var navItems = document.querySelectorAll('.offcanvas-nav li.has-children, .offcanvas-nav > ul > li > ul');
	document.querySelectorAll('.offcanvas-nav > ul > li').forEach(function (li) {
		var link = li.querySelector(':scope > a');
		if (!link) return;
		link.addEventListener('click', function (e) {
			var sub = li.querySelector(':scope > ul.submenu');
			if (!sub) return;
			e.preventDefault();
			li.classList.toggle('open');
		});
	});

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
})();