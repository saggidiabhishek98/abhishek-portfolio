// Contact form. Posts JSON to ENDPOINT (Formspree-compatible), e.g. "https://formspree.io/f/xxxxxxxx".
// While ENDPOINT is empty it opens the visitor's email app with the message pre-filled.
(function () {
var ENDPOINT = "";
var TO = "saggidiabhishek98@gmail.com";
var f = document.getElementById("cf");
if (!f) return;
var st = document.getElementById("status"), btn = document.getElementById("send");
function err(id, msg) {
var el = document.getElementById("e-" + id), inp = document.getElementById(id);
el.textContent = msg || ""; inp.setAttribute("aria-invalid", msg ? "true" : "false");
return !msg;
}
function show(kind, text) { st.hidden = false; st.className = "status " + kind; st.textContent = text; }
f.addEventListener("submit", function (e) {
e.preventDefault();
var v = { name: f.name.value.trim(), email: f.email.value.trim(), company: f.company.value.trim(), message: f.message.value.trim() };
var ok = err("name", v.name ? "" : "Please enter your name.");
ok = err("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email) ? "" : "Please enter a valid email address.") && ok;
ok = err("message", v.message.length >= 10 ? "" : "Please write at least a sentence.") && ok;
if (!ok) { var bad = f.querySelector("[aria-invalid=true]"); if (bad) bad.focus(); return; }
if (f._gotcha.value) { show("ok", "Thanks, message sent."); return; }
if (!ENDPOINT) {
var body = "Name: " + v.name + "\nEmail: " + v.email + (v.company ? "\nCompany: " + v.company : "") + "\n\n" + v.message;
location.href = "mailto:" + TO + "?subject=" + encodeURIComponent("Portfolio enquiry from " + v.name) + "&body=" + encodeURIComponent(body);
show("ok", "Your email app should open with the message ready to send.");
return;
}
btn.disabled = true; btn.textContent = "Sending…";
fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(v) })
.then(function (r) { if (!r.ok) throw new Error(r.status); f.reset(); show("ok", "Thanks, your message is on its way. I will reply by email."); })
.catch(function () { show("bad", "Sorry, that did not send. Please email " + TO + " directly."); })
.then(function () { btn.disabled = false; btn.textContent = "Send message"; });
});
})();
