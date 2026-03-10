const frases = [
    "me faz sorrir mesmo nos dias ruins?",
    "é a pessoa mais especial da minha vida?",
    "deixa tudo melhor só por existir?",
    "é a mulher mais linda que já vi?",
    "faz eu me sentir importante quando deixa eu ver o quão linda voce é?"
    ];
    
    let frasesRestantes = [...frases];
    
    function gerarFrase(){
    
        // se todas já apareceram, reinicia
        if(frasesRestantes.length === 0){
            frasesRestantes = [...frases];
        }
    
        let indice = Math.floor(Math.random() * frasesRestantes.length);
        let fraseEscolhida = frasesRestantes[indice];
    
        // remove a frase usada
        frasesRestantes.splice(indice, 1);
    
        document.getElementById("frase").innerText = fraseEscolhida;
    }