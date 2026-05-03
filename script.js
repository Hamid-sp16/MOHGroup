const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const copyButton = document.querySelector(".copy-button");
const copyStatus = document.querySelector(".copy-status");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    const text = copyButton.dataset.copy;

    try {
      await navigator.clipboard.writeText(text);
      copyStatus.textContent = "Contact details copied.";
    } catch {
      copyStatus.textContent = text;
    }

    window.setTimeout(() => {
      copyStatus.textContent = "";
    }, 3000);
  });
}
