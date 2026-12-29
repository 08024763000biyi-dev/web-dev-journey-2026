import "./style.css";

// Sticky header contrast on scroll
const header = document.getElementById("site-header");

if (header) {
  const onScroll = () => {
    header.classList.toggle("header-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// Mobile menu
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("hidden") === false;
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// ============ Instant Estimate ============
const formatNaira = (amount) =>
  "₦" + Math.round(amount).toLocaleString("en-US");

const sizeButtons = document.querySelectorAll("[data-size]");
const typeButtons = document.querySelectorAll("[data-type]");
const addonButtons = document.querySelectorAll("[data-addon]");

const estimateSizeLabel = document.getElementById(
  "estimate-size-label",
);
const estimateSizePrice = document.getElementById(
  "estimate-size-price",
);
const estimateTypeLabel = document.getElementById(
  "estimate-type-label",
);
const estimateTypePrice = document.getElementById(
  "estimate-type-price",
);
const addonsRow = document.getElementById("addons-row");
const estimateAddonsPrice = document.getElementById(
  "estimate-addons-price",
);
const estimateTotal = document.getElementById("estimate-total");
const whatsappEstimate = document.getElementById("whatsapp-estimate");

let selectedSizeButton = document.querySelector(
  "[data-size].is-selected",
);
let selectedTypeButton = document.querySelector(
  "[data-type].is-selected",
);
const selectedAddonButtons = new Set();

function updateEstimate() {
  if (!selectedSizeButton || !selectedTypeButton) return;

  const sizePrice = Number(selectedSizeButton.dataset.price);
  const sizeLabel = selectedSizeButton.dataset.label;

  const multiplier = Number(selectedTypeButton.dataset.multiplier);
  const typeLabel = selectedTypeButton.dataset.label;

  const baseTotal = Math.round(sizePrice * multiplier);
  const typeExtra = baseTotal - sizePrice;

  let addonsTotal = 0;
  const addonLabels = [];

  selectedAddonButtons.forEach((button) => {
    addonsTotal += Number(button.dataset.price);
    addonLabels.push(button.dataset.label);
  });

  const total = baseTotal + addonsTotal;

  // Panel summary
  estimateSizeLabel.textContent = sizeLabel;
  estimateSizePrice.textContent = formatNaira(sizePrice);

  estimateTypeLabel.textContent = typeLabel;
  estimateTypePrice.textContent =
    typeExtra > 0 ? `+${formatNaira(typeExtra)}` : "Included";

  if (addonsTotal > 0) {
    addonsRow.classList.remove("hidden");
    addonsRow.classList.add("flex");
    estimateAddonsPrice.textContent = `+${formatNaira(addonsTotal)}`;
  } else {
    addonsRow.classList.add("hidden");
    addonsRow.classList.remove("flex");
  }

  estimateTotal.textContent = formatNaira(total);

  // Dynamic WhatsApp message
  const addonsText = addonLabels.length
    ? ` Add-ons: ${addonLabels.join(", ")}.`
    : "";
  const message = `Hello CleanSpace Lagos, I'd like to book a cleaning. My estimate is ${formatNaira(total)} for a ${sizeLabel} (${typeLabel}).${addonsText}`;

  if (whatsappEstimate) {
    whatsappEstimate.href = `https://wa.me/2349059764416?text=${encodeURIComponent(message)}`;
  }
}

sizeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    sizeButtons.forEach((btn) => {
      btn.classList.remove("is-selected");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-selected");
    button.setAttribute("aria-pressed", "true");
    selectedSizeButton = button;
    updateEstimate();
  });
});

typeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    typeButtons.forEach((btn) => {
      btn.classList.remove("is-selected");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-selected");
    button.setAttribute("aria-pressed", "true");
    selectedTypeButton = button;
    updateEstimate();
  });
});

addonButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isSelected = button.classList.toggle("is-selected");
    button.setAttribute("aria-pressed", String(isSelected));

    if (isSelected) {
      selectedAddonButtons.add(button);
    } else {
      selectedAddonButtons.delete(button);
    }

    updateEstimate();
  });
});

updateEstimate();

// ============ Work Gallery Filters ============
const filterButtons = document.querySelectorAll(".filter-btn");
const workItems = document.querySelectorAll(".work-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");

    const filter = button.dataset.filter;

    workItems.forEach((item) => {
      const matches =
        filter === "all" || item.dataset.category === filter;
      item.classList.toggle("is-hidden", !matches);
    });
  });
});

// ============ FAQ Accordion ============
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const toggle = item.querySelector(".faq-toggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const isCurrentlyOpen = item.classList.contains("is-open");

    faqItems.forEach((otherItem) => {
      otherItem.classList.remove("is-open");
      const otherToggle = otherItem.querySelector(".faq-toggle");
      if (otherToggle)
        otherToggle.setAttribute("aria-expanded", "false");
    });

    if (!isCurrentlyOpen) {
      item.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
    }
  });
});
