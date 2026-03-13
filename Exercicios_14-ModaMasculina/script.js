
document.getElementById('like-icon1').addEventListener('click', function() {
    this.classList.toggle('iconliked');
});

document.getElementById('like-icon2').addEventListener('click', function() {
    this.classList.toggle('iconliked');
});

document.getElementById('like-icon3').addEventListener('click', function() {
    this.classList.toggle('iconliked');
});

document.getElementById('like-icon4').addEventListener('click', function() {
    this.classList.toggle('iconliked');
});



document.getElementById('add-to-cart1').addEventListener('click', function() {
    var quantityElement = document.getElementById('quantity1');
    var currentQuantity = parseInt(quantityElement.textContent);
    var newQuantity = currentQuantity + 1;
    quantityElement.textContent = newQuantity;

    var unitPriceElement = document.getElementById('unit-price1');
    var unitPrice = parseFloat(unitPriceElement.textContent.replace('R$', '').replace(',', '.'));

    var totalPriceElement = document.getElementById('total-price1');
    var totalPrice = newQuantity * unitPrice;
    totalPriceElement.textContent = 'R$ ' + totalPrice.toFixed(2).replace('.', ',');
});

document.getElementById('add-to-cart2').addEventListener('click', function() {
    var quantityElement = document.getElementById('quantity2');
    var currentQuantity = parseInt(quantityElement.textContent);
    var newQuantity = currentQuantity + 1;
    quantityElement.textContent = newQuantity;

    var unitPriceElement = document.getElementById('unit-price2');
    var unitPrice = parseFloat(unitPriceElement.textContent.replace('R$', '').replace(',', '.'));

    var totalPriceElement = document.getElementById('total-price2');
    var totalPrice = newQuantity * unitPrice;
    totalPriceElement.textContent = 'R$ ' + totalPrice.toFixed(2).replace('.', ',');
});

document.getElementById('add-to-cart3').addEventListener('click', function() {
    var quantityElement = document.getElementById('quantity3');
    var currentQuantity = parseInt(quantityElement.textContent);
    var newQuantity = currentQuantity + 1;
    quantityElement.textContent = newQuantity;

    var unitPriceElement = document.getElementById('unit-price3');
    var unitPrice = parseFloat(unitPriceElement.textContent.replace('R$', '').replace(',', '.'));

    var totalPriceElement = document.getElementById('total-price3');
    var totalPrice = newQuantity * unitPrice;
    totalPriceElement.textContent = 'R$ ' + totalPrice.toFixed(2).replace('.', ',');
});

document.getElementById('add-to-cart4').addEventListener('click', function() {
    var quantityElement = document.getElementById('quantity4');
    var currentQuantity = parseInt(quantityElement.textContent);
    var newQuantity = currentQuantity + 1;
    quantityElement.textContent = newQuantity;

    var unitPriceElement = document.getElementById('unit-price4');
    var unitPrice = parseFloat(unitPriceElement.textContent.replace('R$', '').replace(',', '.'));

    var totalPriceElement = document.getElementById('total-price4');
    var totalPrice = newQuantity * unitPrice;
    totalPriceElement.textContent = 'R$ ' + totalPrice.toFixed(2).replace('.', ',');
});




function validarFormulario() {
    const primeiroNome = document.getElementById('primeiro-nome').value;
    const segundoNome = document.getElementById('segundo-nome').value;
    const email = document.getElementById('email').value;
    const cidade = document.getElementById('cidade').value;
    const estado = document.getElementById('estado').value;
    const cep = document.getElementById('cep').value;
    const checkbox = document.getElementById('option').checked;

    if (!primeiroNome) {
        alert('Por favor, preencha o campo Primeiro Nome.');
        return;
    }
    if (!segundoNome) {
        alert('Por favor, preencha o campo Segundo Nome.');
        return;
    }
    if (!email) {
        alert('Por favor, preencha o campo Email.');
        return;
    }
    if (!cidade) {
        alert('Por favor, preencha o campo Cidade.');
        return;
    }
    if (!estado) {
        alert('Por favor, selecione um Estado.');
        return;
    }
    if (!cep) {
        alert('Por favor, preencha o campo CEP.');
        return;
    }
    if (!checkbox) {
        alert('Por favor, aceite os termos e condições.');
        return;
    }

    alert(`Dados salvos:\n
    Primeiro Nome: ${primeiroNome}\n
    Segundo Nome: ${segundoNome}\n
    Email: ${email}\n
    Cidade: ${cidade}\n
    Estado: ${estado}\n
    CEP: ${cep}`);
}
