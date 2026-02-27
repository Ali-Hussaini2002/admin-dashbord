const registerForm = document.getElementById("register-form");
//submit listener for register form
registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  //getting values from register form
  const firstname = document.getElementById("first-name").value;
  const lastname = document.getElementById("last-name").value;
  const age = document.getElementById("age").value;
  const password = document.getElementById("password").value;
  const gender = document.getElementById("gender").value;
  const email = document.getElementById("email").value;
  //creating new object
  const newUser = { firstname, lastname, age, password, gender, email };
  //registration new user in db
  try {
    const response = await fetch("http://localhost:3000/users", {
      method: "POST",
      body: JSON.stringify(newUser),
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (response.ok == true) {
      alert("sucessfully Registeration");
      window.location.href = "/login.html";
    }
  } catch (error) {
    alert("something went wrong! please try again");
  }
});

// checking the status of user
window.addEventListener("load", () => {
  const user = localStorage.getItem("user");
  //if user is logged in go to profile
  if (user) {
    window.location.href = "/profile.html";
  }
});
