// Talks to the SUSSS backend (see /backend). Change API_BASE if you
// deploy the API on a different host than the one serving these pages.
const API_BASE = window.location.port === "4000"
  ? ""
  : "http://localhost:4000";

async function susssPost(path, data) {
  const res = await fetch(`${API_BASE}/api/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || "Something went wrong. Please try again.");
  return body;
}

async function susssGet(path) {
  const res = await fetch(`${API_BASE}/api/${path}`);
  if (!res.ok) throw new Error("Could not load data.");
  return res.json();
}

function susssBindForm(formId, endpoint, msgId, extraFields = {}) {
  const form = document.getElementById(formId);
  const msg = document.getElementById(msgId);
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector("[type=submit]");
    const original = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    msg.style.display = "none";

    const data = Object.fromEntries(new FormData(form).entries());
    Object.assign(data, extraFields);

    try {
      await susssPost(endpoint, data);
      msg.textContent = "Thank you — your message has been received. Our office will respond within 2–3 business days.";
      msg.className = "form-msg ok";
      msg.style.display = "block";
      form.reset();
    } catch (err) {
      msg.textContent = err.message || "We couldn't send that. Please try again or email susssdirector@gmail.com directly.";
      msg.className = "form-msg err";
      msg.style.display = "block";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = original;
    }
  });
}
