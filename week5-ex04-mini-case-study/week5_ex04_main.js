/**
 * MobiWash Online Booking System - main.js
 * Handles login validation, modal control, and navigation sidebar toggle.
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- Elements ---
  const loginForm = document.querySelector("#loginForm"); // Update selector if needed
  const errorModal = document.querySelector("#errorModal"); // Update selector if needed
  const sidebar = document.querySelector("#sidebar"); // Update selector if needed
  const toggleBtn = document.querySelector("#toggleBtn"); // Update selector if needed

  // --- Configuration ---
  const VALID_USER = "user@mobiwash.com";
  const VALID_PASS = "password123";

  // --- 1. Modal Management ---
  // Ensure modal is hidden by default [cite: 22]
  if (errorModal) {
    errorModal.style.display = "none";
  }

  function toggleModal(show) {
    errorModal.style.display = show ? "block" : "none";
  }

  // --- 2. Navigation Toggle ---
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      const isExpanded = sidebar.style.width === "272px";

      // Adjust sidebar width [cite: 27]
      sidebar.style.width = isExpanded ? "50px" : "272px";

      // Rotate button [cite: 26]
      toggleBtn.style.transform = isExpanded ? "rotate(0deg)" : "rotate(90deg)";

      // Toggle link visibility [cite: 28]
      const links = sidebar.querySelectorAll(".nav-link");
      links.forEach((link) => {
        link.style.opacity = isExpanded ? "0" : "1";
      });
    });
  }

  // --- 3. Authentication & Form Validation ---
  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      // Prevent default submission [cite: 16]
      event.preventDefault();

      const email = loginForm.email.value;
      const password = loginForm.password.value;

      // Validate credentials [cite: 17, 31]
      if (email === VALID_USER && password === VALID_PASS) {
        // Successful login redirection [cite: 32]
        window.location.href = "index.html";
      } else {
        // Display error feedback [cite: 18, 33]
        toggleModal(true);
      }
    });
  }
});
