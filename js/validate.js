/* Kestrel Cove Resort - client-side form validation
   ITC 2400 Signature Project - Zirun Zhou */

document.addEventListener("DOMContentLoaded", function () {
  var forms = document.querySelectorAll("form[data-validate]");
  Array.prototype.forEach.call(forms, function (form) {
    form.addEventListener("submit", function (event) {
      var problems = validateForm(form);
      if (problems.length > 0) {
        event.preventDefault();
        showMessage(form, problems, false);
      } else {
        event.preventDefault();
        showMessage(form, buildConfirmation(form), true);
        form.reset();
      }
    });
  });
});

function validateForm(form) {
  var problems = [];
  var fields = form.querySelectorAll("input, select, textarea");

  Array.prototype.forEach.call(fields, function (field) {
    clearError(field);

    if (field.type === "checkbox") {
      if (field.hasAttribute("required") && !field.checked) {
        markError(field);
        problems.push(field.dataset.label + " must be checked.");
      }
      return;
    }

    if (field.hasAttribute("required") && field.value.trim() === "") {
      markError(field);
      problems.push(field.dataset.label + " is required.");
      return;
    }

    if (field.value.trim() === "") {
      return;
    }

    if (field.type === "email" && !isEmail(field.value.trim())) {
      markError(field);
      problems.push(field.dataset.label + " must be a valid email address.");
    }

    if (field.type === "tel" && !/^[0-9()+. -]{7,20}$/.test(field.value.trim())) {
      markError(field);
      problems.push(field.dataset.label + " must contain a valid phone number.");
    }

    if (field.dataset.min && Number(field.value) < Number(field.dataset.min)) {
      markError(field);
      problems.push(field.dataset.label + " must be at least " + field.dataset.min + ".");
    }

  });

  var checkin = form.querySelector("#checkin");
  var checkout = form.querySelector("#checkout");
  if (checkin && checkout && checkin.value && checkout.value) {
    if (new Date(checkout.value) <= new Date(checkin.value)) {
      markError(checkout);
      problems.push("Check-out date must be later than the check-in date.");
    }
  }

  return problems;
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(value);
}

function markError(field) {
  field.setAttribute("aria-invalid", "true");
  var wrapper = field.closest(".field");
  if (wrapper) {
    wrapper.classList.add("field-error");
  }
}

function clearError(field) {
  field.removeAttribute("aria-invalid");
  var wrapper = field.closest(".field");
  if (wrapper) {
    wrapper.classList.remove("field-error");
  }
}

function showMessage(form, content, isSuccess) {
  var box = form.querySelector(".form-message");
  if (!box) {
    return;
  }
  box.classList.remove("is-hidden");
  box.classList.toggle("success", isSuccess);
  box.textContent = Array.isArray(content) ? content.join(" ") : content;
  box.focus();
}

function buildConfirmation(form) {
  var name = form.querySelector("#name") ? form.querySelector("#name").value.trim() : "guest";
  if (form.id === "booking-form") {
    return "Thank you, " + name + ". Your reservation request was received and a "
      + "reservations specialist will confirm availability within one business day.";
  }
  return "Thank you, " + name + ". Your message was received and our guest services "
    + "team will reply within one business day.";
}
