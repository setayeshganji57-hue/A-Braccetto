/*
  A Braccetto – form checks
  Shows clear error messages in Italian before the form is sent.
  The message texts are in index.html (the data-msg-... attributes),
  so you can change them there without touching this file.
  If JavaScript is off, the browser's own checks still block the form.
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

    if (errors.length === 0) {
      summary.hidden = true;
      return; // all good: the form is sent
    }

    event.preventDefault();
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

  // Once a field has been marked as wrong, re-check it while the person corrects it.
  fields.forEach(function (field) {
    var eventName = (field.type === 'checkbox' || field.tagName === 'SELECT') ? 'change' : 'input';
    field.addEventListener(eventName, function () {
      if (field.hasAttribute('aria-invalid')) check(field);
    });
  });
})();
