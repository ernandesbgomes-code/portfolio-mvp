// Array de objetos contendo os dados dos projetos
const meusProjetos = [
    {
        titulo: "Sistema de Gestão Inclusiva",
        descricao: "Plataforma para organização de dados da educação especial.",
        tecnologia: "HTML, CSS, JS"
    },
    {
        titulo: "Calculadora de Investimentos",
        descricao: "Ferramenta para cálculo de juros compostos em ativos de tecnologia.",
        tecnologia: "JavaScript"
    },
    {
        titulo: "Landing Page Acadêmica",
        descricao: "Site responsivo para apresentação de projetos universitários.",
        tecnologia: "CSS Grid"
    }
];

// Função para renderizar os projetos no HTML
function carregarProjetos() {
    const container = document.getElementById('container-projetos');

    meusProjetos.forEach(projeto => {
        // Cria o elemento HTML para cada projeto
        const divCard = document.createElement('div');
        divCard.classList.add('card-projeto');

        divCard.innerHTML = `
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
            <small><strong>Tecnologias:</strong> ${projeto.tecnologia}</small>
        `;

        // Adiciona o card ao container principal
        container.appendChild(divCard);
    });
}

// Executa a função ao carregar a página
window.onload = carregarProjetos;