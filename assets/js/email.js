/*
 * Builds the contact email link at page load so the full address never
 * appears in the HTML source, which keeps most spam harvesters away.
 * Without JavaScript, visitors see "contact [at] keremgorkemarslan [dot] com".
 */
(function () {
	var user = 'contact';
	var domain = 'keremgorkemarslan' + '.' + 'com';
	var links = document.querySelectorAll('a.js-email');
	for (var i = 0; i < links.length; i++) {
		var address = user + '@' + domain;
		links[i].setAttribute('href', 'mailto:' + address);
		links[i].textContent = address;
	}
})();
