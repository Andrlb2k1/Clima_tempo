// chaveIA

async function cliqueiNoBotao() {
    let cidade = document.querySelector(".input-cidade").value;
    let caixa = document.querySelector(".caixa-media");
    // chave
    let endereco = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${chave}&units=metric&lang=pt_br`;

    let respostaServidor = await fetch(endereco);
    let dadosJson = await respostaServidor.json();

    caixa.innerHTML = `
        <h2 class="cidade">Tempo em ${dadosJson.name}</h2>
        <p class="temp">${Math.floor(dadosJson.main.temp)} °C</p>
        <img class="icone" src="https://openweathermap.org/payload/api/media/file/${dadosJson.weather[0].icon}.png">
        <p class="umidade">Umidade: ${dadosJson.main.humidity}%</p>
        <button class="botao-ia" onclick="pedirSugestaoRoupa()">Sugestão de Roupa</button>
        <p class="resposta-ia">Resposta da IA</p>
    `;
}

function detectaVoz() {
    let reconhecimentoVoz = new window.webkitSpeechRecognition();
    reconhecimentoVoz.lang = "pt-BR";
    reconhecimentoVoz.start();

    reconhecimentoVoz.onresult = function (evento) {
        let textoTranscrito = evento.results[0][0].transcript;
        document.querySelector(".input-cidade").value = textoTranscrito;
        cliqueiNoBotao();
    };

}

async function pedirSugestaoRoupa() {
    let temperatura = document.querySelector(".temp").textContent;
    let umidade = document.querySelector(".umidade").textContent;
    let cidade = document.querySelector(".cidade").textContent;

    let resposta = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + chaveIA
        },
        body: JSON.stringify({
            model: "meta-llama/llama-4-maverick-17b-128e-instruct",
            messages: [
                {
                    "role": "user",
                    "content": `Me dê uma sugestão de qual roupa usar hoje. Estou em ${cidade} com uma temperatura de ${temperatura} e uma umidade de ${umidade}. Me dê sugestões em uma resposta curta.`
                }
            ]
        })
    });

    let dados = await resposta.json();
    document.querySelector(".resposta-ia").innerHTML = dados.choices[0].message.content;
    console.log(dados);
}