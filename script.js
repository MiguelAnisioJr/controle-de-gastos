const form = document.querySelector("form");
const lista = document.querySelector("#lista-gastos");

const gastos = [];

function formatarValor(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

function adicionarNaTela(gasto) {
    const item = document.createElement("li");
    item.textContent = `${gasto.descricao} - ${formatarValor(gasto.valor)} (${gasto.categoria})`;
    lista.appendChild(item);
}

form.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const descricao = document.querySelector("#descricao").value;
    const valor = Number(document.querySelector("#valor").value.replace(/\./g, "").replace(",", "."));
    const categoria = document.querySelector("#categoria").value;

    const gasto = { descricao, valor, categoria };

    gastos.push(gasto);
    atualizarTotal();
    adicionarNaTela(gasto);
    form.reset();
});
function atualizarTotal() {
    const total = calcularTotal(gastos);
    document.querySelector("#total").textContent = `Total: ${formatarValor(total)}`;
}
function calcularTotal(gastoMensal) {
    let total = 0;
    for (const gasto of gastoMensal) {
        total += gasto.valor;
    }
    return total;
}

  const inputValor = document.getElementById('valor');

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