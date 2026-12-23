// Phones open the LINE app directly. Devices with a mouse get the QR code instead.
const dialog = document.getElementById('line-dialog');
const desktop = window.matchMedia('(hover: hover) and (pointer: fine)');

document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-line]');
    if (!link || !desktop.matches || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    document.getElementById('line-message').textContent = link.dataset.line;
    document.getElementById('line-open').href = link.href;
    dialog.showModal();
});

dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
});

const menu = document.querySelector('.menu');
document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus();
});
