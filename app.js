// 1) Alt bilgideki yılı otomatik yaz
const yilAlani = document.querySelector("#yil");
if (yilAlani) {
  yilAlani.textContent = String(new Date().getFullYear());
}

// 2) Soldaki menüde, ekranda görünen bölümün bağlantısını vurgula (scrollspy)
// IntersectionObserver: bir elemanın ekranda ne kadar göründüğünü izler.
const menuLinkleri = document.querySelectorAll(".menu a");
const bolumler = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window && menuLinkleri.length && bolumler.length) {
  const izleyici = new IntersectionObserver(
    (kayitlar) => {
      kayitlar.forEach((kayit) => {
        if (!kayit.isIntersecting) return;
        menuLinkleri.forEach((link) => {
          link.classList.toggle("aktif", link.getAttribute("href") === `#${kayit.target.id}`);
        });
      });
    },
    // Bölüm ekranın üst-orta kısmına gelince aktif sayılır
    { rootMargin: "-30% 0px -60% 0px" }
  );

  bolumler.forEach((bolum) => izleyici.observe(bolum));
}
