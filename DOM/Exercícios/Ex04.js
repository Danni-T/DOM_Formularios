
function verificarLogin() {

    var email,senha

    email = document.getElementById("email").value;
    senha = document.getElementById("senha").value;

    // email e senha corretos (você pode alterar)
    var emailCorreto = "francis@email.com";
    var senhaCorreta = "123456";

    if (email === emailCorreto && senha === senhaCorreta) {
        alert("✅ Login realizado com sucesso!");
        document.getElementById("resultado").innerHTML = "Bem-vindo(a)!";
    } else {
        alert("❌ Email ou senha incorretos.");
        document.getElementById("resultado").innerHTML = "Tente novamente.";
    }
}
