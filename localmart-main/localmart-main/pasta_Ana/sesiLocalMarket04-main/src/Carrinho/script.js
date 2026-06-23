$(document).ready(function)() {
    const carrinho = JSON.parse(localStorage.gelitem("carrinho")) || []
    const listaelement = $("#lista")
    const totalelement = $("#total")

    function exebircarrinho(){
        listaelement.empty()
        let totalpreço = 0

        $.each(carrinho, function (index,iten){
            const lis
        }
    }
}