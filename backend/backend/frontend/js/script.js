// Versão simplificada sem requisições para http://localhost:3000/carros
// Mantém um catálogo estático apenas para demonstração local.

const CARROS_DEMO = [
  { marca: "Toyota", modelo: "Corolla", tipo: "Sedan", valor_diaria: 180 },
  { marca: "Chevrolet", modelo: "Onix", tipo: "Hatch", valor_diaria: 120 },
  { marca: "Hyundai", modelo: "HB20", tipo: "Hatch", valor_diaria: 115 },
  { marca: "Jeep", modelo: "Compass", tipo: "SUV", valor_diaria: 250 },
  { marca: "Volkswagen", modelo: "T-Cross", tipo: "SUV", valor_diaria: 210 },
  { marca: "Fiat", modelo: "Argo", tipo: "Hatch", valor_diaria: 110 },
  { marca: "Honda", modelo: "Civic", tipo: "Sedan", valor_diaria: 200 },
];

function carregarCarros() {
  const div = document.getElementById("carros");
  if (!div) return;

  CARROS_DEMO.forEach((carro) => {
    div.innerHTML += `
      <div class="carro">
        <h3>${carro.marca} ${carro.modelo}</h3>
        <p>Tipo: ${carro.tipo}</p>
        <p>Diária: R$ ${carro.valor_diaria}</p>
      </div>
    `;
  });
}

document.addEventListener("DOMContentLoaded", carregarCarros);