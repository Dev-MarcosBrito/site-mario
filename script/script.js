(() => {
    const whatsappAnchor = document.querySelector('.whatsapp-float');
    if (!whatsappAnchor) {
        return;
    }

    const whatsappUrl = whatsappAnchor.getAttribute('href');
    const buttons = document.querySelectorAll('.button-header, .button-main');

    const handleClick = (event) => {
        event.preventDefault();

        if (!whatsappUrl) {
            console.warn('Link do WhatsApp não configurado.');
            return;
        }

        if (whatsappUrl.includes('SEU_NUMERO')) {
            alert('Atualize o número de WhatsApp no link flutuante para habilitar o redirecionamento.');
            return;
        }

        window.open(whatsappUrl, '_blank', 'noopener');
    };

    buttons.forEach((button) => button.addEventListener('click', handleClick));
})();
