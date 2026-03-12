const form = document.querySelector("#formulario");
const vazia = document.querySelector("#ordensServico");

window.addEventListener("load", () => {
  carregarOrdens();
});

async function carregarOrdens() {
  vazia.innerHTML = "";

  const resposta = await fetch("http://localhost:3000/OrdemServico");
  const ordens = await resposta.json();

  ordens.forEach((ordem) => {
    const div = document.createElement("div");

    div.innerHTML = `
      <h2>Ordem ${ordem.id_ordem}</h2>
      <p>Data: ${ordem.data_abertura}</p>
      <p>Problema: ${ordem.descricao_problema}</p>
      <p>Status: ${ordem.status}</p>
      <p>Máquina: ${ordem.id_maquina}</p>
      <button onclick="editar(${ordem.id_ordem})">Editar</button>
      <button onclick="deletar(${ordem.id_ordem})">Deletar</button>
    `;

    vazia.appendChild(div);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data_abertura = document.querySelector("#data_abertura").value;
  const descricao_problema = document.querySelector(
    "#descricao_problema",
  ).value;
  const status = document.querySelector("#status").value;
  const id_maquina = document.querySelector("#id_maquina").value;

  const resposta = await fetch("http://localhost:3000/OrdemServico", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      data_abertura,
      descricao_problema,
      status,
      id_maquina,
    }),
  });

  if (resposta.status === 201 || resposta.status === 200) {
    alert("Ordem cadastrada!");
    form.reset();
    carregarOrdens();
  } else {
    alert("Erro ao cadastrar");
  }
});

async function deletar(id) {
  const resposta = await fetch(`http://localhost:3000/OrdemServico/${id}`, {
    method: "DELETE",
  });

  if (resposta.status === 200 || resposta.status === 204) {
    alert("Deletado!");
    carregarOrdens();
  } else {
    alert("Erro ao deletar");
  }
}

async function editar(id) {
  const data_abertura = prompt("Nova data:");
  const descricao_problema = prompt("Novo problema:");
  const status = prompt("Novo status:");
  const id_maquina = prompt("Novo id da máquina:");

  const resposta = await fetch(`http://localhost:3000/OrdemServico/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      data_abertura,
      descricao_problema,
      status,
      id_maquina,
    }),
  });

  if (resposta.status === 200) {
    alert("Atualizado!");
    carregarOrdens();
  } else {
    alert("Erro ao atualizar");
  }
}
