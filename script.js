
function openSongs(hero) {
    console.log("Opening songs page for:", hero);
    window.location.href = hero + ".html";
}








// ---------------- REGISTER ----------------
function registerUser() {
  let username = document.getElementById("regUsername").value.trim();
  let password = document.getElementById("regPassword").value.trim();

  console.log(" Register attempt:", { username, password });

  if (username && password) {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    console.log(" Users before registration:", users);

    let userExists = users.find(u => u.username === username);
    if (userExists) {
      alert(" Username already exists, try another one.");
      console.log("Registration failed: username already exists ->", username);
      return;
    }

    // Add new user
    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));

    console.log(" User registered successfully:", username);
    console.log(" Updated Users Array:", users);

    alert(" Registration successful! Please login.");
    showLogin();
  } else {
    alert("️ Please enter both username and password.");
    console.log(" Registration failed: empty fields");
  }
}

// ---------------- LOGIN ----------------
function loginUser() {
  let username = document.getElementById("loginUsername").value.trim();
  let password = document.getElementById("loginPassword").value.trim();

  console.log(" Login attempt:", { username, password });

  let users = JSON.parse(localStorage.getItem("users")) || [];
  console.log(" Users in storage (for login):", users);

  let validUser = users.find(u => u.username === username && u.password === password);

  if (validUser) {
    localStorage.setItem("loggedInUser", username);
    console.log("Login successful for:", username);
    console.log(" Currently logged in user:", username);

    alert("Login successful!");

    // Show main content
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("mainContent").style.display = "block";

    document.getElementById("welcomeUser").innerText = "Welcome, " + username;
  } else {
    alert(" Invalid username or password.");
    console.log("Login failed for:", username);
  }
}

// ---------------- LOGOUT ----------------
function logoutUser() {
  let currentUser = localStorage.getItem("loggedInUser");
  console.log(" Logout attempt by:", currentUser);

  alert(" Logged out!");
  localStorage.removeItem("loggedInUser");

  console.log(" Users remain stored after logout:", JSON.parse(localStorage.getItem("users")) || []);
  console.log(" No user is currently logged in.");

  document.getElementById("mainContent").style.display = "none";
  showLogin();
}

// ---------------- SHOW FORMS ----------------
function showLogin() {
  console.log(" Switching to LOGIN form");
  document.getElementById("registerForm").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("mainContent").style.display = "none";
}

function showRegister() {
  console.log(" Switching to REGISTER form");
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("registerForm").style.display = "block";
  document.getElementById("mainContent").style.display = "none";
}

// ---------------- AUTO LOGIN ----------------
window.onload = function() {
  let currentUser = localStorage.getItem("loggedInUser");
  let users = JSON.parse(localStorage.getItem("users")) || [];

  console.log(" App started");
  console.log(" Users in storage on load:", users);
  console.log(" Logged in user on load:", currentUser);

  if (currentUser) {
    document.getElementById("mainContent").style.display = "block";
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("welcomeUser").innerText = "Welcome, " + currentUser;
    console.log(" Auto-logged in as:", currentUser);
  } else {
    showLogin();
  }
};
