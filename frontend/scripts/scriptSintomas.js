const botao = document.getElementById("btnAnalisar");

botao.addEventListener("click", async () => {

    const sintomasInput = document.getElementById('sintomas').value; 

    const resposta = await fetch(
        "http://localhost:5678/webhook/sintomas", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                sintomas: sintomasInput
            })
        });

    const dados = await resposta.json();

    console.log(dados)

    document.getElementById("resultado").innerHTML = `
    <h2>Resultado</h2>
    <p>${dados.resposta}</p>
    <p><strong>Urgência:</strong> ${dados.urgencia}</p>
`;
});