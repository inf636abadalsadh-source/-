const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");
const fields = [
  { id: "name",    msg: "اكتب اسمك." },
  { id: "email",   msg: "اكتب بريدا إلكترونيا صحيحا مثل name@example.com." },
  { id: "subject", msg: "اكتب موضوع الرسالة." },
  { id: "message", msg: "اكتب نص الرسالة." }
];

function checkField(f) {
  const input = document.getElementById(f.id);
  const errorEl = document.getElementById(f.id + "Error");
  const value = input.value.trim();
  let ok = value !== "";
  if (f.id === "email" && ok) ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  errorEl.textContent = ok ? "" : f.msg;
  input.parentElement.classList.toggle("invalid", !ok);
  return ok;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const results = fields.map(checkField);
  if (results.every(Boolean)) {
    statusEl.textContent = "تم استلام رسالتك، شكرا لتواصلك.";
    form.reset();
  } else {
    statusEl.textContent = "";
  }
});

const product = new URLSearchParams(window.location.search).get("product");
if (product) {
  document.getElementById("subject").value = "طلب شراء: " + product;
  document.getElementById("message").value = "أرغب بشراء الحاسبة: " + product;
}

