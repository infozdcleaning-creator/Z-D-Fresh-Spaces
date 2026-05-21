const businessEmail = "hello@freshstartcleaning.example";

const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const quoteForm = document.querySelector("#quoteForm");
if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(quoteForm);
    const message = [
      "Hi Fresh Start Cleaning Co.,",
      "",
      "I would like a cleaning quote.",
      "",
      `Name: ${data.get("name")}`,
      `Contact: ${data.get("contact")}`,
      `Service: ${data.get("service")}`,
      `Notes: ${data.get("notes") || "None provided"}`,
    ].join("\n");

    const subject = encodeURIComponent("Cleaning quote request");
    const body = encodeURIComponent(message);
    const status = document.querySelector("#formStatus");

    if (status) {
      status.textContent = "Opening your email app with the quote request.";
    }

    window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`;
  });
}

const qrForm = document.querySelector("#qrForm");
if (qrForm) {
  qrForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(qrForm);
    const url = String(data.get("url") || "").trim();
    const qrImage = document.querySelector("#qrImage");
    const qrDownload = document.querySelector("#qrDownload");
    const qrStatus = document.querySelector("#qrStatus");

    if (!url || !/^https?:\/\//i.test(url)) {
      if (qrStatus) {
        qrStatus.textContent = "Enter a full URL that starts with http:// or https://.";
      }
      return;
    }

    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=900x900&margin=18&data=${encodeURIComponent(url)}`;

    if (qrImage) {
      qrImage.src = qrUrl;
      qrImage.alt = `QR code for ${url}`;
      qrImage.hidden = false;
    }

    if (qrDownload) {
      qrDownload.href = qrUrl;
      qrDownload.hidden = false;
    }

    if (qrStatus) {
      qrStatus.textContent = "Your QR code is ready to preview and download.";
    }
  });
}
