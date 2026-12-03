const ENDPOINT = "/api/contact";

export function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const submit = document.getElementById("submit");
  if (!form || !status || !submit) return;

  const setStatus = (message, kind = "") => {
    status.textContent = message;
    status.className = `form-status${kind ? ` is-${kind}` : ""}`;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus("Please fill in every field with a valid email.", "error");
      return;
    }

    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const message = String(data.get("message")).trim();

    submit.disabled = true;
    setStatus("Opening your email app...");

    try {
      const recipient = await fetchRecipient();
      const subject = `Portfolio message from ${name}`;
      const body = `${message}\n\nFrom: ${name}\nEmail: ${email}`;
      window.location.href =
        `mailto:${recipient}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;
      setStatus("Your email app should open with the message ready to send.", "success");
    } catch {
      setStatus("Sorry, that didn't work. You can reach me on LinkedIn instead.", "error");
    } finally {
      submit.disabled = false;
    }
  });
}

// The address lives in a server-side environment variable, so it never
// appears in the repository or in the page source.
async function fetchRecipient() {
  const response = await fetch(ENDPOINT, { method: "POST" });
  if (!response.ok) throw new Error(`Request failed with ${response.status}`);

  const { email } = await response.json();
  if (typeof email !== "string" || !email.includes("@")) {
    throw new Error("Invalid recipient");
  }
  return email;
}
