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



window.onload = function(){
    if(window.location.pathname.includes("dashboard.html")){
        const user = localStorage.getItem("currentUser");
    if (!user) {
      alert("Please log in first.");
      window.location.href = "index.html";
      return;
    }

    document.getElementById("userInfo").innerText = "Logged in as: " + user;
    loadTickets();
}
  
};

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

function createTicket() {
  const subject = document.getElementById("subject").value;
  const description = document.getElementById("description").value;
  const user = localStorage.getItem("currentUser");

  if (!subject || !description) {
    alert("Please fill out all fields.");
    return;
  }

  const tickets = JSON.parse(localStorage.getItem("tickets")) || [];

  tickets.push({
    user,
    subject,
    description,
    time: new Date().toLocaleString()
  });

  localStorage.setItem("tickets", JSON.stringify(tickets));
  loadTickets(); // reload UI
}

function loadTickets() {
  const user = localStorage.getItem("currentUser");
  const tickets = JSON.parse(localStorage.getItem("tickets")) || [];
  const userTickets = tickets.filter(t => t.user === user);

  const container = document.getElementById("ticketsContainer");
  container.innerHTML = "";

  userTickets.forEach(t => {
    const ticketDiv = document.createElement("div");
    ticketDiv.innerHTML = `
      <strong>${t.subject}</strong><br>
      ${t.description}<br>
      <small>${t.time}</small>
      <hr>
    `;
    container.appendChild(ticketDiv);
  });
        
}


