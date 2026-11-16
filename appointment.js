const params = new URLSearchParams(window.location.search);
const name = params.get('name');
const price = params.get('price');
const img = params.get('img');

if (name && price && img) {
    document.getElementById('selected-img').src = img;
    document.getElementById('selected-img').alt = name + ' haircut';
    document.getElementById('selected-name').textContent = name;
    document.getElementById('selected-price').textContent = 'R' + price;
} else {
    // nobody picked a haircut, send them back
    window.location.href = 'booknow.html';
}
