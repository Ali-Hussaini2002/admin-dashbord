const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault(); //avoid from default submit of form
  //get the value of email and password
  const emailInput = document.getElementById("email-input").value;
  const passwordInput = document.getElementById("password-input").value;
  //email and password status
  try {
    //checking user acording to email
    const res = await fetch(`http://localhost:3000/users?email=${emailInput}`);
    const users = await res.json();
    // if the user beigng
    if (users.length > 0) {
      const user = users[0];
      //checking password
      if (user.password == passwordInput) {
        // store the user in local storage
        localStorage.setItem("user", JSON.stringify(user));
        //checking the role of users
        if (user.role == "admin") {
          // if the person logged in is admin
          window.location.href = "/admin.html";
        } else {
          window.location.href = "/profile.html";
        }
      } else {
        alert("email or password is not valid");
      }
      // if there is no user
    } else {
      alert("user not found");
    }
  } catch (error) {
    alert("Server Error, Try again Later...");
  }
});
// checking the status of user
window.addEventListener("load", () => {
  const user = JSON.parse(localStorage.getItem("user"));
  // if no one logged in
  if (!user) return;
  // if the one who logged in is admin
  if (user.role == "admin") {
    return window.location.href = "/admin.html";
  }
  if (user.role == "user") {
    return window.location.href = "/profile.html";
  }
});
