document.addEventListener("DOMContentLoaded", () => {
  // 모바일 내비게이션 토글
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 관할 구역 검색 및 필터
  const zoneSearch = document.getElementById("zoneSearch");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const zoneCards = document.querySelectorAll(".zone-card");
  const zoneNoResult = document.getElementById("zoneNoResult");
  let activeCategory = "all";

  function filterZones() {
    const query = (zoneSearch?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    zoneCards.forEach((card) => {
      const category = card.dataset.category || "";
      const keywords = (card.dataset.keywords || "").toLowerCase();
      const text = card.textContent.toLowerCase();

      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesQuery = !query || keywords.includes(query) || text.includes(query);

      if (matchesCategory && matchesQuery) {
        card.classList.remove("hidden");
        visibleCount += 1;
      } else {
        card.classList.add("hidden");
      }
    });

    if (zoneNoResult) {
      zoneNoResult.classList.toggle("hidden", visibleCount > 0);
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.filter || "all";
      filterZones();
    });
  });

  if (zoneSearch) {
    zoneSearch.addEventListener("input", filterZones);
  }

  // FAQ 아코디언
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // 빠른 링크에서 특정 FAQ 열기
  document.querySelectorAll("[data-faq-target]").forEach((link) => {
    link.addEventListener("click", () => {
      const idx = Number(link.getAttribute("data-faq-target"));
      const targetItem = faqItems[idx];
      if (targetItem) {
        targetItem.classList.add("open");
        const btn = targetItem.querySelector(".faq-question");
        if (btn) btn.setAttribute("aria-expanded", "true");
      }
    });
  });
});
