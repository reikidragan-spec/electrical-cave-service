/* STRIPE PAYMENT LINKS
   Paste a live Stripe Payment Link into the matching value, for example
   https://buy.stripe.com/xxxxxxxx
   Leave a value as "" until that link exists. An empty value keeps the
   Buy Now button on this page as a "Checkout Opening Soon" placeholder.
   It does not open a dead or invented link.

   paperworkPack — The Paper Half, $30
   homeownerBook — Never a Dark Moment, $25
   kidsBook — Always a Bright Time!, $5
*/
var STRIPE_LINKS = {
  paperworkPack: "https://buy.stripe.com/9B63cu5TA8G51QQ1iTao800",
  homeownerBook: "https://buy.stripe.com/cNicN4bdU09z3YY3r1ao801",
  kidsBook: "https://buy.stripe.com/dRmbJ03Lsg8x9jie5Fao80k"
};

(function () {
  function liveStripeUrl(value) {
    var raw = (value || "").trim();
    if (!raw) return "";
    try {
      var url = new URL(raw);
      if (url.protocol !== "https:") return "";
      return url.href;
    } catch (err) {
      return "";
    }
  }

  function wireCardButtons() {
    var buttons = document.querySelectorAll("[data-stripe-product]");
    Array.prototype.forEach.call(buttons, function (el) {
      var key = el.getAttribute("data-stripe-product");
      var href = liveStripeUrl(STRIPE_LINKS[key]);
      var soonLabel = el.getAttribute("data-soon-label") || "Buy Now (Checkout Opening Soon)";
      var liveLabel = el.getAttribute("data-live-label");
      var note = document.querySelector("[data-checkout-note]");

      if (href) {
        el.setAttribute("href", href);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        el.removeAttribute("aria-disabled");
        el.classList.remove("is-soon");
        if (liveLabel) el.textContent = liveLabel;
        if (note) note.hidden = true;
      } else {
        el.setAttribute("href", "#checkout");
        el.removeAttribute("target");
        el.removeAttribute("rel");
        el.setAttribute("aria-disabled", "true");
        el.classList.add("is-soon");
        el.textContent = soonLabel;
        if (note) note.hidden = false;
      }

      if (!el.getAttribute("data-checkout-wired")) {
        el.setAttribute("data-checkout-wired", "1");
        el.addEventListener("click", function (event) {
          if (el.getAttribute("aria-disabled") === "true") event.preventDefault();
        });
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireCardButtons);
  } else {
    wireCardButtons();
  }
})();
