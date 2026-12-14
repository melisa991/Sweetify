function loginUser() {
    let email = document.querySelector(".login input[type='email']").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("loginMessage");

    if (email === "" || password === "") {
        message.textContent = "Please fill in all fields!";
        message.style.color = "red";
        return false;
    } else {
        message.textContent = "Login successful!";
        message.style.color = "green";
        return false;
    }
}