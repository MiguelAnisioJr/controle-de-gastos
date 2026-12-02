const form = document.querySelector("form");
const lista = document.querySelector("#lista-gastos");
const inputValor = document.querySelector("#valor");
const gastos = [];

function formatarValor(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

/*function adicionarNaTela(gasto) {
    const item = document.createElement("li");
    item.textContent = `${gasto.descricao} - ${formatarValor(gasto.valor)} (${gasto.categoria})`;
    lista.appendChild(item);
}*/

function renderizar() {
    lista.innerHTML = '';
    gastos.forEach(function (gasto, index) {
        const item = document.createElement("li");

        const texto = document.createElement("span");
        texto.textContent = `${gasto.descricao} - ${formatarValor(gasto.valor)} (${gasto.categoria})`;
        

        document.createElement("button");
        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.classList.add("excluir");
        botaoExcluir.addEventListener("click", function () {
            gastos.splice(index, 1);
            renderizar();
        });
        item.appendChild(texto);
        item.appendChild(botaoExcluir);
        lista.appendChild(item);
    });
    atualizarTotal();
}

function atualizarTotal() {
    const total = calcularTotal(gastos);
    document.querySelector("#total").textContent = `Total: ${formatarValor(total)}`;
}

function calcularTotal(gastos) {
    let total = 0;
    for (const gasto of gastos) {
        total += gasto.valor;
    }
    return total;
}


inputValor.addEventListener('input', function (e) {
    // 1. Remove tudo que não for número
    let valor = e.target.value.replace(/\D/g, '');

    // 2. Se apagar tudo, volta para vazio (mostrando o placeholder 0,00) ou define 0,00
    if (valor === '') {
        e.target.value = '';
        return;
    }

    // 3. Converte para centavos e formata no padrão brasileiro (0,00)
    valor = (Number(valor) / 100).toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    // 4. Atualiza o campo na tela
    e.target.value = valor;
});

form.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const descricao = document.querySelector("#descricao").value;
    const valor = Number(document.querySelector("#valor").value.replace(/\./g, "").replace(",", "."));
    const categoria = document.querySelector("#categoria").value;

    const gasto = { descricao, valor, categoria };

    gastos.push(gasto);
    /*atualizarTotal();
    adicionarNaTela(gasto);*/
    renderizar();
    form.reset();
});