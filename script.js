const WA_NUMBER = "6285893600819";

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const filterButtons = document.querySelectorAll(".filter");
const productCards = [...document.querySelectorAll(".product-card")];
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
let activeFilter = "all";

function filterProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  productCards.forEach(card => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesSearch = card.dataset.name.toLowerCase().includes(query);
    const show = matchesCategory && matchesSearch;
    card.hidden = !show;
    if (show) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    filterProducts();
  });
});

searchInput.addEventListener("input", filterProducts);

document.querySelectorAll(".buy-button").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    const price = Number(button.dataset.price).toLocaleString("id-ID");
    const message = `Halo NZ Official, saya ingin memesan:\nProduk: ${product}\nHarga: Rp${price}\n\nApakah produk ini masih tersedia? Saya ingin bertanya tentang pilihan ukuran/warna dan cara pembayarannya.`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
});
