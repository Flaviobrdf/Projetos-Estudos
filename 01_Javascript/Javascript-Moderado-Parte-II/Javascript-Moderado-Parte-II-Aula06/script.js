const div_data = document.getElementById("div_data");
const data = new Date();

let dia = data.getDate();
dia = dia < 10 ? "0" + dia : dia;

let mes = data.getMonth();
mes = mes < 10 ? "0" + mes : mes;

const data_r = dia + "/" + mes + "/" + data.getFullYear();

div_data.innerHTML = data_r;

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