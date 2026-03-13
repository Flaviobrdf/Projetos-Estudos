function imc() {
	
    var numTexto;
	var nome = document.getElementById("nome").value;
    var alturaM = document.getElementById("alturaM").value;
    var alturaCM = document.getElementById("alturaCM").value;
    var pesoK = document.getElementById("pesoK").value;
    var pesoG = document.getElementById("pesoG").value;

	numTexto = verTexto(nome);
	if (nome === "") {
		msgAlerta("nome", nome);
	} else {
		if (numTexto !== "texto") {
			alert("O campo Nome aceita apenas letras.");
			nome.classList.add("erro");
		} else {
			numTexto = verTexto(alturaM);
			if (alturaM === "") {
				msgAlerta("altura (m)", alturaM);
			} else {
				if (numTexto !== "numero") {
					alert("O campo Altura (m) aceita apenas números");
				} else {
					
					numTexto = verTexto(alturaCM);
					if (alturaCM === "") {
						msgAlerta("altura (cm)", alturaCM);
					} else {
						if (numTexto !== "numero") {
							alert("O campo Altura (cm) aceita apenas números");
						} else {
							
							numTexto = verTexto(pesoK);
							if (pesoK === "") {
								msgAlerta("peso (k)", pesoK);
							} else {
								if (numTexto !== "numero") {
									alert("O campo peso (k) aceita apenas números");
								} else {
									
									numTexto = verTexto(pesoG);

									if (pesoG === "") {
										msgAlerta("peso (G)", pesoG);
									} else {
										if (numTexto !== "numero") {
											alert("O campo peso (g) aceita apenas números");
										} else {
											pesoK = parseInt(pesoK);
											pesoG = parseInt(pesoG);
											pesoK += (pesoG / 1000);
											alturaM = parseInt(alturaM);
											alturaCM = parseInt(alturaCM);
											alturaM += (alturaCM / 100);
											var calcImc = (pesoK / (alturaM * alturaM)).toFixed(2);
                                            resposta(calcImc, nome)
										}
									}
								}
							}
						}
					}
				}
			}
		}
	}
}

function resposta(calcImc, nome){
    
    if (calcImc <= 18.5) {
        resultImc = `${nome}, seu IMC é de ${calcImc}: baixo peso. Pode indicar um estado de consumo do organismo, com poucas reservas e riscos associados.`;
        corParagrafo("orange");
    } else if (calcImc < 25) {
        resultImc = `${nome}, seu IMC é de ${calcImc}: peso adequado. Tudo indica que está tudo bem, mas é importante avaliar outros parâmetros da composição corporal, para compreender se estão dentro do recomendado.`;
        corParagrafo("lightgreen");
    } else if (calcImc < 30) {
        resultImc = `${nome}, seu IMC é de ${calcImc}:  sobrepeso. O sobrepeso está associado ao risco de doenças como diabetes e hipertensão. Então, atenção! Consulte um médico e reveja hábitos para reverter o quadro.`;
        corParagrafo("yellow");
    } else if (calcImc < 35) {
        resultImc = `${nome}, seu IMC é de ${calcImc}: obesidade grau I. É importante buscar orientação médica e nutricional para entender melhor o seu caso, mesmo que os exames (colesterol e glicemia, por exemplo) estejam normais.`;
        corParagrafo("lightpink");
    } else if (calcImc < 40) {
        resultImc = `${nome}, seu IMC é de ${calcImc}: obesidade grau II. Indica um quadro de obesidade mais evoluído, mesmo com exames laboratoriais dentro da normalidade, não se deve atrasar a busca por orientação médica e nutricional.`;
        corParagrafo("Salmon");
    } else {
        resultImc = `${nome}, seu IMC é de ${calcImc}: obesidade grau III. Nesse ponto, a chance de já estarmos diante de outras doenças associadas é mais elevada. É fundamental buscar orientação médica.`;
        corParagrafo("LightCoral");
    }
    document.getElementById("saidaP").textContent = resultImc;
}

function verTexto(string) {
	var numero = /^[0-9]+$/.test(string);
	var texto = /^[a-zA-Z\u00C0-\u00FF\s]+$/.test(string);
	if (texto && !numero) {
		return "texto"
	} else if (!texto && numero) {
		return "numero"
	}
}

function msgAlerta(string, entrada) {
	if (entrada === "") {
		alert(`O campo ${string} está em branco, é preciso preencher para prosseguir com o cálculo.`);
	}
}

function corParagrafo(string) {
	var paragrafo = document.getElementById("saidaP");
	paragrafo.style.color = string;
}