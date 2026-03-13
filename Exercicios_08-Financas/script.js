function bemvindofinans() {
    alert("Bem vindo(a) ao site finans!")
}

function homeAlert() {
    alert("Você clicou em Home!")
}

function recursosAlert() {
    alert("Você clicou em Recursos!")
}

function beneficiosAlert() {
    alert("Você clicou em Beneficios!")
}

function precosAlert() {
    alert("Você clicou em Preços!")
}

function entrarAlert() {
    alert("Você clicou em Entrar!")
}

function cadastrarEmail() {
    let email=document.getElementById('inputEmail').value;
    let regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  if (regex.test(email)) {
    alert("E-mail cadastrado: " + email);
  } else {
    alert("Por favor, insira um e-mail válido.");
  }
}

function saibaMAis() {
    alert("Cadastre seu e-mail e entraremos em contato.")
}

function homeBT() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
