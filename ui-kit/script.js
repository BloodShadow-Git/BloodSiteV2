// Модальное окно
const modal = document.getElementById("myModal");
document.getElementById("openModalBtn").addEventListener("click", () => modal.classList.add("open"));
document.getElementById("closeModalBtn").addEventListener("click", () => modal.classList.remove("open"));

// Табы
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    
    this.classList.add("active");
    document.getElementById(this.dataset.target).classList.add("active");
  });
});

// Аккордеон
document.querySelectorAll(".accordion-header").forEach(header => {
  header.addEventListener("click", function() {
    const item = this.parentElement;
    item.classList.toggle("active");
    const span = this.querySelector("span");
    span.textContent = item.classList.contains("active") ? "▲" : "▼";
  });
});