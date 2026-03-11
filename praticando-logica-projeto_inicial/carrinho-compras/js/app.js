let totalGeral = 0;
let listaProdutos = [
    {nomeProduto: "Fone", valorUnitario: 100, codigoProduto: 1}, 
    {nomeProduto: "Celular", valorUnitario: 1400, codigoProduto: 2},
    {nomeProduto: "Óculos", valorUnitario: 5000, codigoProduto: 3},
    {nomeProduto: "Playstation", valorUnitario: 3500, codigoProduto: 4}
];
let carrinho = [];
limpar();
opcoesProduto();

function opcoesProduto() {
    let options = document.getElementById("produto");
    let montarOpcoes = "";
    listaProdutos.forEach((item) => {
        let teste = JSON.stringify(item);
        montarOpcoes = montarOpcoes + " <option value="+teste+"> "+item.nomeProduto+" - R$"+item.valorUnitario+"</option>"
    })
    options.innerHTML = montarOpcoes;
}

function adicionar() {

    let produtoString = document.getElementById("produto").value;
    let produto = JSON.parse(produtoString);
    // let valorUnitario = produto.valorUnitario;
    let quantidadePreenchida = document.getElementById("quantidade").value * 1;
    // let preco = quantidadePreenchida * valorUnitario;
    let totalGeral =  0;

    produto["quantidade"] = quantidadePreenchida;
    const itemSelecionado = carrinho.find(item => item.codigoProduto === produto.codigoProduto);
    if (itemSelecionado) {
        produto.quantidade = quantidadePreenchida + itemSelecionado.quantidade;
        const itemSelecionadoIndex = carrinho.findIndex(item => item.codigoProduto === produto.codigoProduto);
        carrinho.splice(itemSelecionadoIndex, 1);
    }

    carrinho.push(produto);
    let itemProduto = "";
    carrinho.forEach((item) => {
        let preco = item.quantidade * item.valorUnitario;
        totalGeral = totalGeral + preco; 
        itemProduto = itemProduto + `<section class="carrinho__produtos" id="lista-produtos">
    <section class="carrinho__produtos__produto">
    <span class="texto-azul">${item.quantidade}x</span> ${item.nomeProduto} <span class="texto-azul">R$${item.valorUnitario}</span>
    </section>
    </section>`
    });


    let listaProdutos = document.getElementById("lista-produtos");
    listaProdutos.innerHTML = itemProduto;


    
    let campoTotal = document.getElementById("valor-total");
    campoTotal.textContent = `R$ ${totalGeral}`;
    document.getElementById("quantidade").value = 0;
}

function limpar() {
    carrinho = [];
    totalGeral = 0;
    document.getElementById("lista-produtos").innerHTML = "";
    document.getElementById("valor-total").innerHTML = "R$ 0";
}