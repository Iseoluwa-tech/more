const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    const targetTab = button.getAttribute("data-tab");

    // Remove 'active' class from all buttons
    tabButtons.forEach(btn => btn.classList.remove("active"));

    // Add 'active' class to clicked button
    button.classList.add("active");

    // Hide all tab contents
    tabContents.forEach(content => content.classList.add("hidden"));

    // Show selected tab
    const targetContent = document.getElementById(targetTab);
    targetContent.classList.remove("hidden");
  });
});
