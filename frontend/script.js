const botao = document.getElementById('btnEnviar');

botao.addEventListener("click", async () => {
    const sintomas = document.getElementById('sintaomas').value;

    const resposta = await fetch(
        "http://localhost:5678/webhook/saude",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                sintomas: sintomas
            })
        }
    );

    const dados = await resposta.json();

    document.getElementById('resultado').innerHTML = `
    Urgência: ${dados.urgencia}

    Possíveis condições: ${dados.condicoes}

    Recomendações: ${dados.recomendacoes}
    `;
});