//-------------------------VARIÁVEIS-------------------------
const form = document.querySelector("form");
const lista = document.querySelector("#lista-gastos");
const inputValor = document.querySelector("#valor");
const filtro = document.querySelector("#filtro");
function carregarGastos() {
    try {
        return JSON.parse(localStorage.getItem("gastos")) || [];
    } catch (erro) {
        return [];
    }
}
const gastos = carregarGastos();
const rotulos = {
    alimentacao: "Alimentação",
    transporte: "Transporte",
    lazer: "Lazer",
    outros: "Outros",
};

//-------------------------FUNÇÕES--------------------------

function formatarValor(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

function renderizar() {
    const categoriaEscolhida = filtro.value;
    lista.innerHTML = '';
    let visiveis = gastos;
    if (categoriaEscolhida !== "todas") {
        visiveis = gastos.filter(gasto => gasto.categoria === categoriaEscolhida);
    }
    if (visiveis.length === 0) {
        const vazio = document.createElement("li");
        vazio.textContent = "Nenhum gasto encontrado.";
        lista.appendChild(vazio);
    }
    visiveis.forEach(function (gasto) {
        const item = document.createElement("li");

        const texto = document.createElement("span");
        texto.textContent = `${gasto.descricao} - ${formatarValor(gasto.valor)} (${rotulos[gasto.categoria]})`;

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.classList.add("excluir");
        botaoExcluir.addEventListener("click", function () {
            gastos.splice(gastos.indexOf(gasto), 1);
            atualizar();
        });
        item.appendChild(texto);
        item.appendChild(botaoExcluir);
        lista.appendChild(item);
    });
    atualizarTotal(visiveis);
}

function atualizarTotal(visiveis) {
    const total = calcularTotal(visiveis);
    document.querySelector("#total").textContent = `Total: ${formatarValor(total)}`;
}

function calcularTotal(gastos) {
    let total = 0;
    for (const gasto of gastos) {
        total += gasto.valor;
    }
    return total;
}

function salvarGastos() {
    localStorage.setItem("gastos", JSON.stringify(gastos));
}


function atualizar() {
    salvarGastos();
    renderizar();
}

//-------------------------EVENTOS--------------------------

filtro.addEventListener("change", renderizar);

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

    const descricao = document.querySelector("#descricao").value.trim();
    if (descricao === "") {
        alert("Informe uma descrição.");
        return;
    }

    const valor = Number(document.querySelector("#valor").value.replace(/\./g, "").replace(",", "."));
    if (valor <= 0) {
        alert("Informe um valor maior que zero.");
        return;
    }
    const categoria = document.querySelector("#categoria").value;

    const gasto = { descricao, valor, categoria };

    gastos.push(gasto);
    filtro.value = "todas";
    atualizar();
    form.reset();
});

renderizar();