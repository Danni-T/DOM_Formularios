function somar() /*função da soma*/
{
    var v1, v2, r /*variaveis*/

    v1= document.getElementById("primeirovalor").value /*Pega os valores do html, o value faz isso */
    v2= document.getElementById("segundovalor").value
    
    if(v1==""|| v2=="") /*Essas barras significa "ou" */
    {
        alert("Os campos devem ser preenchidos")/*Caso o usuario não digite nada */
    }

    else
    {
        r=parseFloat(v1)+parseFloat(v2)/*Converte os valores */
        document.getElementById("resultado").innerHTML=`O resultado da soma é:${r}`
        /*Usa crase no innerHTML, o inner exibe na tela, o sifrão tem q usa ali no final */
        
    }
    
}
