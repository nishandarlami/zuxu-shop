document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let errorMsg = document.getElementById("error-msg");

  // Simple demo credentials
  const validUser = "admin";
  const validPass = "12345";

  if (username === validUser && password === validPass) {
    alert("Login Successful ✅");
    window.location.href = "web.html"; // redirect to homepage
  } else {
    errorMsg.textContent = "Invalid Username or Password ❌";
  }
});
