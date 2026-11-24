const form = document.getElementById("formProduto");

const nomeProduto = form.nProduto.value;

alert(nomeProduto)

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("nProduto").value.trim();
    const preco = parseFloat(document.getElementById("pProduto").value);
    const qtd = parseInt(document.getElementById("qProduto").value);

    const erros = [];

    if (nome === "") {
        erros.push("Informe o nome do produto.");
    } else if (nome.length < 3) {
        erros.push("O nome deve ter pelo menos 3 caracteres.");
    }

    if (isNaN(preco) || preco <= 0) {
        erros.push("Informe um preço maior que zero.");
    }

    if (isNaN(qtd) || qtd < 0) {
        erros.push("Informe uma quantidade válida (0 ou mais).");
    }

    if (erros.length > 0) {
        alert(erros.join("\n"));
        return;
    }

    alert("Produto cadastrado com sucesso!");
    form.submit();
});