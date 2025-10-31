// LIGHTBOX FUNCTIONALITY
const images = document.querySelectorAll(".image img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");

images.forEach((img) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

// FILTER FUNCTIONALITY
const filterButtons = document.querySelectorAll(".filter-btn");
const imageDivs = document.querySelectorAll(".image");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    const category = btn.dataset.category;

    imageDivs.forEach((div) => {
      if (category === "all" || div.dataset.category === category) {
        div.style.display = "block";
      } else {
        div.style.display = "none";
      }
    });
  });
});
