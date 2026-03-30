const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});
// Produtos
let produtos = [
    "Camiseta Básica",
    "Calça Jeans",
    "Tênis Esportivo",
    "Relógio Digital",
    "Bolsa Feminina",
    "Jaqueta de Couro",
    "Chinelo Confortável",
    "Boné Estiloso",
    "Fone de Ouvido",
    "Óculos de Sol"
];
// Preços
let precos = [
    49.90,
    89.90,
    199.90,
    149.90,
    129.90,
    299.90,
    29.90,
    39.90,
    99.90,
    79.90
];
// Codigo para mostrar o estoque
function mostrarEstoque() {
    console.log("\nEstoque da Loja:");
    produtos.forEach((produto, i) => {
        console.log(`  ${i}: ${produto} - R$ ${precos[i].toFixed(2)}`);
    });
    console.log("---------------------------------");
}
// Codigo para adicionar produto
function adicionarProdutoPrompt(callback) {
    readline.question('Digite o nome do novo produto: ', (nome) => {
        readline.question('Digite o preço do novo produto: ', (precoStr) => {
            const preco = parseFloat(precoStr.replace(',', '.'));
            if (!nome || isNaN(preco)) {
                console.log("Nome ou preço inválido. Operação cancelada.");
            } else {
                produtos.push(nome);
                precos.push(preco);
                console.log(`Produto "${nome}" adicionado com sucesso!`);
            }
            callback();
        });
    });
}
// Codigo para remover produto
function removerProdutoPrompt(callback) {
    readline.question('Digite o índice do produto que deseja remover: ', (indiceStr) => {
        const indice = parseInt(indiceStr, 10);
        if (indice >= 0 && indice < produtos.length) {
            let removido = produtos.splice(indice, 1)[0];
            precos.splice(indice, 1);
            console.log(`Produto "${removido}" removido do estoque!`);
        } else {
            console.log("Índice inválido. Nenhum produto removido.");
        }
        callback();
    });
}

// Executar as funções na ordem pedida
mostrarEstoque();
adicionarProdutoPrompt(() => {
    mostrarEstoque();
    removerProdutoPrompt(() => {
        mostrarEstoque();
        readline.close();
    });
});