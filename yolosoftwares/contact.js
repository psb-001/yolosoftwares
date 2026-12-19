/* Contact form / front-end only.
   Set `ENDPOINT` to a form backend (Formspree, a serverless function…) and the
   POST below will send it there. Until then it opens the visitor's mail app. */

const ENDPOINT = ""; // e.g. "https://api.example.com/contact"
const MAILTO = "hello@yolosoftwares.com";

const form = document.getElementById("contact-form");
const status = document.getElementById("contact-status");

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

function setStatus(message) {
  status.textContent = message;
}

function markInvalid(field, invalid) {
  if (invalid) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
}

form?.addEventListener("input", (event) => markInvalid(event.target, false));

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form));
  const name = form.elements.name;
  const email = form.elements.email;
  const message = form.elements.message;

  const checks = [
    [name, !data.name.trim()],
    [email, !isValidEmail(data.email)],
    [message, !data.message.trim()],
  ];
  checks.forEach(([field, bad]) => markInvalid(field, bad));

  const firstBad = checks.find(([, bad]) => bad);
  if (firstBad) {
    setStatus("a name, a valid e-mail and the idea, please.");
    firstBad[0].focus();
    return;
  }

  if (!ENDPOINT) {
    const subject = encodeURIComponent(`New ${data.kind} - ${data.name.trim()}`);
    const body = encodeURIComponent(`${data.message.trim()}\n\n${data.name.trim()} / ${data.email.trim()}`);
    window.location.href = `mailto:${MAILTO}?subject=${subject}&body=${body}`;
    setStatus("opening your mail app. talk soon.");
    return;
  }

  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  setStatus("sending…");

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) throw new Error(`Request failed: ${response.status}`);

    form.reset();
    setStatus("got it. we'll reply within a day.");
  } catch (error) {
    console.error(error);
    setStatus("something went wrong. please try again.");
  } finally {
    button.disabled = false;
  }
});
