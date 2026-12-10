const nomeCliente = prompt("Qual o seu nome?");
if(nomeCliente === null) {
    alert("Pedido cancelado.");
} else if(nomeCliente.trim() ==="") {
    alert("Informe o nome do cliente.");
} else {
    alert("Nome: " + nomeCliente);

}

let produto = prompt("Qual produto você deseja? escolha 1 ou 2");
let precoUnitario;
let estoque;
const frete = 20;
let total;

if(produto === null){
    alert("Pedido do produto cancelado.");

} else if(produto.trim() ===""){
    alert("Informe o qual produto você quer escolher.");

} else if(produto === "1"){
    produto = "Caderno";
    precoUnitario = 25;
    estoque = 20;
    alert("Produto escolhido: " + produto);
    alert("Preço: " + precoUnitario);
    alert("Estoque: " + estoque);

} else if(produto === "2"){
    produto = "Mochila";
    precoUnitario = 80;
    estoque = 10;
    alert("Produto escolhido: " + produto);
    alert("Preço: " + precoUnitario);
    alert("Estoque: " + estoque);
} else{
    alert("Produto não disponível.");
}


const quantidade = prompt("Informe a quantidade do produto: ");


if(quantidade === null){
    alert("Operação cancelada");

} else if(quantidade.trim() ===""){
    alert("Informe uma quantidade");
} else {
    const conQtde = Number(quantidade);
    if(Number.isNaN(quantidade)){
        alert("Digite um número válido.");

    } else if (!Number.isFinite(quantidade)){
        alert("O número precisa ser finito.");

    } else if (!Number.isInteger(quantidade) || quantidade <= 0){
        alert("Informe um inteiro positivo.");
        
    } else {
        alert("Quantidade do produto: " + quantidade);
    
    }
}


console.log("---- Tipos da resposta original e da quantidade ----");
console.log(typeof quantidade);
console.log(typeof conQtde);

const quantidadeDisponivel = (quantidade > 0 && quantidade <= estoque);
console.log("--- Variável quantidadeDisponivel ---");
console.log(quantidadeDisponivel);
console.log(!quantidadeDisponivel);



alert("--- Modalidade de Recebimento ---");
alert("1 - Retirada na loja");
alert("2 - Entrega em domicílio");

let modalidade_recebimento = prompt("Escolha uma opção");

if(modalidade_recebimento === null){
    alert("Operação cancelada.");

} else if (modalidade_recebimento.trim() ===""){
    alert("Digite uma das opções.");

} else if(modalidade_recebimento === "1"){
    modalidade_recebimento = "1 - Retirada da loja";
    alert(modalidade_recebimento);

} else if(modalidade_recebimento === "2"){
    modalidade_recebimento = "2 - Entrega em domicílio";
    alert(modalidade_recebimento);

} else{
    alert("Opção inválida.");
}

const subtotal = precoUnitario * quantidade;
let desconto = 0;

if(subtotal < 200){
    desconto = 0;
} else if(subtotal >= 200 || subtotal < 400){
    desconto = subtotal * 0.10;
} else if(subtotal >= 400){
    desconto = subtotal * 0.15;
} else{
    alert("Opção inválida.");
}

const valorComDesconto = subtotal - desconto;


if(modalidade_recebimento === "1" || valorComDesconto === 300){
    total = total - frete;
    alert("Total sem frete: " + total);
} else{
    total = valorComDesconto + frete;
    alert("Total com frete: R$" + total);
}




console.log("---- DADOS DO CLIENTE ----");
console.log("Nome: " + nomeCliente);
console.log("Produto: " + produto);
console.log("Preço unitário: " + precoUnitario);
console.log("Quantidade: " + quantidade);
console.log("Subtotal: " + subtotal);
console.log("Valor do desconto: " + desconto);
console.log("Valor dos produto após o desconto: " + valorComDesconto);
console.log("Modalidade de recebimento: " + modalidade_recebimento);
console.log("Frete: R$" + frete);
console.log("Total do pedido: " + total);


const confirmarPedido = prompt("Confirmar pedido? (1 - sim | 0 - não)");

if(confirmarPedido === null){
    alert("Confirmação cancelada. Pedido finalizado.");
} else if (confirmarPedido.trim() ===""){
    alert("Confirmação não informada. Pedido não finalizado");
    if(confirmarPedido === "1"){
        alert("Nome do cliente: " + nomeCliente);
        alert("Total do pedido: " + total);
        alert("Pedido confirmado.");
    } else if(confirmarPedido === "0"){
        alert("Pedido não confirmado.");
    }else{
        alert("Confirmação inválida. Pedido não finalizado.");
    }
}
