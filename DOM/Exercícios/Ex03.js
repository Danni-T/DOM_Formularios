function imc() {
    var peso, altura, resultado
    
    peso = parseFloat(document.getElementById("peso").value);
    altura = parseFloat(document.getElementById("altura").value);
    resultado = document.getElementById("resultado");

    if (peso==""|| altura==""|| peso <= 0 || altura <= 0) {
        resultado.innerHTML = "<p class='erro'>Preencha os campos corretamente!</p>";
        return;
    }

    var valorIMC = peso / (altura * altura);
    var classificacao = "";

    if (valorIMC < 18.5) {
        classificacao = `<p class='baixo'>Seu IMC é ${valorIMC.toFixed(2)} - Abaixo do peso</p>`;
    } else if (valorIMC < 25) {
        classificacao = `<p class='normal'>Seu IMC é ${valorIMC.toFixed(2)} - Peso normal</p>`;
    } else if (valorIMC < 30) {
        classificacao = `<p class='sobrepeso'>Seu IMC é ${valorIMC.toFixed(2)} - Sobrepeso</p>`;
    } else {
        classificacao = `<p class='obesidade'>Seu IMC é ${valorIMC.toFixed(2)} - Obesidade</p>`;
    }

    resultado.innerHTML = classificacao;
}
