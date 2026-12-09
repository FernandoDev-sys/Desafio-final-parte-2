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


