function toggleText(btn) {
  const card = btn.parentElement;
  const fullText = card.querySelector(".full-text");

  if (fullText.style.display === "block") {
    fullText.style.display = "none";
    btn.innerText = "Read More";
  } else {
    fullText.style.display = "block";
    btn.innerText = "Read Less";
  }
}
// Auto year
document.getElementById("year").innerText = new Date().getFullYear();

// Scroll to top
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}