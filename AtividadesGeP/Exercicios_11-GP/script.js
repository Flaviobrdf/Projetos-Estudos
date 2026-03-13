function lerText(idText, idButton) {
    const maisTexto = document.getElementById(idText);
    const link = document.getElementById(idButton);

    if (maisTexto.style.display === 'none') {
        maisTexto.style.display = 'inline';
        link.style.color = '#238';
        link.textContent = 'Leia Menos';
    } else {
        maisTexto.style.display = 'none';
        link.textContent = 'Saiba Mais';
        link.style.color = '#238';
    }
}

function preco() {
    alert("Na nossa empresa, estamos comprometidos em oferecer os melhores preços do mercado para você. Trabalhamos incansavelmente para garantir que nossos produtos e serviços sejam acessíveis, sem comprometer a qualidade.");
}

function solucao() {
    alert("A viagem espacial, antes restrita a astronautas e cientistas, está se tornando uma realidade acessível graças aos avanços tecnológicos e ao investimento de empresas privadas. Empresas como SpaceX, Blue Origin e Virgin Galactic estão liderando essa revolução, oferecendo soluções inovadoras para tornar o turismo espacial uma experiência possível para todos.");
}

function comunidade() {
    alert("Nossa comunidade de viajantes espaciais é um grupo dedicado de entusiastas e exploradores que compartilham uma paixão pelo cosmos. Aqui, você encontrará pessoas de todas as partes do mundo, unidas pelo desejo de descobrir o universo e viver experiências únicas além da Terra.");
}

function sobreNos() {
    alert("A G&P Agência Espacial é uma empresa inovadora dedicada a explorar e expandir os horizontes do espaço. Com uma equipe de especialistas altamente qualificados e tecnologia de ponta, a G&P está na vanguarda da pesquisa e desenvolvimento espacial.");
}

function login() {
    alert("Entre e acesse os melhores produtos.");
}

function cadastre() {
    alert("Cadastre para se tornar um viajante do espaço.");
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function checkEmail() {
    const email = document.getElementById('sEmail').value;

    if (!validateEmail(email)) {
        alert('Por favor, insira um e-mail válido.');
        return;
    } else {
        alert(`Olá. Agradecemos seu interesse. Enviaremos notícias no e-mail informado ${email}.`)
    }
}