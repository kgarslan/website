// Night mode. Priority: the visitor's manual choice, then the device setting,
// then (only if the device reports no preference) the visitor's local time.
(function () {
	var NIGHT_START = 19, NIGHT_END = 7; // fallback: dark from 19:00 to 07:00
	var root = document.documentElement;
	var mqDark = window.matchMedia('(prefers-color-scheme: dark)');
	var mqLight = window.matchMedia('(prefers-color-scheme: light)');
	function saved() {
		try { return localStorage.getItem('theme'); } catch (e) { return null; }
	}
	function auto() {
		if (mqDark.matches) return true;
		if (mqLight.matches) return false;
		var h = new Date().getHours();
		return h >= NIGHT_START || h < NIGHT_END;
	}
	function apply() {
		var s = saved();
		var dark = s ? s === 'dark' : auto();
		if (root.classList.contains('dark') !== dark) {
			root.classList.toggle('dark', dark);
			document.dispatchEvent(new Event('themechange'));
		}
	}
	apply();
	// follow device changes (e.g. automatic sunset switch) and the clock
	[mqDark, mqLight].forEach(function (mq) {
		if (mq.addEventListener) mq.addEventListener('change', apply);
		else if (mq.addListener) mq.addListener(apply);
	});
	setInterval(apply, 60000);
	document.addEventListener('DOMContentLoaded', function () {
		var b = document.createElement('button');
		b.type = 'button';
		b.className = 'theme-toggle';
		function label() {
			var d = root.classList.contains('dark');
			b.innerHTML = '<span class="icon solid fa-' + (d ? 'sun' : 'moon') + '" aria-hidden="true"></span>';
			b.title = d ? 'Switch to light mode' : 'Switch to night mode';
			b.setAttribute('aria-label', b.title);
		}
		document.addEventListener('themechange', label);
		b.addEventListener('click', function () {
			var d = root.classList.toggle('dark');
			try { localStorage.setItem('theme', d ? 'dark' : 'light'); } catch (e) {}
			label();
		});
		label();
		var icons = document.querySelector('#header .icons');
		if (icons) {
			var li = document.createElement('li');
			li.appendChild(b);
			icons.appendChild(li);
		} else {
			document.body.appendChild(b);
		}
	});
})();
