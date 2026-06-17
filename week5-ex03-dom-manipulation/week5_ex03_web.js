// Task 1: Update Name
const nameBtn = document.getElementById("updateNameBtn");

nameBtn.addEventListener("click", function () {
  const newName = prompt("Enter new name:");
  document.getElementById("profileName").textContent = newName;
});

// Task 1: Update Role
const roleBtn = document.getElementById("updateRoleBtn");

roleBtn.addEventListener("click", function () {
  const newRole = prompt("Enter new role:");
  document.getElementById("profileRole").textContent = newRole;
});

// Task 2: Toggle Active Status
const statusBtn = document.getElementById("toggleStatusBtn");

statusBtn.addEventListener("click", function () {
  document.getElementById("profileCard").classList.toggle("active-status");
});

// Task 3: Bonus - Change Image

const changeImageBtn = document.getElementById("changeImageBtn");

changeImageBtn.addEventListener("click", function () {
  const newImage = prompt("Change Image:");
  document.getElementById("profileCard").classList;
});
