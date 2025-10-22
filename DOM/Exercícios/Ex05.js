function gerarPA() {

    
    var primeiro = parseFloat(document.getElementById("primeiro").value);
    var razao = parseFloat(document.getElementById("razao").value);
    var quantidade = parseInt(document.getElementById("quantidade").value);
    var resultado = document.getElementById("resultado");

    // Validação
    if (primeiro==""|| razao=="" || quantidade=="") {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    var pa = []; // lista (vetor) para armazenar os termos

    for (var i = 0; i < quantidade; i++) {
        pa.push(primeiro + i * razao);
    }

    resultado.innerHTML = `<strong>Série da PA:</strong> ${pa.join(", ")}`;
}
