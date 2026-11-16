document.querySelectorAll('.haircutcard').forEach((card) => {
    const btn = card.querySelector('.btn');
    const params = new URLSearchParams({
        name: card.dataset.name,
        price: card.dataset.price,
        img: card.dataset.img,
    });
    btn.href = 'appointment.html?' + params.toString();
});
