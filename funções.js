const formulario = document.getElementById("formAgendamento");
const campoData = document.getElementById("data");
const mensagem = document.getElementById("mensagemAgendamento");

const hoje = new Date();
const ano = hoje.getFullYear();
const mes = String(hoje.getMonth() + 1).padStart(2, "0");
const dia = String(hoje.getDate()).padStart(2, "0");

const dataAtual = `${ano}-${mes}-${dia}`;

campoData.min = dataAtual;

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

if (campoData.value < dataAtual) {
    mensagem.textContent = "Escolha uma data válida.";
    return;
}

const campoHorario = document.getElementById("horario");

if (campoData.value === dataAtual) {

    const horarioAtual = 
        `${String(hoje.getHours()).padStart(2, "0")}:${String(hoje.getMinutes()).padStart(2, "0")}`;

    if (campoHorario.value <= horarioAtual) {
        mensagem.textContent =
            "Escolha um horário posterior ao horário atual.";
        return;
    }
}

    const nome = document.getElementById("nomeCliente").value;
    const pet = document.getElementById("nomePet").value;
    const servico = document.getElementById("servico").value;
    const transporte = document.getElementById("transporte").value;
    const data = campoData.value;
    const horario = document.getElementById("horario").value;

    mensagem.textContent =
        `Agendamento solicitado com sucesso! Cliente: ${nome}. ` +
        `Pet: ${pet}. Serviço: ${servico}. ` +
        `Transporte: ${transporte}. Data: ${data}. Horário: ${horario}.`;
});