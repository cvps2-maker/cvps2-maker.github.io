import React, { useEffect, useState } from "https://esm.sh/react@19.2.0";
import { createRoot } from "https://esm.sh/react-dom@19.2.0/client?deps=react@19.2.0";

const opcoes = [
  ["todos", "Todos"],
  ["projeto", "Projeto 1"],
  ["python", "Python"],
];
const projetos = Array.from(document.querySelectorAll("[data-categoria]"));
const resultado = document.querySelector("#resultado");

function FiltroDeProjetos() {
  const [categoria, definirCategoria] = useState("todos");

  useEffect(() => {
    let total = 0;
    for (const projeto of projetos) {
      const exibir = categoria === "todos" || projeto.dataset.categoria === categoria;
      projeto.hidden = !exibir;
      total += Number(exibir);
    }
    resultado.textContent = total === 1 ? "1 projeto exibido." : total + " projetos exibidos.";
  }, [categoria]);

  return React.createElement(
    "div",
    { className: "filtros", role: "group", "aria-label": "Filtrar projetos" },
    opcoes.map(([valor, rotulo]) =>
      React.createElement(
        "button",
        {
          key: valor,
          type: "button",
          "aria-pressed": categoria === valor,
          onClick: () => definirCategoria(valor),
        },
        rotulo,
      ),
    ),
  );
}

createRoot(document.querySelector("#filtros")).render(React.createElement(FiltroDeProjetos));
