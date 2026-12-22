document.querySelectorAll("[data-copy-email]").forEach((btn) => {
  const label = btn.querySelector(".copy-label");
  const original = label ? label.textContent : "";
  btn.addEventListener("click", async () => {
    const email = btn.getAttribute("data-copy-email");
    try {
      await navigator.clipboard.writeText(email);
      if (label) {
        label.textContent = "Copied";
        setTimeout(() => {
          label.textContent = original;
        }, 2000);
      }
    } catch {
      window.location.href = "mailto:" + email;
    }
  });
});
