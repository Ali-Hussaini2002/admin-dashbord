const tableBody = document.querySelector("tbody");
// checking the staus and role of user
window.addEventListener("load", async () => {
  const user = JSON.parse(localStorage.getItem("user"));
  //user status or there is no user
  if (!user) {
    return (window.location.href = "/login.html");
  }
  // if role of user is not admin redirect to profile panel
  if (user.role != "admin") {
    return (window.location.href = "/profile.html");
  }
  // getting the users info 
  const users = await getUsers();
  //showing data in table
  renderUser(users);
});
// delete the user with clicking logout button by admin
const logoutBtn = document.getElementById("logout-btn");
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "/login.html";
});
//delete the every single user by clicking the Delete button by admin
async function deleteUserByID(userId) {
  const res = await fetch(`http://localhost:3000/users/${userId} `, {
    method: "DELETE",
  });
  //  confirmation for deleting the user
  const confirmResult = confirm("Are you sure to deltet the user ?");
  if (confirmResult == true) {
    try {
      //if the user delete from db delete the user from front also
      if (res.ok == true) {
        const users = await getUsers();
        renderUser(users);
        alert("User Deleted sucessfully");
      } else {
        alert("Faild to delete user");
      }
    } catch (error) {
      alert("something went wrong please try again later");
    }
  }
}
//function for editting the users by admin
async function editUserByID(userId) {
  editModal.style.display = "block";//showing modal for editting
  const response = await fetch(`http://localhost:3000/users/${userId}`);
  const user = await response.json();
  // putting the values from db in inputs of modal
  document.getElementById("edit-first-name").value = user.firstname;
  document.getElementById("edit-last-name").value = user.lastname;
  document.getElementById("edit-email").value = user.email;
  document.getElementById("edit-age").value = user.age;
  document.getElementById("edit-password").value = user.password;
  document.getElementById("edit-role").value = user.role;
  // edit the user and make a new obj and send a request for server for editting the new info
  const editUserBtn = document.getElementById("edit-user-btn");
  editUserBtn.onclick = async function (e) { //why onclik ? for not repeating  listener
    e.preventDefault();
    //making new obj from new values in modal inputs
    const editedUser = {
      firstname: document.getElementById("edit-first-name").value,
      lastname: document.getElementById("edit-last-name").value,
      age: Number(document.getElementById("edit-age").value),
      password: document.getElementById("edit-password").value,
      email: document.getElementById("edit-email").value,
      role: document.getElementById("edit-role").value,
    };
    // getting new values of user info from editmodal and put in db
    try {
      const res = await fetch(`http://localhost:3000/users/${userId}`, {
        method: "PUT",
        body: JSON.stringify(editedUser),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (res.ok == true) {
        alert("User Edited Sucessfully");
        editModal.style.display = "none";
        const updatedUser = await getUsers();//update the user and table after edit
        renderUser(updatedUser);
      } else {
        alert("User Editing Faild");
      }
    } catch (error) {
      alert("An error occured with editing user");
    }
  };
}
// Fetches users and dynamically displays them in the table with Edit and Delete actions
async function renderUser(user) {
  // avoid from repeating the users
  tableBody.innerHTML = "";
  const users = await getUsers();
  // for every single user do these codes
  users.forEach((user) => {
    tableBody.innerHTML += `
     <tr>
            <td>${user.firstname}</td>
            <td>${user.lastname}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
            <td>
              <button class="edit-btn" onclick = editUserByID(${user.id})>
                <i class="fas fa-edit"></i>Edit
              </button>
              <button class="delete-btn" onclick = deleteUserByID(${user.id})>
                <i class="fas fa-trash-alt"></i>
                Delete
              </button>
            </td>
          </tr>

    `;
  });
}
// getting the users info and show in table
async function getUsers() {
  const res = await fetch("http://localhost:3000/users");
  const users = await res.json();
  return users;
}
// close the edit modal with clicking on (X)
const closeEditBtn = document.getElementById("close-btn");
const editModal = document.getElementById("edit-modal");
closeEditBtn.addEventListener("click", () => {
  editModal.style.display = "none";
});

// by clicking outside of modal the modal will hidden
window.addEventListener("click", (event) => {
  if (event.target == changePasswordModal) {
    changePasswordModal.style.display = "none";
  }
});