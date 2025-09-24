// Questão 1
function atualizarInputs() {
  const tipo = document.getElementById("elemento").value;
  const container = document.getElementById("inputs-dinamicos");
  container.innerHTML = "";

  if(tipo === "p" || tipo === "a") {
    let input = document.createElement("input");
    input.type = "text";
    input.placeholder = tipo === "p" ? "Digite o texto do parágrafo" : "Digite a URL do link";
    input.id = "conteudo";
    container.appendChild(input);
  }
  else if(tipo === "ul") {
    let textarea = document.createElement("textarea");
    textarea.placeholder = "Digite cada item em uma nova linha";
    textarea.id = "conteudo";
    textarea.rows = 4;
    container.appendChild(textarea);
  }
  else if(tipo === "table") {
    let textarea = document.createElement("textarea");
    textarea.placeholder = "Digite cada célula em ordem, uma por linha";
    textarea.id = "conteudo";
    textarea.rows = 4;
    container.appendChild(textarea);
  }
}


function criarElemento() {
  const tipo = document.getElementById("elemento").value;
  const conteudo = document.getElementById("conteudo") ? document.getElementById("conteudo").value : "";
  const container = document.getElementById("container1");

  let novoElemento;

  switch (tipo) {
    case "p":
      novoElemento = document.createElement("p");
      novoElemento.textContent = conteudo || "Parágrafo vazio";
      break;

    case "ul":
      novoElemento = document.createElement("ul");
      (conteudo ? conteudo.split('\n') : ["Item 1", "Item 2"]).forEach(texto => {
        let li = document.createElement("li");
        li.textContent = texto.trim();
        novoElemento.appendChild(li);
      });
      break;

    case "a":
      novoElemento = document.createElement("a");
      let url = conteudo.trim();
      if(url && !url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
      }
      novoElemento.href = url || "#";
      novoElemento.textContent = conteudo ? `Link para ${conteudo}` : "Link vazio";
      novoElemento.target = "_blank";
      break;

    case "table":
      novoElemento = document.createElement("table");
      let valores = conteudo ? conteudo.split('\n') : ["A", "B", "C", "D"];
      let index = 0;
      for (let i = 0; i < 2; i++) {
        let tr = document.createElement("tr");
        for (let j = 0; j < 2; j++) {
          let td = document.createElement("td");
          td.textContent = valores[index] || "-";
          tr.appendChild(td);
          index++;
        }
        novoElemento.appendChild(tr);
      }
      break;
  }

  container.appendChild(novoElemento);
}

// Questão 2: Eventos
const inputNome = document.getElementById("nome");
const resultado = document.getElementById("resultado");

function mostrarNome() {
  const nome = inputNome.value;
  resultado.textContent = nome ? `Olá, ${nome}!` : "Digite um nome!";
}

inputNome.addEventListener("keypress", function(event) {
  if(event.key === "Enter") {
    mostrarNome();
  }
});

// Questão 3
let produtos = ["Brinco", "Pulseira", "Colar", "Bolsa", "Batom"];
let carrinho = [];

function atualizarCarrinho() {
  const lista = document.getElementById("carrinho");
  lista.innerHTML = "";
  carrinho.forEach((item, index) => {
    let li = document.createElement("li");
    li.textContent = item;
    let btn = document.createElement("button");
    btn.textContent = "Remover";
    btn.onclick = () => {
      carrinho.splice(index, 1);
      atualizarCarrinho();
    };
    li.appendChild(btn);
    lista.appendChild(li);
  });
}

function carregarProdutos() {
  const lista = document.getElementById("produtos");
  produtos.forEach(produto => {
    let li = document.createElement("li");
    li.textContent = produto;
    let btn = document.createElement("button");
    btn.textContent = "Adicionar";
    btn.style.background = "#2ecc71";
    btn.onclick = () => {
      carrinho.push(produto);
      atualizarCarrinho();
    };
    li.appendChild(btn);
    lista.appendChild(li);
  });
}

window.onload = () => {
  atualizarInputs();
  carregarProdutos();
};
