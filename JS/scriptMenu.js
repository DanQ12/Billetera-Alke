const transactions = document.getElementById("transactions")

let dinero = localStorage.getItem("dinero"); //CArgar valores de memoria

//escribir el saldo actual, con formato
$("document").ready(function (event) {
    $(".saldo").text(`$ ${parseFloat(dinero).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`)


    //redireccion a Depositar
    $("#deposit").click(function (event) {

        redireccion("Depositar")
        setTimeout(() => {
            window.location.href = "./deposit.html";
        }, 1000);
    })

    $("#sendmoney").click(function (event) {// cuando se hace click en Enviar dinero

        redireccion("Enviar dinero")
        setTimeout(() => {
            window.location.href = "./sendmoney.html";
        }, 1000); //redirige despues de 5 segundos
    })

    $("#transactions").click(function (event) {// cuando se hace click en Ultimos Movimientos

        redireccion("Últimos movimientos")
        setTimeout(() => {
            window.location.href = "./transactions.html";
        }, 1000); //redirige despues de 5 segundos
    })

    function redireccion(pagina) {
        $("#modal-menu").modal("show");
        $("#messageMenu").text(`Redireccionando a la pagina: ${pagina}`); //crea el mensaje
    }

})