document.addEventListener("DOMContentLoaded", () => {
  // 1. قائمة الجوال
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // 2. زر تبديل اللغة (عربي / إنجليزي)
  const langToggle = document.getElementById("langToggle");
  let currentLang = "ar";

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      currentLang = currentLang === "ar" ? "en" : "ar";
      document.documentElement.lang = currentLang;
      document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
      langToggle.textContent = currentLang === "ar" ? "EN" : "عربي";

      // ترجمة كل العناصر التي تحمل data-ar و data-en
      document.querySelectorAll("[data-ar][data-en]").forEach((el) => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
      });
    });
  }

  // 3. أزرار تصفية المشاريع
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      projectCards.forEach((card) => {
        if (filter === "all" || card.getAttribute("data-category") === filter) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 4. إرسال نموذج التواصل
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      formFeedback.textContent =
        currentLang === "ar"
          ? `شكراً لك يا ${name}، تم استلام طلبك بنجاح وسيتواصل معك فريق اتحاد مدارك قريباً.`
          : `Thank you ${name}, your inquiry has been received. Our team will contact you shortly.`;
      contactForm.reset();
    });
  }
});
.proj-img {
  width: 100%;
  height: 190px;
  object-fit: cover;
  display: block;
  margin-bottom: 14px;
  border-bottom: 2px solid #B8924A;
}
