let salario = 1000;
let gasto = 0;

function calcularSobra(salario, gasto) {
    return salario - gasto;
}
const sobra = calcularSobra(salario, gasto);
if (sobra < 100) {
    console.log("Aviso: você tem menos de R$ 100 sobrando!");
} else {
    console.log("Tudo certo, sobram R$ " + sobra);
}

const gasto1 = { descricao: "Mercado", valor: 150, categoria: "alimentacao" };

const gastosPessoais = [
    gasto1,
    { descricao: "Ônibus", valor: 20, categoria: "transporte" }
];
function calcularTotal(gastoMensal) {
    let total = 0;
    for (const gasto of gastoMensal) {
        total += gasto.valor;
    }
    return total;
}
gastosPessoais.push({ descricao: "Gasolina", valor: 50, categoria: "transporte" });
for (const gasto of gastosPessoais) {
    console.log(`Descrição: ${gasto.descricao}, Valor: R$ ${gasto.valor}, Categoria: ${gasto.categoria}`);
}
console.log(`Gasto total: R$ ${calcularTotal(gastosPessoais)}`);