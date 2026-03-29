let loginContainer = document.getElementById("main-container");
let signupContainer = document.getElementById("main-container-2");

let signupBtnChange = document.getElementById("signupBtn");
let loginBtnChange = document.getElementById("loginBtn");

let signInButton = document.getElementById("signInButton");
let getStarted = document.getElementById("Get-Started");


let savedEmail = "";
let savedPassword = "";



signupBtnChange.addEventListener("click", function () {
    loginContainer.style.display = "none";
    signupContainer.style.display = "flex";
});


loginBtnChange.addEventListener("click", function () {
    loginContainer.style.display = "flex";
    signupContainer.style.display = "none";
});



getStarted.addEventListener("click", function () {

    savedEmail = document.getElementById("email-2").value;
    savedPassword = document.getElementById("password-2").value;

    if(savedEmail === "" || savedPassword === ""){
        Swal.fire({
            title: "Error",
            text: "Please fill all fields",
            icon: "error",
            confirmButtonText: "OK",
            heightAuto: false
        });
        return;
    }

    Swal.fire({
        title: "Account Created",
        text: "Now login with your credentials",
        icon: "success",
        confirmButtonText: "OK",
        heightAuto: false
    });

    
    signupContainer.style.display = "none";
    loginContainer.style.display = "flex";

    document.getElementById("email-2").value = "";
    document.getElementById("password-2").value = "";
});



signInButton.addEventListener("click", function () {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === savedEmail && password === savedPassword){

        Swal.fire({
            title: "Login Success",
            text: "Login successfully complete",
            icon: "success",
            confirmButtonText: "OK",
            heightAuto: false
        });


        document.getElementById("email").value = "";
        document.getElementById("password").value = "";

    } else {

        Swal.fire({
            title: "Login Failed",
            text: "Wrong email or password",
            icon: "error",
            confirmButtonText: "OK",
            heightAuto: false
        });

    }



});

