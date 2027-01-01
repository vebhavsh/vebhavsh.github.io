(function () {
  "use strict";

  var APPS = Object.freeze({ tidydrop: "TidyDrop" });

  function isHttpsUrl(value) {
    return typeof value === "string" && /^https:\/\/.+/i.test(value.trim());
  }

  document.addEventListener("DOMContentLoaded", function () {
    var params = new URLSearchParams(window.location.search);
    var appKey = (params.get("app") || "").toLowerCase();
    var appName = Object.prototype.hasOwnProperty.call(APPS, appKey) ? APPS[appKey] : "";

    if (appName) {
      document.title = "Support " + appName + " — Vaibhav Sharma";
      var heading = document.getElementById("supportHeading");
      var intro = document.getElementById("supportIntro");
      heading.textContent = "Support " + appName;
      intro.textContent = appName + " is free to use with no locked features or subscriptions. If it saves you time, you can leave a small one-time tip below.";
    }

    var timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    var likelyIndia = timezone === "Asia/Kolkata" || timezone === "Asia/Calcutta";
    var grid = document.getElementById("paymentGrid");
    var india = document.getElementById("cardIndia");
    var globalCard = document.getElementById("cardGlobal");
    var indiaBadge = document.getElementById("badgeIndia");
    var globalBadge = document.getElementById("badgeGlobal");

    if (likelyIndia) {
      grid.insertBefore(india, globalCard);
      india.classList.add("is-suggested");
      indiaBadge.hidden = false;
      indiaBadge.className = "badge badge-accent";
    } else {
      grid.insertBefore(globalCard, india);
      globalCard.classList.add("is-suggested");
      globalBadge.hidden = false;
      globalBadge.className = "badge badge-accent";
    }

    var optionalLinks = {
      paypalMeUrl: "",
      feedbackUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeR9VnjPNAHTqD2ET_QZvAwQq7AkRFaZuZsaUQm6KLXFitsjA/viewform?usp=publish-editor"
    };

    function wireOptional(id, url) {
      var link = document.getElementById(id);
      if (isHttpsUrl(url)) {
        link.href = url.trim();
        link.hidden = false;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.hidden = true;
        link.removeAttribute("href");
      }
    }

    wireOptional("btnGlobal", optionalLinks.paypalMeUrl);
    wireOptional("btnFeedback", optionalLinks.feedbackUrl);

    var images = document.querySelectorAll("[data-qr-image]");
    for (var i = 0; i < images.length; i += 1) {
      var image = images[i];
      image.addEventListener("error", function () {
        this.hidden = true;
        var fallback = this.nextElementSibling;
        if (fallback) fallback.hidden = false;
      });
    }
  });
})();
