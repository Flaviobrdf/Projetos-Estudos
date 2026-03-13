document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();

    var nome = document.getElementById('nome').value;
    var email = document.getElementById('email').value;

    if (nome && email) {
        alert(`Olá ${nome}. Agradecemos pelo contato. Responderemos sua mensagem no e-mail informado: ${email}.`);
    } else {
        alert('Por favor, preencha todos os campos.');
    }
});
