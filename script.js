// Set the business WhatsApp number before publishing.
const businessConfig = {
  whatsappNumber: "+97431281782"
};

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const requestForm = document.querySelector("#request-form");
const formStatus = document.querySelector("#form-status");
const serviceType = document.querySelector("#service-type");
const transactionModal = document.querySelector("#transaction-modal");
const transactionOptions = document.querySelector("#transaction-options");
const offersModal = document.querySelector("#offers-modal");
const offersToggle = document.querySelector("#offers-toggle");
const contactModal = document.querySelector("#contact-modal");

function closeContactModal() {
  if (!contactModal) return;
  contactModal.hidden = true;
  document.body.style.overflow = "";
}

function openContactModal() {
  if (!contactModal) return;
  contactModal.hidden = false;
  document.body.style.overflow = "hidden";
  contactModal.querySelector(".contact-modal-close")?.focus();
}

document.querySelectorAll("[data-contact]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openContactModal();
  });
});

contactModal?.querySelectorAll("[data-close-contact]").forEach((element) => {
  element.addEventListener("click", closeContactModal);
});

function closeOffersModal() {
  if (!offersModal) return;
  offersModal.hidden = true;
  document.body.style.overflow = "";
}

function openOffersModal() {
  if (!offersModal) return;
  offersModal.hidden = false;
  document.body.style.overflow = "hidden";
  offersModal.querySelector(".offers-close")?.focus();
}

offersToggle?.addEventListener("click", openOffersModal);
offersModal?.querySelectorAll("[data-close-offers]").forEach((element) => {
  element.addEventListener("click", closeOffersModal);
});
offersModal?.querySelectorAll(".offer-button").forEach((link) => {
  link.addEventListener("click", closeOffersModal);
});

const transactionTypes = [
  "تأشيرة قطر",
  "تأشيرة تايلاند",
  "تذكرة طيران",
  "حجز فنادق",
  "فتح حساب بنكي للشركات",
  "فتح حساب بنكي للأفراد",
  "تأسيس شركة",
  "تأسيس مؤسسة",
  "خدمات الضرائب",
  "التسجيل الضريبي",
  "استقطاع الضريبة",
  "تقديم الإقرارات الضريبية",
  "عقد شهري للشركات",
  "عقد سنوي للشركات",
  "عقد للمؤسسات والمحلات",
  "عقد للأفراد",
  "تعبئة نموذج",
  "حجز موعد",
  "متابعة إجراء أو طلب",
  "استفسار آخر"
];

function closeTransactionModal() {
  if (!transactionModal) return;
  transactionModal.hidden = true;
  document.body.style.overflow = "";
}

function openTransactionModal(category) {
  if (!transactionModal || !transactionOptions) return;
  transactionOptions.innerHTML = transactionTypes.map((transaction, index) =>
    `<button type="button" class="transaction-option" data-transaction="${transaction}" data-category="${category}"><span>${String(index + 1).padStart(2, "0")}</span>${transaction}</button>`
  ).join("");
  transactionModal.hidden = false;
  document.body.style.overflow = "hidden";
  transactionOptions.querySelector("button")?.focus();
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = new Date().getFullYear();

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "فتح القائمة" : "إغلاق القائمة");
    mainNav.classList.toggle("is-open", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "فتح القائمة");
      mainNav.classList.remove("is-open");
    });
  });
}

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    if (serviceType) {
      serviceType.value = link.dataset.service;
    }
    const detailsField = document.querySelector("#request-details");
    if (detailsField && link.dataset.details) {
      detailsField.value = link.dataset.details;
    }
  });
});

document.querySelectorAll("[data-picker]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openTransactionModal(link.dataset.picker);
  });
});

if (transactionModal) {
  transactionModal.querySelectorAll("[data-close-modal]").forEach((element) => {
    element.addEventListener("click", closeTransactionModal);
  });

  transactionModal.addEventListener("click", (event) => {
    const option = event.target.closest("[data-transaction]");
    if (!option) return;

    const category = option.dataset.category;
    const transaction = option.dataset.transaction;
    if (serviceType) serviceType.value = category;
    const detailsField = document.querySelector("#request-details");
    if (detailsField) detailsField.value = `نوع المعاملة المطلوبة: ${transaction}`;
    closeTransactionModal();
    const message = [
      "طلب خدمة جديد - المندوب الصغير لتخليص المعاملات",
      `نوع الخدمة: ${category}`,
      `نوع المعاملة المطلوبة: ${transaction}`
    ].join("\n");
    window.location.assign(`https://wa.me/${cleanWhatsAppNumber}?text=${encodeURIComponent(message)}`);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!transactionModal.hidden) closeTransactionModal();
      if (offersModal && !offersModal.hidden) closeOffersModal();
      if (contactModal && !contactModal.hidden) closeContactModal();
    }
  });
}

const cleanWhatsAppNumber = businessConfig.whatsappNumber.replace(/\D/g, "");
if (requestForm && formStatus) {
  requestForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.classList.remove("success");

    if (!requestForm.checkValidity()) {
      requestForm.reportValidity();
      return;
    }

    if (!cleanWhatsAppNumber) {
      formStatus.textContent = "لم يتم إعداد رقم واتساب للنشاط بعد. أضف الرقم الدولي في إعدادات الموقع ثم أعد المحاولة.";
      return;
    }

    const formData = new FormData(requestForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const details = String(formData.get("details") || "").trim();
    const message = [
      "طلب خدمة جديد - المندوب الصغير لتخليص المعاملات",
      `الاسم: ${name}`,
      `رقم التواصل: ${phone}`,
      `نوع الخدمة: ${service}`,
      details ? `تفاصيل الطلب: ${details}` : ""
    ].filter(Boolean).join("\n");

    const whatsappUrl = `https://wa.me/${cleanWhatsAppNumber}?text=${encodeURIComponent(message)}`;
    formStatus.classList.add("success");
    formStatus.replaceChildren();

    formStatus.append(document.createTextNode("راجع الرسالة وأرسلها لتأكيد طلبك."));
    formStatus.append(document.createElement("br"));

    const fallbackLink = document.createElement("a");
    fallbackLink.className = "whatsapp-send-link";
    fallbackLink.href = whatsappUrl;
    fallbackLink.target = "_blank";
    fallbackLink.rel = "noopener noreferrer";
    fallbackLink.textContent = "فتح واتساب وإرسال الطلب";
    formStatus.append(fallbackLink);

    window.location.assign(whatsappUrl);
  });
}
