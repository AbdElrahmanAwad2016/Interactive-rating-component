document.addEventListener("DOMContentLoaded", () => {
  const rateStars = document.querySelectorAll(".rate-star");
  const submitBtn = document.getElementById("submit-btn");

  if (rateStars.length && submitBtn) {
    let selectedRating = null;
    rateStars.forEach((star) => {
      star.addEventListener("click", () => {
        rateStars.forEach((s) => s.classList.remove("selected"));
        star.classList.add("selected");
        selectedRating = star.textContent;
      });
    });

    submitBtn.addEventListener("click", (e) => {
      if (!selectedRating) {
        e.preventDefault();
        alert("Please select a rating first!");
        return;
      }
      localStorage.setItem("rating", selectedRating);
    });
  }

  const ratingSpan = document.getElementById("selected-rating");
  if (ratingSpan) {
    const storedRating = localStorage.getItem("rating");
    ratingSpan.textContent = storedRating || "0";
  }
});