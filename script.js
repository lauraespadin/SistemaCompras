const carrinho = document.querySelector('.carrinho');
let total;

function comprarProdutos(){

    let nomeProduto;
    let precoProduto;

    let pedido = document.querySelector("input[name= 'produto']:checked");

    switch (pedido.value){
        case "101":
            nomeProduto = 'Bolo de morango';
            precoProduto = 8.00;
            break;
         case "102":
            nomeProduto = 'Tortinha de morango';
            precoProduto = 6.50;
            break;
        case "103":
            nomeProduto = 'Cookie de morango';
            precoProduto = 4.00;
            break;
        case "104":
            nomeProduto = 'MilkeShake de morango';
            precoProduto = 10.00;
            break;
         case "105":
            nomeProduto = 'Cappuccino';
            precoProduto = 6.50;
            break;
        case "106":
            nomeProduto = 'Latte de morango';
            precoProduto = 8.00;
            break;
        case "107":
            nomeProduto = 'Smoothie de Morango';
            precoProduto = 8.50;
            break;
         case "108":
            nomeProduto = 'Sorvete de morango';
            precoProduto = 5.00;
            break;
        case "109":
            nomeProduto = 'Brownie Sensação';
            precoProduto = 6.00;
            break;
        case "110":
            nomeProduto = 'Expresso de morango';
            precoProduto = 4.50;
            break;
        default:
            alert('Código inválido!');
            break;
    }

    carrinho.style.display = "block";

    let quantidade = parseInt(document.getElementById("quantidade").value);
    total = quantidade * precoProduto;

    document.getElementById('nomeProduto').innerHTML = `Produto: ${nomeProduto}`;
    document.getElementById('valor').innerHTML = `Valor: R$ ${precoProduto.toFixed(2)}`;
    document.getElementById('quantidade').innerHTML = `Quantidade: ${quantidade}`;
    document.getElementById('total').innerHTML = `Total: ${total.toFixed(2)}`;

}

function formaPagamento(){
    let containerPagamento = document.querySelector(".forma-pagamento");
    containerPagamento.style.display = "block";

}

function  finalizarPagamento(){
    let formaPagamento = document.getElementById("pagamento");
    let pagamento;
    let taxa

    switch (formaPagamento.value){
        case "1":
            pagamento = 'Cartão';
            taxa = total + (total * 0.10);
            break;
        case "2":
            pagamento = 'Pix';
            taxa =  total - (total *0.05);
            break;
        case "3":
            pagamento = 'Dinheiro';
            taxa = total;
            break;
        default:
            alert('Código inválido!');
            break;
    }

    let compraFinal = document.querySelector(".compraFinal")
    compraFinal.style.display = "block";
    
    document.getElementById("texto-forma-pagamento").innerHTML = `Forma pagamento: ${pagamento}`;
    document.getElementById("texto-valor-pagamento").innerHTML = `Total a pagar: R$ ${taxa.toFixed(2)}`;

}
