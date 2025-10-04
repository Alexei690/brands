document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ JS подключен");

  const toggleBtn = document.querySelector(".brands__toggle");
  const list = document.querySelector(".brands__list");
  const text = toggleBtn?.querySelector(".brands__text");
  const dotsContainer = document.querySelector(".brands__dots");

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      list.classList.toggle("show-all");
      toggleBtn.classList.toggle("expanded");

      if (list.classList.contains("show-all")) {
        text.textContent = "Скрыть";
      } else {
        text.textContent = "Показать всё";
      }
    });
  }

  if (window.innerWidth < 768) {
    const items = Array.from(list.querySelectorAll(".brands__item"));
    const dots = [];
    const TOTAL_DOTS = items.length;
    const GAP = 32; 

    dotsContainer.innerHTML = "";
    for (let i = 0; i < TOTAL_DOTS; i++) {
      const dot = document.createElement("span");
      if (i === 0) dot.classList.add("active");
      dotsContainer.appendChild(dot);
      dots.push(dot);
     
      dot.addEventListener("click", () => {
        const itemWidth = items[0].offsetWidth + GAP;
        list.scrollTo({
          left: i * itemWidth,
          behavior: "smooth",
        });
      });
    }

    const getIndex = () => {
      const itemWidth = items[0].offsetWidth + GAP;
      let idx = Math.round(list.scrollLeft / itemWidth);
      if (idx < 0) idx = 0;
      if (idx > TOTAL_DOTS - 1) idx = TOTAL_DOTS - 1;
      return idx;
    };
    
    const updateDots = () => {
      const idx = getIndex();
      dots.forEach(dot => dot.classList.remove("active"));
      if (dots[idx]) dots[idx].classList.add("active");
    };

    list.addEventListener("scroll", updateDots, { passive: true });
  }
});
