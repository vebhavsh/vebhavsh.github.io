(function () {
  "use strict";

  var PAYPAL = [101, 114, 122, 113, 123, 114, 101, 61, 96, 123, 34, 43, 33, 37, 83, 116, 126, 114, 122, 127, 61, 112, 124, 126];
  var UPI = [101, 114, 122, 113, 123, 114, 101, 61, 96, 123, 34, 43, 33, 37, 83, 124, 120, 96, 113, 122];
  var SHIFT = 19;

  function decode(bytes) {
    var result = "";
    for (var i = 0; i < bytes.length; i += 1) {
      result += String.fromCharCode(bytes[i] ^ SHIFT);
    }
    return result;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "readonly");
    area.className = "copy-buffer";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } finally {
      document.body.removeChild(area);
    }
    return Promise.resolve();
  }

  function initRow(row) {
    var key = row.getAttribute("data-contact");
    var bytes = key === "upi" ? UPI : PAYPAL;
    var masked = row.querySelector('[data-role="masked"]');
    var revealed = row.querySelector('[data-role="revealed"]');
    var reveal = row.querySelector('[data-action="reveal"]');
    var copy = row.querySelector('[data-action="copy"]');
    if (!masked || !revealed || !reveal || !copy) return;

    reveal.addEventListener("click", function () {
      var isHidden = revealed.hidden;
      if (isHidden) {
        revealed.textContent = decode(bytes);
        revealed.hidden = false;
        masked.hidden = true;
        reveal.textContent = "Hide";
        reveal.setAttribute("aria-pressed", "true");
      } else {
        revealed.textContent = "";
        revealed.hidden = true;
        masked.hidden = false;
        reveal.textContent = "Reveal";
        reveal.setAttribute("aria-pressed", "false");
      }
    });

    copy.addEventListener("click", function () {
      var button = copy;
      copyText(decode(bytes)).then(function () {
        button.textContent = "Copied";
        window.setTimeout(function () {
          button.textContent = "Copy";
        }, 1600);
      });
    });
  }

  window.ContactGuard = {
    init: function (root) {
      var scope = root || document;
      var rows = scope.querySelectorAll("[data-contact]");
      for (var i = 0; i < rows.length; i += 1) initRow(rows[i]);
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    window.ContactGuard.init(document);
  });
})();
