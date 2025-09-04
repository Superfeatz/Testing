const menuBtn = document.getElementById("menuBtn");
const menuList = document.getElementById("menuList");

// Toggle menu saat tombol ditekan
menuBtn.addEventListener("click", () => {
  menuList.classList.toggle("show");
});
