var nameError = document.getElementById("name-error");
var phoneError = document.getElementById("phone-error");
var emailError = document.getElementById("email-error");
var messageError = document.getElementById("message-error");
var submitError = document.getElementById("submit-error");
const form = document.getElementById("myform");




function validateName(){
    var name = document.getElementById("contact-name").value;

    if(name.length == 0){
        nameError.innerHTML = "Name is required";
        return false;
    }
    if(!name.match(/^[A-Za-z]+\s[A-Za-z]+$/)){
        nameError.innerHTML = "write full name";
        return false;
    }
    nameError.innerHTML = '<i class="fa-solid fa-circle-check valid"></i>';
    return true;

}

function validatePhone(){
    var phone = document.getElementById("contact-phone").value;

    if(phone.length == 0){
        phoneError.innerHTML = "phone No. is required";
        return false;
    }
    if(phone.length !== 10){
        phoneError.innerHTML = "phone no should be of 10 digit";
        return false;
    }
    if(!phone.match(/^[0-9]{10}$/)){
        phoneError.innerHTML = " phone no is required";
        return false;
    }
    phoneError.innerHTML = '<i class="fa-solid fa-circle-check valid"></i>';
    return true;

}

function validateEmail(){
    var email = document.getElementById("contact-email").value;

    if(email.length == 0){
        emailError.innerHTML = "email is required";
        return false;
    }
    if(!email.match(/^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/)){
        emailError.innerHTML = "proper email format required";
        return false;
    }
    emailError.innerHTML = '<i class="fa-solid fa-circle-check valid"></i>';
    return true;

}

function validateText(){
    var text = document.getElementById("contact-text").value;

    var required = 30;
    var left = required - text.length;

    if(left > 0){
        messageError.innerHTML = left + "..more charecter needed";
        return false;
    }
    messageError.innerHTML = '<i class="fa-solid fa-circle-check valid"></i>';
    return true;

}

function validateSubmit(){
    if(!validateName() || !validatePhone() || !validateEmail() || !validateText()){
        submitError.innerHTML = "please fix the error"
        submitError.style.display = 'block';
        setTimeout(function(){
            submitError.style.display = 'none';
        } ,3000);
        return false;
    }  
    return true;
}

