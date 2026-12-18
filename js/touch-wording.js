// phone: touch wording for the services lead
(function () {
  var lead = document.querySelector('#services .x-lead');
  if (lead && matchMedia('(hover: none), (max-width: 767px)').matches) lead.textContent = 'Tap a service to see its scope and deliverables.';
})();
