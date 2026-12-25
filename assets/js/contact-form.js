// Checks the contact form and sends it without leaving the page.
// Without JavaScript, the browser's own checks and a normal submit still work.
(() => {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const button = form.querySelector("button[type=submit]");
  const { name, email, message, phone, country_code: country } = form.elements;
  const connected = form.hasAttribute("action");

  function phoneError() {
    const value = phone.value.trim();
    if (!value) return "";
    if (!/^\+?[\d\s().\-]+$/.test(value)) {
      return "Use only digits, spaces, brackets, dots and hyphens in the phone number.";
    }
    const digits = value.replace(/\D/g, "");
    const international = value.startsWith("+");
    // International numbers have at most 15 digits, including the country code.
    const total = digits.length + (international ? 0 : country.value.length - 1);
    if (digits.length < 4 || total > 15) return "Check the length of the phone number.";
    return "";
  }

  const checks = [
    [name, () => (name.value.trim() ? "" : "Enter your name.")],
    [email, () => {
      if (!email.value.trim()) return "Enter your email address.";
      return email.validity.valid ? "" : "Enter an email address like name@example.com.";
    }],
    [phone, phoneError],
    [message, () => (message.value.trim() ? "" : "Enter a message.")],
  ];

  function showError(field, text) {
    const id = `${field.id}-error`;
    let note = document.getElementById(id);
    if (!text) {
      note?.remove();
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
      return;
    }
    if (!note) {
      note = document.createElement("span");
      note.id = id;
      note.className = "field-error";
      field.closest(".field").append(note);
    }
    note.textContent = text;
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", id);
  }

  function showStatus(text, kind) {
    status.textContent = text;
    status.className = `form-status ${kind}`;
  }

  // Clear an error as soon as it is fixed.
  form.addEventListener("input", () => {
    for (const [field, check] of checks) {
      if (field.hasAttribute("aria-invalid")) showError(field, check());
    }
  });

  form.noValidate = true;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showStatus("", "");

    let firstInvalid;
    for (const [field, check] of checks) {
      const text = check();
      showError(field, text);
      if (text) firstInvalid ??= field;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    if (!connected) {
      showStatus("The form is filled in correctly, but it isn’t connected yet. Nothing was sent.", "bad");
      return;
    }

    const data = new FormData(form);
    if (!phone.value.trim() || phone.value.trim().startsWith("+")) data.delete("country_code");

    button.disabled = true;
    showStatus("Sending…", "");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      showStatus("Thank you. Your message has been sent.", "good");
    } catch {
      showStatus("Your message could not be sent. Please try again in a few minutes.", "bad");
    } finally {
      button.disabled = false;
    }
  });
})();
