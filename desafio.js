let nome;

const nomeCliente = prompt("Qual o seu nome?");
if(nomeCliente === null) {
    alert("Pedido cancelado.");
} else if(nomeCliente.trim() ==="") {
    alert("Informe o nome do cliente.");
} else {
    nome = nomeCliente.trim();
    alert("Nome: " + nome);

}

let produto = prompt("Qual produto você deseja? escolha 1 ou 2");

let precoUnitario;
let estoque;
const frete = 20;
let freteCobrado;
let total;
let conQtde;
let produtoValido = false;

if(produto === null){
    alert("Pedido do produto cancelado.");

} else if(produto.trim() ===""){
    alert("Informe o qual produto você quer escolher.");

} else if(produto.trim() === "1" || produto.trim() === "2"){

    produtoValido = true;

    if(produto.trim() === "1"){
        produto = "Caderno";
        precoUnitario = 25;
        estoque = 20;

    } else {
        produto = "Mochila";
        precoUnitario = 80;
        estoque = 10;
    }

    alert("Produto escolhido: " + produto);
    alert("Preço: R$ " + precoUnitario);
    alert("Estoque: " + estoque);

} else {
    alert("Produto não disponível.");
}


const quantidade = prompt("Informe a quantidade do produto: ");


if(quantidade === null){
    alert("Operação cancelada");

} else if(quantidade.trim() ===""){
    alert("Informe uma quantidade");

} else {
    conQtde = Number(quantidade);

    if(Number.isNaN(conQtde)){
        alert("Digite um número válido.");

    } else if (!Number.isFinite(conQtde)){
        alert("O número precisa ser finito.");

    } else if (!Number.isInteger(conQtde)){
        alert("Informe um inteiro positivo.");

    } else if (conQtde <= 0){
        alert("Informe uma quantidade maior que zero.");
    
    } else if(conQtde > estoque){
        alert("Quantidade acima dop estoque");

    } else {
        alert("Quantidade do produto: " + conQtde);
    
    }
}


console.log("---- Tipos da resposta original e da quantidade ----");
console.log(typeof quantidade);
console.log(typeof conQtde);

const quantidadeDisponivel = (conQtde > 0 && conQtde <= estoque);
console.log("--- Variável quantidadeDisponivel ---");
console.log(quantidadeDisponivel);
console.log(!quantidadeDisponivel);



alert("--- Modalidade de Recebimento ---");
alert("1 - Retirada na loja");
alert("2 - Entrega em domicílio");

const modalidade_recebimento = prompt("Escolha uma opção");
let descricaoRecebimento;

if(modalidade_recebimento === null){
    alert("Operação cancelada.");

} else if (modalidade_recebimento.trim() ===""){
    alert("Digite uma das opções.");

} else if(modalidade_recebimento.trim() === "1"){
    descricaoRecebimento = "Retirada da loja";
    alert(descricaoRecebimento);

} else if(modalidade_recebimento.trim() === "2"){
    descricaoRecebimento = "Entrega em domicílio";
    alert(descricaoRecebimento);

} else{
    alert("Opção inválida.");
}

const subtotal = precoUnitario * quantidade;
let desconto = 0;

if(subtotal >= 400){
    desconto = subtotal * 0.15;

} else if(subtotal >= 200 && subtotal < 400){
    desconto = subtotal * 0.10;

} else{
    desconto = 0;
}

const valorComDesconto = subtotal - desconto;


if(modalidade_recebimento === "1" || valorComDesconto >=300){
    freteCobrado = 0;
    total = valorComDesconto;
    alert("Total sem frete: " + total);

} else{
    freteCobrado = frete;
    total = valorComDesconto + frete;
    alert("Total com frete: R$" + total);
}




console.log("---- DADOS DO CLIENTE ----");
console.log("Nome: " + nome.trim());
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

} else if(confirmarPedido.trim() === "1"){
        alert("Nome do cliente: " + nome);
        alert("Total do pedido: " + total);
        alert("Pedido confirmado.");

} else if(confirmarPedido.trim() === "0"){
        alert("Pedido não confirmado.");

}else{
        alert("Confirmação inválida. Pedido não finalizado.");
}


/*
1 - Porque chamr trim() antes de verificar o null pode provocar erro

2 - Porque Number() apenas converte o valor digitado em número, ele não sabe
se estamos comprando unidades, informando preços ou respondendo uma opção

3 - Porque typeof NaN devolve number, para identificar esse caso utilizo
Number.isNaN()

4 - Um número inteiro não possui casas decimais, podendo ser positivo, negativo ou zero.
Um inteiro positivo não possui casas decimais e precisa ser maior que zero

5 - Porque um subtotal de 400 ou mais atende a condição de ser maior ou igual a 200,
se eu verificar primeiro o de 200 o programa poderá aplicar o desconto de 10% em vez dos 15%

6 - Utilizei && para verificar se a quantidade é maior que zero e não ultrapassa o estoque,
utilizei || para verificar condições que basta que uma das condições sejam verdadeiras, como permitir
frete grátis na retirada ou quando o valor dos produtos após o desconto atingir 300, 
utilizei ! para investir o resultado de uma condição, monstrando o contrário de quantidadeDisponivel

7 - Organizei os blocos utilizando if, else if e else, verificando cada entrada antes de passar para a
próxima etapa. Dessa forma, quando uma entrada é inválida, o programa apresenta uma mensagem e não permite continuar.

8 - Usei let nas variáveis que precisam ter seus valores alterados durante a execução do programa

9 - Escolhi 16 cadernos de 25, o subtotal é 400. Com 15% de desconto, o valor cai para 
340, como ultrapassa 300 o frete é grátis e o total fica em 340

10 - Se o cliente informar 21 cadernos, o programa recusa a compra porque o estoque disponível
é de apenas 20 unidades.

*/