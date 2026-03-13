const div_data = document.getElementById("div_data");
const div_relogio = document.getElementById("div_relogio");

const data = new Date();

let dia = data.getDate();
dia = dia < 10 ? "0" + dia : dia;

let mes = data.getMonth();
mes = mes < 10 ? "0" + mes : mes;

const data_r = dia + "/" + mes + "/" + data.getFullYear();
div_data.innerHTML = data_r;

const relogio = () => {
    const data = new Date();
    let hora = data.getHours();
    hora = hora < 10 ? "0" + hora : hora;

    let minuto = data.getMinutes();
    minuto = minuto < 10 ? "0" + minuto : minuto;

    let segundo = data.getSeconds();
    segundo = segundo < 10 ? "0" + segundo : segundo;

    const hora_completa = hora + ":" + minuto + ":" + segundo;
    div_relogio.innerHTML = hora_completa;
};

const intervalo=setInterval(relogio,1000)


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