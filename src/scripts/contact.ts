import emailjs from "@emailjs/browser";

// These IDs are public by design: EmailJS sends them from the visitor's browser.
const SERVICE = "service_2g9ni1k";
const TEMPLATE = "lbrn_contact_template";
const PUBLIC_KEY = "bZsa7uTHdu1zEc_Hq";

const form = document.querySelector<HTMLFormElement>("#contact-form")!;
const button = form.querySelector("button")!;
const status = document.querySelector("#form-status")!;
// Hidden from people, but form-filling bots usually complete it.
const trap = form.querySelector<HTMLInputElement>("[name=company_fax]")!;
const loadedAt = Date.now();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (trap.value || Date.now() - loadedAt < 3000) {
    // Say it wasn't sent, so a person caught by mistake knows to email.
    status.textContent = "Your message was not sent. Please email us instead.";
    return;
  }
  button.disabled = true;
  status.textContent = "Sending…";
  try {
    await emailjs.sendForm(SERVICE, TEMPLATE, form, { publicKey: PUBLIC_KEY });
    form.reset();
    status.textContent = "Message sent. Thank you!";
  } catch (error) {
    console.error(error);
    status.textContent = "Your message was not sent. Please email us instead.";
  } finally {
    button.disabled = false;
  }
});
