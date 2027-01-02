import "./style.css";

// ============================================================
// 1. SCROLL-MORPHING GLASS HEADER + ACTIVE LINK HIGHLIGHT
// ============================================================
const header = document.getElementById("site-header");
const navLinks = document.querySelectorAll(
  '#site-header nav a[href^="#"]',
);
const trackedSections = [...document.querySelectorAll("section[id]")];

if (header) {
  const updateHeader = () => {
    header.classList.toggle("glass-header", window.scrollY > 12);
  };

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
}

// Highlight active nav link while scrolling
if (trackedSections.length && navLinks.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle(
            "is-active",
            link.getAttribute("href") === id,
          );
        });
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
  );

  trackedSections.forEach((section) => observer.observe(section));
}

// Exact smooth-scroll offset for floating navbar
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;

    if (href === "#top") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    const headerOffset = 88; // floating pill height + top gap + breathing room
    const top =
      target.getBoundingClientRect().top +
      window.scrollY -
      headerOffset;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

// ============================================================
// 2. MOBILE MENU
// ============================================================
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    const opening = mobileMenu.classList.contains("hidden");
    mobileMenu.classList.toggle("hidden");
    header?.classList.toggle("menu-open", opening);
    menuBtn.setAttribute("aria-expanded", String(opening));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      header?.classList.remove("menu-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// ============================================================
// 3. LIVE INVOICE BUILDER
// ============================================================
const formatNaira = (amount) => {
  const safe = Number.isFinite(amount) ? amount : 0;
  return (
    "₦" +
    safe.toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
};

const bizNameInput = document.getElementById("biz-name");
const clientNameInput = document.getElementById("client-name");
const bankNameSelect = document.getElementById("bank-name");
const accountNumberInput = document.getElementById("account-number");
const vatToggle = document.getElementById("vat-toggle");
const lineItemsList = document.getElementById("line-items-list");
const addItemBtn = document.getElementById("add-item-btn");

const previewBizName = document.getElementById("preview-biz-name");
const previewClientName = document.getElementById(
  "preview-client-name",
);
const previewItems = document.getElementById("preview-items");
const previewSubtotal = document.getElementById("preview-subtotal");
const previewVat = document.getElementById("preview-vat");
const previewTotal = document.getElementById("preview-total");
const previewBankDetails = document.getElementById(
  "preview-bank-details",
);
const whatsappSendBtn = document.getElementById("whatsapp-send-btn");
const copyDetailsBtn = document.getElementById("copy-details-btn");
const downloadPdfBtn = document.getElementById("download-pdf-btn");
let latestInvoiceMessage = "";

function createTrashSvg() {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "size-4");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const path = document.createElementNS(svgNS, "path");
  path.setAttribute(
    "d",
    "M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0",
  );
  svg.appendChild(path);
  return svg;
}

function createItemRow(description = "", amount = 0) {
  const row = document.createElement("div");
  row.className = "line-item-row flex items-center gap-2";

  const descInput = document.createElement("input");
  descInput.type = "text";
  descInput.value = description;
  descInput.placeholder = "Item description";
  descInput.setAttribute("aria-label", "Item description");
  descInput.className =
    "item-desc w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-600";

  const amountInput = document.createElement("input");
  amountInput.type = "number";
  amountInput.value = String(Number(amount));
  amountInput.min = "0";
  amountInput.step = "500";
  amountInput.setAttribute("aria-label", "Item amount");
  amountInput.className =
    "item-amount w-28 rounded-lg border border-slate-200 px-3 py-2 text-right text-xs font-medium tabular-nums text-slate-800 outline-none focus:border-blue-600 sm:w-32";

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className =
    "remove-item-btn grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-rose-600";
  removeBtn.setAttribute("aria-label", "Remove item");
  removeBtn.appendChild(createTrashSvg());

  row.append(descInput, amountInput, removeBtn);
  return row;
}

function getLineItems() {
  const rows = lineItemsList.querySelectorAll(".line-item-row");
  const items = [];

  rows.forEach((row) => {
    const desc = row.querySelector(".item-desc")?.value.trim() || "";
    const amount = Number(
      row.querySelector(".item-amount")?.value || 0,
    );
    items.push({
      desc,
      amount: Number.isFinite(amount) ? amount : 0,
    });
  });

  return items;
}

function updateInvoicePreview() {
  const bizName = bizNameInput.value.trim() || "Your Business Name";
  const clientName = clientNameInput.value.trim() || "Client Name";
  const bankName = bankNameSelect.value;
  const accountNo = accountNumberInput.value.trim() || "0000000000";

  previewBizName.textContent = bizName;
  previewClientName.textContent = clientName;
  previewBankDetails.textContent = `${bankName} · ${accountNo}`;

  const items = getLineItems();
  previewItems.replaceChildren();

  let subtotal = 0;

  items.forEach(({ desc, amount }) => {
    subtotal += amount;

    const row = document.createElement("div");
    row.className = "flex items-center justify-between gap-4";

    const label = document.createElement("span");
    label.className = "text-slate-600";
    label.textContent = desc || "Untitled item";

    const price = document.createElement("span");
    price.className =
      "shrink-0 font-medium tabular-nums text-slate-900";
    price.textContent = formatNaira(amount);

    row.append(label, price);
    previewItems.appendChild(row);
  });

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "text-xs text-slate-400";
    empty.textContent = "No line items added yet.";
    previewItems.appendChild(empty);
  }

  const vatAmount = vatToggle.checked ? subtotal * 0.075 : 0;
  const total = subtotal + vatAmount;

  previewSubtotal.textContent = formatNaira(subtotal);
  previewVat.textContent = formatNaira(vatAmount);
  previewTotal.textContent = formatNaira(total);

  const itemSummary = items
    .map(
      ({ desc, amount }) =>
        `${desc || "Item"}: ${formatNaira(amount)}`,
    )
    .join(", ");

  const message = `Hello ${clientName}, here is invoice INV-0104 from ${bizName}. ${itemSummary ? itemSummary + ". " : ""}Total Due: ${formatNaira(total)}. Pay via Bank Transfer: ${bankName} ${accountNo}.`;
  latestInvoiceMessage = message;

  whatsappSendBtn.href = `https://wa.me/2349059754416?text=${encodeURIComponent(message)}`;
}

function seedDefaultItems() {
  lineItemsList.replaceChildren();
  const defaults = [
    ["Brand Identity Guidelines", 120000],
    ["Logo & Mark Variations", 55000],
    ["Print-Ready Stationery", 40000],
  ];

  defaults.forEach(([desc, amount]) => {
    lineItemsList.appendChild(createItemRow(desc, amount));
  });
}

if (lineItemsList) {
  seedDefaultItems();

  [
    bizNameInput,
    clientNameInput,
    bankNameSelect,
    accountNumberInput,
  ].forEach((el) => {
    if (!el) return;
    el.addEventListener("input", updateInvoicePreview);
    el.addEventListener("change", updateInvoicePreview);
  });

  if (vatToggle) {
    vatToggle.addEventListener("change", updateInvoicePreview);
  }

  lineItemsList.addEventListener("input", updateInvoicePreview);

  lineItemsList.addEventListener("click", (event) => {
    const removeBtn = event.target.closest(".remove-item-btn");
    if (!removeBtn) return;
    const row = removeBtn.closest(".line-item-row");
    if (row) {
      row.remove();
      updateInvoicePreview();
    }
  });

  if (addItemBtn) {
    addItemBtn.addEventListener("click", () => {
      const row = createItemRow("", 0);
      lineItemsList.appendChild(row);
      row.querySelector(".item-desc")?.focus();
      updateInvoicePreview();
    });
  }

  updateInvoicePreview();

  if (copyDetailsBtn) {
    copyDetailsBtn.addEventListener("click", async () => {
      const label = copyDetailsBtn.querySelector("span");
      try {
        await navigator.clipboard.writeText(latestInvoiceMessage);
        if (label) label.textContent = "Copied ✓";
        copyDetailsBtn.classList.add(
          "border-emerald-200",
          "bg-emerald-50",
          "text-emerald-700",
        );

        setTimeout(() => {
          if (label) label.textContent = "Copy details";
          copyDetailsBtn.classList.remove(
            "border-emerald-200",
            "bg-emerald-50",
            "text-emerald-700",
          );
        }, 2000);
      } catch {
        if (label) label.textContent = "Copy failed";
      }
    });
  }

  if (downloadPdfBtn) {
    downloadPdfBtn.addEventListener("click", () => {
      window.print();
    });
  }
}

// ============================================================
// 4. PRICING MONTHLY / YEARLY TOGGLE
// ============================================================
const monthlyBtn = document.getElementById("billing-monthly");
const yearlyBtn = document.getElementById("billing-yearly");
const proPrice = document.getElementById("pro-price");
const bizPrice = document.getElementById("biz-price");
const proSub = document.getElementById("pro-sub");
const bizSub = document.getElementById("biz-sub");

function setBillingPeriod(period) {
  const isYearly = period === "yearly";

  if (isYearly) {
    proPrice.textContent = "₦3,600";
    bizPrice.textContent = "₦9,600";
    proSub.textContent = "Billed yearly · save 20%";
    bizSub.textContent = "Billed yearly · save 20%";

    yearlyBtn.classList.add("bg-[#0F172A]", "text-white");
    yearlyBtn.classList.remove("text-slate-600");
    monthlyBtn.classList.remove("bg-[#0F172A]", "text-white");
    monthlyBtn.classList.add("text-slate-600");
    yearlyBtn.setAttribute("aria-pressed", "true");
    monthlyBtn.setAttribute("aria-pressed", "false");
  } else {
    proPrice.textContent = "₦4,500";
    bizPrice.textContent = "₦12,000";
    proSub.textContent = "Billed monthly · cancel anytime";
    bizSub.textContent = "Billed monthly · cancel anytime";

    monthlyBtn.classList.add("bg-[#0F172A]", "text-white");
    monthlyBtn.classList.remove("text-slate-600");
    yearlyBtn.classList.remove("bg-[#0F172A]", "text-white");
    yearlyBtn.classList.add("text-slate-600");
    monthlyBtn.setAttribute("aria-pressed", "true");
    yearlyBtn.setAttribute("aria-pressed", "false");
  }
}

if (monthlyBtn && yearlyBtn) {
  monthlyBtn.addEventListener("click", () =>
    setBillingPeriod("monthly"),
  );
  yearlyBtn.addEventListener("click", () =>
    setBillingPeriod("yearly"),
  );
}

// ============================================================
// 5. FAQ FILTERS + ACCORDION
// ============================================================
const faqFilterBtns = document.querySelectorAll(".faq-filter-btn");
const faqItems = document.querySelectorAll(".faq-item");

faqFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    faqFilterBtns.forEach((b) => {
      b.classList.remove("is-active", "bg-[#0F172A]", "text-white");
      b.classList.add(
        "border",
        "border-slate-200",
        "bg-white",
        "text-slate-600",
      );
      b.setAttribute("aria-pressed", "false");
    });

    btn.classList.add("is-active", "bg-[#0F172A]", "text-white");
    btn.classList.remove(
      "border",
      "border-slate-200",
      "bg-white",
      "text-slate-600",
    );
    btn.setAttribute("aria-pressed", "true");

    const category = btn.dataset.category;

    faqItems.forEach((item) => {
      const matches =
        category === "all" || item.dataset.category === category;
      item.classList.toggle("is-hidden", !matches);
    });
  });
});

faqItems.forEach((item) => {
  const toggle = item.querySelector(".faq-toggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    faqItems.forEach((other) => {
      other.classList.remove("is-open");
      const otherToggle = other.querySelector(".faq-toggle");
      if (otherToggle)
        otherToggle.setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      item.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
    }
  });
});

// ============================================================
// 6. NEWSLETTER FORM
// ============================================================
const newsletterForm = document.getElementById("newsletter-form");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = newsletterForm.querySelector('input[type="email"]');
    const btn = newsletterForm.querySelector('button[type="submit"]');
    if (!input || !btn) return;

    btn.textContent = "Subscribed ✓";
    btn.classList.add("bg-emerald-600");
    btn.classList.remove("bg-blue-600", "hover:bg-blue-500");
    input.value = "";
    input.placeholder = "You are on the list!";
  });
}



// ============================================================
// 7. AUTH MODAL (SIGN IN / CREATE ACCOUNT)
// ============================================================
const authModal = document.getElementById("auth-modal");
const authCloseBtn = document.getElementById("auth-close-btn");
const authTriggers = document.querySelectorAll("[data-auth-open]");
const tabSignin = document.getElementById("tab-signin");
const tabSignup = document.getElementById("tab-signup");
const authTitle = document.getElementById("auth-modal-title");
const authSub = document.getElementById("auth-modal-sub");
const authNameGroup = document.getElementById("auth-name-group");
const authSubmitBtn = document.getElementById("auth-submit-btn");
const authForm = document.getElementById("auth-form");
const authFeedback = document.getElementById("auth-feedback");

let authMode = "signin";

function setAuthMode(mode) {
  authMode = mode;
  const isSignup = mode === "signup";

  if (authFeedback) authFeedback.classList.add("hidden");

  if (isSignup) {
    authTitle.textContent = "Create your account";
    authSub.textContent = "Start sending clean Naira invoices in seconds.";
    authSubmitBtn.textContent = "Create account";
    authNameGroup.classList.remove("hidden");

    tabSignup.classList.add("bg-white", "text-slate-900", "shadow-xs");
    tabSignup.classList.remove("text-slate-500");
    tabSignin.classList.remove("bg-white", "text-slate-900", "shadow-xs");
    tabSignin.classList.add("text-slate-500");
  } else {
    authTitle.textContent = "Welcome back";
    authSub.textContent = "Sign in to access your saved invoices and clients.";
    authSubmitBtn.textContent = "Sign in";
    authNameGroup.classList.add("hidden");

    tabSignin.classList.add("bg-white", "text-slate-900", "shadow-xs");
    tabSignin.classList.remove("text-slate-500");
    tabSignup.classList.remove("bg-white", "text-slate-900", "shadow-xs");
    tabSignup.classList.add("text-slate-500");
  }
}

function openAuthModal(mode = "signin") {
  if (!authModal) return;
  setAuthMode(mode);
  authModal.classList.remove("hidden");
  authModal.classList.add("flex");
  document.body.classList.add("overflow-hidden");
}

function closeAuthModal() {
  if (!authModal) return;
  authModal.classList.add("hidden");
  authModal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
}

if (authModal) {
  authTriggers.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      openAuthModal(btn.dataset.authOpen || "signin");
    });
  });

  tabSignin?.addEventListener("click", () => setAuthMode("signin"));
  tabSignup?.addEventListener("click", () => setAuthMode("signup"));
  authCloseBtn?.addEventListener("click", closeAuthModal);

  authModal.addEventListener("click", (event) => {
    if (event.target === authModal) closeAuthModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !authModal.classList.contains("hidden")) {
      closeAuthModal();
    }
  });

  authForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("auth-email")?.value.trim();

    if (authFeedback) {
      authFeedback.textContent =
        authMode === "signup"
          ? `Account created for ${email}! Check your inbox to confirm.`
          : `Welcome back! Signed in as ${email}.`;
      authFeedback.classList.remove("hidden");
    }

    authForm.reset();
  });
}
