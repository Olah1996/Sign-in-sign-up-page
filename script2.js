function checkPassword(){
    
    let password = document.getElementById("pass").value;
    if (password == 12345 ){
        alert ("Access Granted ")
    } else{
        alert(" Access Denied , Try again")
    }
    let email = document.getElementById("user").value;

     if (email == kadloy ){
        alert ("Access Granted ")
    } else{
        alert(" Access Denied , Try again")
    }
}


