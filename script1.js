document.getElementById("emailForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;

  if (!email) return;

  // future me yaha email save / send hoga
  window.location.href = "guide.pdf";
});
