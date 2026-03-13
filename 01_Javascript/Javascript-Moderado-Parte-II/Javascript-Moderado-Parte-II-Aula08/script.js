const div_data = document.getElementById("div_data");
const div_relogio = document.getElementById("div_relogio");
const btn_ativar = document.getElementById("btn_ativar");
const btn_parar = document.getElementById("btn_parar");
const tmp_alarme = document.getElementById("tmp_alarme");
const hora_alarme = document.getElementById("hora_alarme");
const timer = document.getElementById("timer");

const som_alarme = new Audio("alarme.mp3");
som_alarme.loop = true;

let ts_atual = null;
let ts_alarme = null;
let alarme_ativado = false;
let alarme_tocando = false;

// Ativar alarme
btn_ativar.addEventListener("click", () => {
    ts_atual = Date.now();
    ts_alarme = ts_atual + (tmp_alarme.value * 1000);
    alarme_ativado = true;

    const dt_alarme = new Date(ts_alarme);
    hora_alarme.innerHTML = "Hora do alarme: " +
        dt_alarme.getHours().toString().padStart(2, "0") + ":" +
        dt_alarme.getMinutes().toString().padStart(2, "0") + ":" +
        dt_alarme.getSeconds().toString().padStart(2, "0");
});

// Parar alarme
btn_parar.addEventListener("click", () => {
    alarme_ativado = false;
    alarme_tocando = false;
    hora_alarme.innerHTML = "Hora do Alarme:";
    tmp_alarme.value = 0;
    timer.classList.remove("alarme");
    som_alarme.pause();
    som_alarme.currentTime = 0;
});

// Mostrar data
const data = new Date();
let dia = data.getDate().toString().padStart(2, "0");
let mes = (data.getMonth() + 1).toString().padStart(2, "0");
const data_r = dia + "/" + mes + "/" + data.getFullYear();
div_data.innerHTML = data_r;

// Relógio em tempo real
const relogio = () => {
    const data = new Date();
    let hora = data.getHours().toString().padStart(2, "0");
    let minuto = data.getMinutes().toString().padStart(2, "0");
    let segundo = data.getSeconds().toString().padStart(2, "0");

    const hora_completa = hora + ":" + minuto + ":" + segundo;
    div_relogio.innerHTML = hora_completa;

    if (alarme_ativado && !alarme_tocando && Date.now() >= ts_alarme) {
        alarme_tocando = true;
        som_alarme.play();
        timer.classList.add("alarme");
    }
};

const intervalo = setInterval(relogio, 1000);


//// Métodos do objeto Date em JavaScript:
// getDate() = Dia do mês
// getDay() = Dia da semana (número)
// getFullYear() = Ano com 4 dígitos
// getHours() = Horas
// getMilliseconds() = Milissegundos
// getMinutes() = Minutos
// getMonth() = Mês
// getSeconds() = Segundos
// getTime() = Timestamp (milissegundos desde 1 de Janeiro de 1970, 00:00:00 UTC)
// Date.now() = Timestamp (milissegundos desde 1 de Janeiro de 1970, 00:00:00 UTC)
// getTimezoneOffset() = Fuso horário da localidade

//// Métodos para definir valores:
// setDate() = Define o dia do mês
// setMonth() = Define o mês
// setFullYear() = Define o ano
// setHours() = Define as horas
// setMinutes() = Define os minutos
// setSeconds() = Define os segundos
// setMilliseconds() = Define os milissegundos

//// Método de formatação:
// toDateString() = Retorna somente a data