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

    if (users.length > 0) {  // if the users Array in db is empty
      const user = users[0];
      //checking password
      if (user.password == passwordInput) {
        localStorage.setItem("user", JSON.stringify(user));  // store the user in local storage
        if (user.role == "admin") {
          window.location.href = "/admin.html";   // if the person logged in is admin
        } else {
          window.location.href = "/profile.html";// if person is user
        }
      } else {
        alert("email or password is not valid");
      }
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
  if (!user) return;  // if no one logged in
  // if the one who logged in is admin track to admin page
  if (user.role == "admin") {
    return (window.location.href = "/admin.html");
  }
  // if the one who logged in is user track to profil
  if (user.role == "user") {
    return (window.location.href = "/profile.html");
  }
});
