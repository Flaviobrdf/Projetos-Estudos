
document.getElementById('cnpj').addEventListener('input', function (e) {
    this.value = this.value.replace(/[^a-zA-Z0-9]/g, '').substring(0, 14);
});

function validarCNPJ() {
    let cnpj = document.getElementById('cnpj').value;
    cnpj = cnpj.replace(/[^a-zA-Z0-9]/g, '');

    if (cnpj.length !== 14) {
        alert('CNPJ deve ter 14 caracteres.');
        return;
    }

    const calcularDigito = (cnpj, posicoes) => {
        let soma = 0;
        for (let i = 0; i < posicoes.length; i++) {
            let char = cnpj[i].toUpperCase();
            let valor = char.charCodeAt(0) - 48;
            soma += valor * posicoes[i];
        }
        const resto = soma % 11;
        return resto < 2 ? 0 : 11 - resto;
    };

    const posicoes1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const posicoes2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

    const cnpjBase = cnpj.substring(0, 12);
    const digito1 = calcularDigito(cnpjBase, posicoes1);
    const digito2 = calcularDigito(cnpjBase + digito1.toString(), posicoes2);

    const cnpjCompleto = cnpjBase + digito1.toString() + digito2.toString();

    if (cnpj.toUpperCase() === cnpjCompleto.toUpperCase()) {
        alert('CNPJ válido!');
    } else {
        alert('CNPJ inválido.');
    }
}