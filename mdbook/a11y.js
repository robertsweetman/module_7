// mdBook renders the sidebar toggle as a <label> carrying aria-label,
// aria-controls and aria-expanded, which a <label> may not use. Give it a
// button role (where those attributes are valid) and keyboard support.
(function () {
    const toggle = document.getElementById('mdbook-sidebar-toggle');
    if (!toggle) {
        return;
    }
    toggle.setAttribute('role', 'button');
    if (!toggle.hasAttribute('tabindex')) {
        toggle.setAttribute('tabindex', '0');
    }
    toggle.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle.click();
        }
    });
})();
