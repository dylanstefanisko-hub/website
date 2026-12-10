// Show clean addresses: /abbott instead of /abbott.html, and / instead of /index.html.
// (Static hosting can't redirect, so this tidies the address bar when someone arrives on an old .html link.)
(function () {
    if (location.protocol === 'file:') return;
    try {
        var path = location.pathname;
        var clean = path.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
        if (clean !== path) history.replaceState(null, '', clean + location.search + location.hash);
    } catch (e) { /* leave the address as is */ }
})();

// Visitor stats (GoatCounter: free, cookie-free). To switch on, put your GoatCounter site code between the
// quotes below, e.g. 'dylanstefanisko' for dylanstefanisko.goatcounter.com. Left empty, nothing loads.
(function () {
    var code = 'dylanstefanisko';
    if (!code || location.protocol === 'file:' || /^(localhost|127\.|\[::1\])/.test(location.hostname)) return;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', 'https://' + code + '.goatcounter.com/count');
    document.head.appendChild(s);
})();

// Email links: the address is assembled here so it never sits in the page source as plain text.
// To change the address, edit data-user and data-domain on the links in index.html and contact.html.
document.querySelectorAll('[data-mail]').forEach(function (a) {
    a.href = 'mailto:' + a.dataset.user + '@' + a.dataset.domain + '?subject=' + encodeURIComponent('Hello from dylanstefanisko.com');
});
document.querySelectorAll('[data-mail-text]').forEach(function (el) {
    el.textContent = el.dataset.user + '@' + el.dataset.domain;
});

// Work dropdown: opens on hover with a mouse, on click or tap otherwise.
(function () {
    var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    document.querySelectorAll('.nav-drop').forEach(function (d) {
        if (!canHover) return;
        var timer;
        d.addEventListener('mouseenter', function () { clearTimeout(timer); d.setAttribute('open', ''); });
        d.addEventListener('mouseleave', function () { timer = setTimeout(function () { d.removeAttribute('open'); }, 200); });
        // with a mouse, clicking "Work" keeps the menu open instead of toggling it shut
        d.querySelector('summary').addEventListener('click', function (e) {
            if (d.hasAttribute('open')) { e.preventDefault(); }
        });
    });

    // close when clicking elsewhere or pressing Escape
    document.addEventListener('click', function (e) {
        document.querySelectorAll('.nav-drop[open]').forEach(function (d) {
            if (!d.contains(e.target)) d.removeAttribute('open');
        });
    });
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        document.querySelectorAll('.nav-drop[open]').forEach(function (d) {
            d.removeAttribute('open');
            d.querySelector('summary').focus();
        });
    });
})();

// Exhibit images open in a simple lightbox. Without JavaScript they open as plain links.
document.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('.exhibit a, .flow-shot') : null;
    if (!link || link.target === '_blank') return;
    e.preventDefault();
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Enlarged image');
    var img = document.createElement('img');
    img.src = link.getAttribute('href');
    img.alt = (link.querySelector('img') || {}).alt || '';
    box.appendChild(img);
    function close() { box.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(ev) { if (ev.key === 'Escape') close(); }
    box.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(box);
});
