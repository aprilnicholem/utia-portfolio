/* Click-to-expand image viewer for case study pages.
   Each screenshot is wrapped in a link to the full-size file, so it still
   works without JavaScript. With JavaScript, the link opens a <dialog>. */
(function () {
  var links = document.querySelectorAll('a.zoom');
  if (!links.length || typeof HTMLDialogElement !== 'function') return;

  var dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.setAttribute('aria-label', 'Image viewer');
  dlg.innerHTML =
    '<div class="lb-bar">' +
      '<button type="button" class="lb-btn lb-zoom" aria-pressed="false">Zoom in</button>' +
      '<button type="button" class="lb-btn lb-close">Close<span class="visually-hidden"> image viewer</span></button>' +
    '</div>' +
    '<div class="lb-stage"><img class="lb-img" alt=""></div>' +
    '<p class="lb-cap"></p>';
  document.body.appendChild(dlg);

  var img = dlg.querySelector('.lb-img');
  var cap = dlg.querySelector('.lb-cap');
  var stage = dlg.querySelector('.lb-stage');
  var zoomBtn = dlg.querySelector('.lb-zoom');
  var opener = null;

  function setZoom(on) {
    dlg.classList.toggle('is-zoomed', on);
    zoomBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    zoomBtn.textContent = on ? 'Zoom out' : 'Zoom in';
    stage.scrollTop = 0;
  }

  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var thumb = a.querySelector('img');
      opener = a;
      img.src = a.href;
      img.alt = thumb ? thumb.alt : '';
      var fig = a.closest('figure');
      var fc = fig && fig.querySelector('figcaption');
      cap.textContent = fc ? fc.textContent : '';
      setZoom(false);
      dlg.showModal();
      zoomBtn.focus();
    });
  });

  zoomBtn.addEventListener('click', function () { setZoom(!dlg.classList.contains('is-zoomed')); });
  img.addEventListener('click', function () { setZoom(!dlg.classList.contains('is-zoomed')); });
  dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target === stage) dlg.close(); });
  dlg.addEventListener('close', function () { img.removeAttribute('src'); if (opener) opener.focus(); });
})();
