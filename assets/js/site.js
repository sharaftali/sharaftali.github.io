(function () {
  "use strict";
  var form = document.getElementById("quote-form");
  if (!form) { return; }
  var status = document.getElementById("qf-status");
  var success = document.getElementById("qf-success");

  function setErr(id, msg) {
    var el = document.getElementById("qf-" + id + "-err");
    if (el) { el.textContent = msg; }
    var input = document.getElementById("qf-" + id);
    if (input) { input.setAttribute("aria-invalid", msg ? "true" : "false"); }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = {
      name: form.elements["name"].value.trim(),
      phone: form.elements["phone"].value.trim(),
      email: form.elements["email"].value.trim(),
      service: form.elements["service"].value
    };
    var errors = [];
    var digits = v.phone.replace(/\D/g, "");
    if (v.name.length < 2) { errors.push(["name", "Enter your name."]); }
    if (digits.length < 10 || digits.length > 11) { errors.push(["phone", "Enter a 10-digit phone number."]); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) { errors.push(["email", "Enter a valid email address."]); }
    if (!v.service) { errors.push(["service", "Choose a service."]); }
    ["name", "phone", "email", "service"].forEach(function (k) { setErr(k, ""); });
    if (errors.length) {
      errors.forEach(function (x) { setErr(x[0], x[1]); });
      status.textContent = "Please fix " + errors.length + " field(s) and try again.";
      document.getElementById("qf-" + errors[0][0]).focus();
      return;
    }
    status.textContent = "";
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });
})();
