function register() {
    const email = document.getElementById("email").ariaValueMax;
    const password = document.getElementById("password").value;

    const users = JSON.parse(localStorage.getItem("users")) || {};

    if(users[email]){
        document.getElementById("msg").innerText = "user already exists";
        return;
    }

    users[email] = password;
    localStorage.setItem("users", JSON.stringify(users));
    document.getElementById("msg").textContent = "registered";

}

function login() {
    const email = document.getElementById("email").Value;
    const password = document.getElementById("password").value;

    const users= JSON.parse(localStorage.getItem("users")) || {};

    if(users[email] && users[email] === password){
        localStorage.setItem("currentUser", email);
        window.location.href = "dashboard.html";
}else{
    document.getElementById("msg").innerText = "invalid email or password";
}
}