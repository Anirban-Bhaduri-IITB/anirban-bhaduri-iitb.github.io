const certifications = document.getElementById("certifications");
const picker = document.getElementById("cert-group-picker");
const groupButtons = Array.from(picker.querySelectorAll("button"));
const groups = Array.from(certifications.querySelectorAll(".cert-group"));

function showCredentialGroup(button, animate) {
  const groupId = button.getAttribute("aria-controls");
  for (const item of groupButtons) item.setAttribute("aria-pressed", String(item === button));
  for (const group of groups) {
    const active = group.id === groupId;
    group.hidden = !active;
    group.classList.toggle("revealing", active && animate);
  }
}

for (const button of groupButtons) {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") !== "true") showCredentialGroup(button, true);
  });
}
showCredentialGroup(groupButtons[0], false);
picker.hidden = false;

const previewDialog = document.getElementById("cert-preview");
const previewTitle = document.getElementById("cert-preview-title");
const previewImage = document.getElementById("cert-preview-image");
const previewDownload = document.getElementById("cert-preview-download");
let previewTrigger;

if (typeof previewDialog.showModal === "function") {
  certifications.addEventListener("click", event => {
    const link = event.target.closest("a[data-cert-preview]");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    previewTrigger = link;
    previewDialog.classList.toggle("showing-badge", link.classList.contains("cert-badge"));
    previewTitle.textContent = link.dataset.previewTitle;
    previewImage.src = link.dataset.certPreview;
    previewImage.alt = link.dataset.previewTitle;
    previewDownload.href = link.dataset.certificate;
    previewDialog.showModal();
  });

  previewDialog.addEventListener("click", event => {
    if (event.target === previewDialog) previewDialog.close();
  });
  previewDialog.addEventListener("close", () => {
    previewImage.removeAttribute("src");
    if (previewTrigger) previewTrigger.focus();
  });
}
