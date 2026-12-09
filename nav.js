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
