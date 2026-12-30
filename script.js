// Buka dan tutup menu di layar HP
const tombol = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

tombol.addEventListener("click", () => {
  const terbuka = menu.classList.toggle("open");
  tombol.setAttribute("aria-expanded", terbuka);
});

// Klik foto portofolio untuk memperbesar
const zoomFoto = document.querySelector(".zoom-foto");
if (zoomFoto) {
  const fotoBesar = zoomFoto.querySelector("img");
  document.querySelectorAll(".porto img").forEach((foto) => {
    foto.parentElement.addEventListener("click", () => {
      fotoBesar.src = foto.src;
      fotoBesar.alt = foto.alt;
      zoomFoto.showModal();
    });
  });
  zoomFoto.addEventListener("click", () => zoomFoto.close());
}