function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // For demo purposes only
  if (username === "admin" && password === "admin") {
    document.getElementById("message").innerText = "Login successful!";
  } else {
    document.getElementById("message").innerText = "Invalid credentials.";
  }

  return false;
}
