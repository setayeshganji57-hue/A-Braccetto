/*
  A Braccetto – form checks and sending
  1. Shows clear error messages in Italian before the form is sent.
  2. Sends the request to the form service (Web3Forms) and, if it worked,
     opens the thank-you page (grazie.html).
  The message texts are in index.html (the data-msg-... attributes),
  so you can change them there without touching this file.
  If JavaScript is off, the browser's own checks still block an incomplete
  form, and the form service shows its own confirmation page.
*/
(function () {
  'use strict';

  var form = document.querySelector('form[data-validate]');
  if (!form) return;

  // From here on, we show our own messages instead of the browser's.
  form.noValidate = true;

  var summary = document.getElementById('form-errori');
  var summaryList = summary.querySelector('ul');
  var fields = Array.prototype.slice.call(form.querySelectorAll('[required]'));

  function messageFor(field) {
    var missing = field.getAttribute('data-msg-missing');
    if (field.type === 'checkbox') {
      return field.checked ? '' : missing;
    }
    if (field.value.trim() === '') return missing;
    if (field.validity.typeMismatch) {
      return field.getAttribute('data-msg-type') || missing;
    }
    return field.validity.valid ? '' : missing;
  }

  function check(field) {
    var message = messageFor(field);
    var box = document.getElementById(field.id + '-errore');
    if (message) {
      field.setAttribute('aria-invalid', 'true');
    } else {
      field.removeAttribute('aria-invalid');
    }
    if (box) box.textContent = message;
    return message;
  }

  form.addEventListener('submit', function (event) {
    var errors = [];
    fields.forEach(function (field) {
      var message = check(field);
      if (message) errors.push({ field: field, message: message });
    });

    event.preventDefault();

    if (errors.length === 0) {
      summary.hidden = true;
      send();
      return;
    }

    summaryList.innerHTML = '';
    errors.forEach(function (error) {
      var item = document.createElement('li');
      var link = document.createElement('a');
      link.href = '#' + error.field.id;
      link.textContent = error.message;
      link.addEventListener('click', function (e) {
        e.preventDefault();
        error.field.focus();
      });
      item.appendChild(link);
      summaryList.appendChild(item);
    });
    summary.hidden = false;
    summary.focus();
  });

  // ---- Sending ------------------------------------------------------------
  var statusBox = document.getElementById('form-stato');
  var button = form.querySelector('button[type="submit"]');
  var buttonText = button.textContent;
  var sending = false;

  function showStatus(attribute) {
    statusBox.textContent = statusBox.getAttribute(attribute);
  }

  function goToThanksPage() {
    window.location.href = form.getAttribute('data-success-page') || 'grazie.html';
  }

  function send() {
    if (sending) return;
    statusBox.textContent = '';

    // Spam robots tick the invisible box: pretend everything went fine.
    var trap = form.querySelector('[name="botcheck"]');
    if (trap && trap.checked) {
      goToThanksPage();
      return;
    }

    var key = form.querySelector('[name="access_key"]').value;
    if (!key || key.charAt(0) === '[') {
      showStatus('data-msg-not-configured');
      return;
    }

    var data = {};
    new FormData(form).forEach(function (value, name) {
      if (name !== 'botcheck') data[name] = value;
    });

    sending = true;
    button.disabled = true;
    button.textContent = button.getAttribute('data-sending-text') || buttonText;

    fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (response) {
        return response.json().then(function (result) {
          if (response.ok && result && result.success) {
            goToThanksPage();
          } else {
            throw new Error('not sent');
          }
        });
      })
      .catch(function () {
        sending = false;
        button.disabled = false;
        button.textContent = buttonText;
        showStatus('data-msg-failed');
      });
  }

  // Once a field has been marked as wrong, re-check it while the person corrects it.
  fields.forEach(function (field) {
    var eventName = (field.type === 'checkbox' || field.tagName === 'SELECT') ? 'change' : 'input';
    field.addEventListener(eventName, function () {
      if (field.hasAttribute('aria-invalid')) check(field);
    });
  });
})();
