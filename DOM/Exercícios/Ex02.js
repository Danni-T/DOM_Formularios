/*Crie um novo documento HTML em que o usuário digite o valor da cotação do dolar,
 e o valor em reais e converta para dolar.*/


function converter() {

    var cotacao, real, dolar
    // Pegando os valores digitados
    cotacao = parseFloat(document.getElementById("cotacao").value);
    real = parseFloat(document.getElementById("real").value);


     if(cotacao==""|| real==""|| cotacao<=0) /*Verifica se os valores são válidos */
    {
        alert("Os campos devem ser preenchidos")
        return;
    }

    /*Faz a conversão*/
    var dolar = real / cotacao;

    document.getElementById("resultado").innerHTML = "<p>O valor em dólares é: <strong>US$ " + dolar.toFixed(2) + "</strong></p>";
    /*inner mostra na tela, o fixed(2) é pra aparecer duas casa depois da virgula*/
}
