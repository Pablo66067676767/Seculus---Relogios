
const sb_URL = 'https://mcignbjbxliszuegsqtl.supabase.co';
const APIKey = 'sb_publishable_iYMbW51XIbEMNPUo1te7zg_isQWmDOB';

const supabaseClient = window.supabase.createClient(sb_URL, APIKey);


async function carregarCompras() {

    const resposta = await supabaseClient
        .from("compras")
        .select("*")
        .order("id", { ascending: false });

    const data = resposta.data;
    const error = resposta.error;

    if (error) {
        console.log("Erro ao carregar compras:", error.message);
        return;
    }

    const corpo = document.getElementById("corpo-compras");

    corpo.innerHTML = "";

    if (data.length === 0) {
        corpo.innerHTML = "<tr><td colspan='3'>Nenhuma compra registrada ainda.</td></tr>";
        return;
    }

    data.forEach(function(compra) {

        const linha = document.createElement("tr");

        const produto = document.createElement("td");
        produto.textContent = compra.produto;

        const preco = document.createElement("td");
        preco.textContent = Number(compra.preco).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

        const dataCompra = document.createElement("td");
        dataCompra.textContent = new Date(compra.data_compra).toLocaleDateString("pt-BR", {
            timeZone: "America/Sao_Paulo"
        });

        linha.appendChild(produto);
        linha.appendChild(preco);
        linha.appendChild(dataCompra);
        corpo.appendChild(linha);
    });
}


async function registrarCompra(botao) {

    const produto = botao.closest(".produto");

    const nome = produto.dataset.produto;
    const preco = Number(produto.dataset.preco);

    botao.disabled = true;

    const resposta = await supabaseClient
        .from("compras")
        .insert({
            produto: nome,
            preco: preco
        });

    botao.disabled = false;

    if (resposta.error) {
        console.log("Erro ao registrar compra:", resposta.error.message);
        alert("Não foi possível registrar a compra.");
        return;
    }

    alert("Compra registrada com sucesso!");

    carregarCompras();
}


const botoesComprar = document.querySelectorAll(".btn-comprar");

botoesComprar.forEach(function(botao) {

    botao.addEventListener("click", function() {
        registrarCompra(botao);
    });

});


carregarCompras();
