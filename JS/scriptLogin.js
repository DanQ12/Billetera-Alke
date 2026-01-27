const contactos = [{ name: "John Doe", CBU: 123456789, alias: "john.doe", bank: "ABC Bank" }, { name: "Jane Smith", CBU: 987654321, alias: "jame.smith", bank: "XYZ Bank" }];
const movimientos = [{ type: "Compra en línea", amount: 50, sign: "negative" }, { type: "Depósito", amount: 100, sign: "positive" }, { type: "Transferencia recibida", amount: 75, sign: "positive" }, { type: "Compra en línea", amount: 5550, sign: "negative" }, { type: "Depósito misma cuenta", amount: 10500, sign: "positive" }, { type: "Transferencia recibida", amount: 7575, sign: "positive" }];
let credenciales //variables de memoria

$(document).ready(function (event) {

    if(localStorage.getItem("credenciales")){
        credenciales = JSON.parse(localStorage.getItem("credenciales"));
    }
    else{
        credenciales = [{user: "a@gmail.com", pass: "1234"}]
    }

    //espera a que se presione el boton de submit
    $("#login-form").submit(function (event) {

        const email = $("#email").val();
        const pass = $("#password").val();

        event.preventDefault(); //evita el compórtamiento por defecto del submit, asi evitamos que borre los datos en los inputs

        const cuenta = credenciales.find(cuenta => cuenta.user === email)

        if (email === cuenta.user && pass === cuenta.pass) { //verifica que los datos coincidan

            localStorage.setItem("dinero", 60000);

            localStorage.setItem("contactos", JSON.stringify(contactos));

            localStorage.setItem("movimientos", JSON.stringify(movimientos));//cargamos las variables a la memoria

            window.location.href = "./Menu.html"  //cambio de pagina
        }

        else {//si alguno de los campos no es el valor correcto
            alert("Credenciales invalidas")
        }
    });

    //Mostrar y ocultar contraseña de login
    $("#toggle-password").click(function (event) {
        const password = $("#password");
        const icon = $(this).find("i");

        togglePassword(password, icon);
    })

    //Mostrar credenciales de prueba
    $("#info-toggle").click(function (event) {
        console.log("comenzo la function")
        $("#collapse-info").slideToggle();
    })

    //Abrir modal para el formulario de registro
    $("#regist-btn").click(function (event) {
        $("#registration-modal").modal("show");
    })

    //Mostrar y ocultar contraseña de registro
    $("#toggle-new-password").click(function (event) {
        const password = $("#new-pass");
        const icon = $(this).find("i")

        togglePassword(password, icon);
    })



    //mostrar y ocultar la contraseña en la confirmacion
    $("#toggle-confirm-password").click(function (event) {
        const password = $("#confirmar-pass");
        const icon = $(this).find("i");

        togglePassword(password, icon);
    })

    //registro de nueva cuenta
    $("#registration-form").submit(function(event){
        const email = $("#new-email").val();
        const pass = $("#new-pass").val();
        const passCheck = $("#confirmar-pass").val();
        
        event.preventDefault();

        //revision si el correo ya esta inscrito
        if(credenciales.some(cuenta => cuenta.user === email)){
            alert("El correo ya se encuentra registrado")
            return;
        }

        //Revision longitud
        if(pass.length < 6 || pass.length > 12){
            alert("La contraseña no cumple con los requerimientos de longitud")
            return;
        }

        //Revision que ambas contraseñas sean iguales
        if(pass !== passCheck){
            alert("Las contraseñas ingresadas son diferentes")
            return;
        }

        credenciales.push({user: email, pass: pass});
        localStorage.setItem("credenciales",JSON.stringify(credenciales));

        $("#registration-modal").modal("hide");
    })

    function togglePassword(password, icon) {
        if (password.attr("type") === "password") {
            password.attr("type", "text");
            icon.removeClass("fa-eye").addClass("fa-eye-slash");
        }
        else {
            password.attr("type", "password");
            icon.removeClass("fa-eye-slash").addClass("fa-eye");
        }
    }
})