window.addEventListener("load", () => {
  const user = JSON.parse(localStorage.getItem("user")); // get the user info from localstorage
  //If there is no user redirect to login page 
  if (!user) {
    return (window.location.href = "/login.html");
  }
 //varibles for properties of user obj
  const userid = document.getElementById("user-id");
  const firstname = document.getElementById("first-name");
  const lastname = document.getElementById("last-name");
  const age = document.getElementById("age");
  const gender = document.getElementById("gender");
  const email = document.getElementById("email");
  // showing the user info in profile panel
  userid.textContent = user.firstname + " " + user.lastname;
  firstname.textContent = user.firstname;
  lastname.textContent = user.lastname;
  age.textContent = user.age;
  gender.textContent = user.gender;
  email.textContent = user.email;
});

// implemention of logout feature of user
const logoutBtn = document.getElementById("logout-btn");
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "/login.html";
});

const changePasswordBtn = document.getElementById("change-password-btn");
const closeModalBtn = document.querySelector(".close-btn");
const changePasswordModal = document.getElementById("change-password-modal");
//showing the modal
changePasswordBtn.addEventListener("click", () => {
  changePasswordModal.style.display = "block";
});
//close the modal when click X
closeModalBtn.addEventListener("click", () => {
  changePasswordModal.style.display = "none";
});
// close the modal when click out of modal
window.addEventListener("click", (event) => {
  if (event.target == changePasswordModal) {
    changePasswordModal.style.display = "none";
  }
});

const changePasswordForm = document.getElementById("change-password-form");
//modal for changing password
changePasswordForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  //get the value of current , new and confirm password
  const user = JSON.parse(localStorage.getItem("user"));
  const currentPassword = document.getElementById("current-password").value;
  const newPassword = document.getElementById("new-password").value;
  const confirmPassword = document.getElementById("confirm-password").value;
  //checking the entered password and password in db
  if (currentPassword !== user.password) {
    return alert("the current password is incorrect");
  } //new and confirm password checking
  if (newPassword !== confirmPassword) {
    return alert("the new password does not match");
  }
  //try catch for sending request for updating password in db
  try {
    user.password = newPassword;
    const response = await fetch(`http://localhost:3000/users/${user.id}`, {
      method: "PUT",
      body: JSON.stringify(user),
      headers: {
        "Content-type": "application/json",
      },
    });
    if (response.ok == true) {
      alert("password change sucessfully");
      changePasswordModal.style.display = "none";
      localStorage.setItem("user", user);//update the local storage
    } else {
      alert("faild to change password");
    }
  } catch (error) {
    alert('An error occured with changing password please try again...')
  }
});
