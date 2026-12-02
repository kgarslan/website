// Night mode: follows the device setting until the visitor chooses.
(function () {
	var root = document.documentElement, saved = null;
	try { saved = localStorage.getItem('theme'); } catch (e) {}
	var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
	root.classList.toggle('dark', dark);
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
