const botao = document.getElementById('btnHistorico');

botao.addEventListener('click', buscarHistorico);

async function buscarHistorico() {

    try {

        const response = await fetch(
            'http://localhost:5678/webhook-test/historico'
        );

        const dados = await response.json();

        console.log(dados);

        document.getElementById('listaRelatorios').innerHTML = `
            <div class="card">
                <h2>📊 Relatório Inteligente</h2>

                <p>${dados.relatorio}</p>
            </div>
        `;

    } catch(error) {

        console.log(error);

    }

}