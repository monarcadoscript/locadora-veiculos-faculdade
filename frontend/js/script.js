// ======== "Banco de dados" simples no localStorage ========
const STORAGE_USUARIO_ATUAL = "locadora_usuario_atual";
const STORAGE_CONTRATOS = "locadora_contratos";

const CARROS = [
  { id: "corolla", marca: "Toyota", modelo: "Corolla", tipo: "Sedan", diaria: 180 },
  { id: "onix", marca: "Chevrolet", modelo: "Onix", tipo: "Hatch", diaria: 120 },
  { id: "hb20", marca: "Hyundai", modelo: "HB20", tipo: "Hatch", diaria: 115 },
  { id: "compass", marca: "Jeep", modelo: "Compass", tipo: "SUV", diaria: 250 },
  { id: "tcross", marca: "Volkswagen", modelo: "T-Cross", tipo: "SUV", diaria: 210 },
  { id: "argo", marca: "Fiat", modelo: "Argo", tipo: "Hatch", diaria: 110 },
  { id: "civic", marca: "Honda", modelo: "Civic", tipo: "Sedan", diaria: 200 },
];

function salvarUsuarioAtual(usuario) {
  localStorage.setItem(STORAGE_USUARIO_ATUAL, JSON.stringify(usuario));
}

function obterUsuarioAtual() {
  try {
    const bruto = localStorage.getItem(STORAGE_USUARIO_ATUAL);
    if (!bruto) return null;
    return JSON.parse(bruto);
  } catch {
    return null;
  }
}

function obterContratos() {
  try {
    const bruto = localStorage.getItem(STORAGE_CONTRATOS);
    if (!bruto) return [];
    const lista = JSON.parse(bruto);
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

function salvarContratos(lista) {
  localStorage.setItem(STORAGE_CONTRATOS, JSON.stringify(lista));
}

function adicionarContrato(contrato) {
  const lista = obterContratos();
  lista.push(contrato);
  salvarContratos(lista);
}

// ======== Login (cliente x funcionário) ========
function inicializarLogin() {
  const form = document.getElementById("login-form");
  const erro = document.getElementById("login-erro");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value.trim();

    if (!usuario || !senha) {
      if (erro) erro.textContent = "Informe usuário e senha.";
      return;
    }

    if (usuario === "funcionario01" && senha === "fn01") {
      salvarUsuarioAtual({ tipo: "funcionario", login: usuario, nome: "Funcionário 01" });
      window.location.href = "area-funcionario.html";
    } else {
      salvarUsuarioAtual({ tipo: "cliente", login: usuario, nome: usuario });
      window.location.href = "catalogo.html";
    }
  });
}

// ======== Catálogo: escolha de carro ========
function inicializarCatalogo() {
  const container = document.getElementById("lista-carros");
  if (!container) return;

  const usuario = obterUsuarioAtual();
  if (!usuario || usuario.tipo !== "cliente") {
    window.location.href = "index.html";
    return;
  }

  container.innerHTML = CARROS.map(
    (c) => `
      <div class="card-neon carro-card" data-id="${c.id}">
        <div class="card-titulo">${c.marca} ${c.modelo}</div>
        <div class="card-sub">${c.tipo}</div>
        <div class="card-info-linha">Diária: <span>R$ ${c.diaria}</span></div>
      </div>
    `
  ).join("");

  container.addEventListener("click", (ev) => {
    const card = ev.target.closest(".carro-card");
    if (!card) return;
    const id = card.getAttribute("data-id");
    const carro = CARROS.find((c) => c.id === id);
    if (!carro) return;

    const reservaAtual = {
      loginCliente: usuario.login,
      carroId: carro.id,
      carroNome: `${carro.marca} ${carro.modelo}`,
      carroDiaria: carro.diaria,
    };
    localStorage.setItem("locadora_reserva_atual", JSON.stringify(reservaAtual));
    window.location.href = "contrato.html";
  });
}

function obterReservaAtual() {
  try {
    const bruto = localStorage.getItem("locadora_reserva_atual");
    if (!bruto) return null;
    return JSON.parse(bruto);
  } catch {
    return null;
  }
}

// ======== Página de contrato ========
function inicializarContrato() {
  const form = document.getElementById("form-contrato");
  const resumoCarro = document.getElementById("resumo-carro");
  const msg = document.getElementById("contrato-msg");
  if (!form) return;

  const usuario = obterUsuarioAtual();
  const reserva = obterReservaAtual();
  if (!usuario || usuario.tipo !== "cliente" || !reserva) {
    window.location.href = "index.html";
    return;
  }

  if (resumoCarro) {
    resumoCarro.textContent = `${reserva.carroNome} - Diária R$ ${reserva.carroDiaria}`;
  }

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();

    const dados = new FormData(form);
    const nome = dados.get("nome")?.toString().trim();
    const cpf = dados.get("cpf")?.toString().trim();
    const email = dados.get("email")?.toString().trim();
    const telefone = dados.get("telefone")?.toString().trim();
    const endereco = dados.get("endereco")?.toString().trim();

    if (!nome || !cpf || !email || !telefone || !endereco) {
      if (msg) msg.textContent = "Preencha todos os campos para gerar o contrato.";
      return;
    }

    const agora = new Date();
    const contrato = {
      id: Date.now().toString(),
      loginCliente: usuario.login,
      nomeCliente: nome,
      cpf,
      email,
      telefone,
      endereco,
      carroId: reserva.carroId,
      carroNome: reserva.carroNome,
      carroDiaria: reserva.carroDiaria,
      criadoEmISO: agora.toISOString(),
      criadoEmTexto: agora.toLocaleString("pt-BR"),
    };

    adicionarContrato(contrato);
    // Pontuação simples: 10 pontos por contrato (calculado dinamicamente depois)
    localStorage.removeItem("locadora_reserva_atual");
    window.location.href = "area-cliente.html";
  });
}

// ======== Área do cliente ========
function inicializarAreaCliente() {
  const lista = document.getElementById("lista-contratos-cliente");
  const resumo = document.getElementById("resumo-cliente");
  if (!lista || !resumo) return;

  const usuario = obterUsuarioAtual();
  if (!usuario || usuario.tipo !== "cliente") {
    window.location.href = "index.html";
    return;
  }

  const contratos = obterContratos().filter(
    (c) => c.loginCliente === usuario.login
  );

  if (!contratos.length) {
    lista.innerHTML = "<p class=\"lista-historico\">Nenhum contrato encontrado.</p>";
    resumo.textContent = `Cliente ${usuario.nome} ainda não possui contratos registrados.`;
    return;
  }

  const pontos = contratos.length * 10;
  resumo.textContent = `Cliente ${usuario.nome} - contratos: ${contratos.length} | pontuação: ${pontos} pontos.`;

  lista.innerHTML = contratos
    .slice()
    .reverse()
    .map(
      (c) => `
        <div class="lista-historico-item">
          <div><strong>Data/Hora:</strong> ${c.criadoEmTexto}</div>
          <div><strong>Veículo:</strong> ${c.carroNome}</div>
          <div><strong>CPF:</strong> ${c.cpf}</div>
          <div><strong>Contato:</strong> ${c.telefone} | ${c.email}</div>
          <div><strong>Endereço:</strong> ${c.endereco}</div>
        </div>
      `
    )
    .join("");
}

// ======== Área do funcionário ========
function inicializarAreaFuncionario() {
  const listaClientes = document.getElementById("lista-clientes-func");
  const listaContratos = document.getElementById("lista-contratos-func");
  if (!listaClientes || !listaContratos) return;

  const usuario = obterUsuarioAtual();
  if (!usuario || usuario.tipo !== "funcionario") {
    window.location.href = "index.html";
    return;
  }

  const contratos = obterContratos();
  if (!contratos.length) {
    listaClientes.innerHTML = "<p class=\"lista-historico\">Nenhum cliente/contrato registrado.</p>";
    listaContratos.innerHTML = "";
    return;
  }

  // Agrupar por login do cliente
  const mapa = {};
  contratos.forEach((c) => {
    if (!mapa[c.loginCliente]) {
      mapa[c.loginCliente] = { nome: c.nomeCliente || c.loginCliente, total: 0 };
    }
    mapa[c.loginCliente].total += 1;
  });

  listaClientes.innerHTML = Object.keys(mapa)
    .map((login) => {
      const info = mapa[login];
      const pontos = info.total * 10;
      return `
        <div class="card-neon cliente-card" data-login="${login}">
          <div class="card-titulo">${info.nome}</div>
          <div class="card-sub">Login: ${login}</div>
          <div class="card-info-linha">Contratos: <span>${info.total}</span></div>
          <div class="card-info-linha">Pontuação: <span>${pontos}</span></div>
        </div>
      `;
    })
    .join("");

  listaClientes.addEventListener("click", (ev) => {
    const card = ev.target.closest(".cliente-card");
    if (!card) return;
    const login = card.getAttribute("data-login");
    const historico = contratos.filter((c) => c.loginCliente === login);

    if (!historico.length) {
      listaContratos.innerHTML =
        "<p class=\"lista-historico\">Nenhum contrato encontrado para este cliente.</p>";
      return;
    }

    listaContratos.innerHTML = historico
      .slice()
      .reverse()
      .map(
        (c) => `
          <div class="lista-historico-item">
            <div><strong>Cliente:</strong> ${c.nomeCliente} (login: ${c.loginCliente})</div>
            <div><strong>Data/Hora:</strong> ${c.criadoEmTexto}</div>
            <div><strong>Veículo:</strong> ${c.carroNome}</div>
            <div><strong>CPF:</strong> ${c.cpf}</div>
            <div><strong>Contato:</strong> ${c.telefone} | ${c.email}</div>
            <div><strong>Endereço:</strong> ${c.endereco}</div>
          </div>
        `
      )
      .join("");
  });
}

// ======== Inicialização global ========
document.addEventListener("DOMContentLoaded", () => {
  inicializarLogin();
  inicializarCatalogo();
  inicializarContrato();
  inicializarAreaCliente();
  inicializarAreaFuncionario();
});

