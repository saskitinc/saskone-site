"use strict";
const campaign = {};
const params = new URLSearchParams(location.search);
for (const field of [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
]) {
  const label = params.get(field);
  if (label && /^[a-z0-9_.-]{1,80}$/i.test(label)) campaign[field] = label;
}
for (const link of document.links) {
  const url = new URL(link.href);
  if (
    url.origin === location.origin ||
    url.href === "https://saskits.ca/key-check"
  ) {
    for (const [key, value] of Object.entries(campaign))
      url.searchParams.set(key, value);
    link.href = url.href;
  }
}

const product = /** @type {HTMLImageElement} */ (
  document.getElementById("product")
);
if (product instanceof HTMLImageElement) {
  const dots = Array.from(document.querySelectorAll("[data-src]")).filter(
    (el) => el instanceof HTMLButtonElement,
  );
  let current = 0;
  function show(index) {
    current = (index + dots.length) % dots.length;
    const active = dots[current];
    product.src = active.dataset.src;
    product.alt = active.ariaLabel + " preview";
    document.querySelector("#caption").textContent = active.ariaLabel;
    dots.forEach((dot, i) =>
      dot.setAttribute("aria-pressed", String(i === current)),
    );
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      product.animate([{ opacity: 0.6 }, { opacity: 1 }], { duration: 360 });
  }
  dots.forEach((dot, i) => (dot.onclick = () => show(i)));
  document.getElementById("prev").onclick = () => show(current - 1);
  document.getElementById("next").onclick = () => show(current + 1);
  let start;
  product.ontouchstart = (e) => {
    start = e.touches[0];
  };
  product.ontouchend = (e) => {
    const dx = e.changedTouches[0].clientX - start.clientX;
    if (
      Math.abs(dx) > 50 &&
      Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - start.clientY)
    )
      show(current + (dx < 0 ? 1 : -1));
  };
}

const form = document.querySelector("form");
if (form) {
  const other = /** @type {HTMLAnchorElement} */ (
    document.querySelector(".more")
  );
  const prebook = /** @type {HTMLInputElement} */ (
    form.elements.namedItem("prebook")
  );
  function syncChoice() {
    const url = new URL(other.href);
    if (prebook.checked) url.searchParams.set("prebook", "1");
    else url.searchParams.delete("prebook");
    other.href = url.href;
  }
  prebook.addEventListener("change", syncChoice);
  syncChoice();
  const fields = form.querySelector("fieldset");
  const problem = /** @type {HTMLElement} */ (
    form.querySelector("[role=alert]")
  );
  const submit = form.querySelector("button");
  let attempt;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (fields.disabled) return;
    const data = new FormData(form);
    const value = (name) => String(data.get(name) || "").trim();
    const payload = {
      name: value("name"),
      email: value("email"),
      firmType: value("firmType"),
      city: value("city"),
      day: value("day") || null,
      team: value("team"),
      locations: value("locations"),
      prebook: data.has("prebook"),
      website: value("website"),
      page: location.pathname.startsWith("/pre-order")
        ? "/pre-order/"
        : "/reserve/",
      ...campaign,
    };
    problem.hidden = true;
    fields.disabled = true;
    const original = submit.innerHTML;
    submit.textContent = "Sending…";
    let reason =
      "We couldn’t confirm receipt. Your details are still here. Try again or email info@saskits.ca.";
    try {
      const body = JSON.stringify(payload);
      if (attempt?.body !== body) attempt = { body, id: crypto.randomUUID() };
      const response = await fetch(form.action, {
        method: "POST",
        credentials: "omit",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, request_id: attempt.id }),
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 422)
        reason =
          "Please check your name, work email, firm type and city, then try again.";
      if (response.status === 429)
        reason =
          "Please wait ten minutes and try again, or email info@saskits.ca.";
      if (!response.ok) throw Error();
      const receipt = await response.json();
      if (
        receipt.success !== true ||
        !/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(receipt.lead_id)
      )
        throw Error();
      const thanks = document.getElementById("thanks");
      thanks.querySelector("strong").textContent = receipt.lead_id;
      document.getElementById("noted").hidden = !payload.prebook;
      form.hidden = true;
      other.hidden = true;
      thanks.hidden = false;
      thanks.focus();
      thanks.scrollIntoView({ block: "center" });
    } catch {
      problem.textContent = reason;
      problem.hidden = false;
    } finally {
      fields.disabled = false;
      submit.innerHTML = original;
    }
  });
  fields.disabled = false;
}
