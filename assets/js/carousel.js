/* Homepage "Upcoming" carousel: auto-advances, pauses on hover/focus, hides expired slides. */
(function () {
	var root = document.getElementById('upcoming-carousel');
	if (!root) return;
	var track = root.querySelector('.hc-track');
	var viewport = root.querySelector('.hc-viewport');
	var dotsBox = root.querySelector('.hc-dots');
	var today = new Date().toISOString().slice(0, 10);

	// Remove slides whose data-until date has passed
	Array.prototype.slice.call(root.querySelectorAll('.hc-slide')).forEach(function (s) {
		var until = s.getAttribute('data-until');
		if (until && today >= until) s.parentNode.removeChild(s);
	});
	var slides = root.querySelectorAll('.hc-slide');
	if (!slides.length) { root.style.display = 'none'; return; }
	if (slides.length === 1) { root.classList.add('hc-single'); return; }

	var i = 0, timer = null, DELAY = 6000;
	var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	var dots = [];
	for (var k = 0; k < slides.length; k++) {
		var d = document.createElement('button');
		d.type = 'button';
		d.setAttribute('role', 'tab');
		d.setAttribute('aria-label', 'Go to slide ' + (k + 1));
		d.addEventListener('click', (function (n) { return function () { go(n); restart(); }; })(k));
		dotsBox.appendChild(d);
		dots.push(d);
	}

	function go(n) {
		i = (n + slides.length) % slides.length;
		track.style.transform = 'translateX(' + (-100 * i) + '%)';
		for (var k = 0; k < slides.length; k++) {
			dots[k].setAttribute('aria-selected', k === i ? 'true' : 'false');
			slides[k].setAttribute('aria-hidden', k === i ? 'false' : 'true');
			var links = slides[k].querySelectorAll('a');
			for (var j = 0; j < links.length; j++) links[j].tabIndex = k === i ? 0 : -1;
		}
	}
	function start() { if (!reduce && !timer) timer = setInterval(function () { go(i + 1); }, DELAY); }
	function stop() { clearInterval(timer); timer = null; }
	function restart() { stop(); start(); }

	root.querySelector('.hc-prev').addEventListener('click', function () { go(i - 1); restart(); });
	root.querySelector('.hc-next').addEventListener('click', function () { go(i + 1); restart(); });
	root.addEventListener('mouseenter', stop);
	root.addEventListener('mouseleave', start);
	root.addEventListener('focusin', stop);
	root.addEventListener('focusout', start);
	viewport.addEventListener('keydown', function (e) {
		if (e.key === 'ArrowLeft') { go(i - 1); restart(); }
		if (e.key === 'ArrowRight') { go(i + 1); restart(); }
	});

	// Touch swipe
	var x0 = null;
	viewport.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; stop(); }, { passive: true });
	viewport.addEventListener('touchend', function (e) {
		if (x0 === null) return;
		var dx = e.changedTouches[0].clientX - x0;
		if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
		x0 = null; start();
	});
	document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });

	go(0);
	start();
})();
