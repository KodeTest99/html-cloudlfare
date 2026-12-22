const copyButton = document.getElementById("copy-link");
const copyStatus = document.getElementById("copy-status");

if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      copyStatus.textContent = "Page link copied.";
      copyButton.textContent = "Link copied";
      copyButton.disabled = true;
    } catch {
      copyStatus.textContent = "Copy isn’t available here. Copy the address from your browser.";
    }
  });
}
