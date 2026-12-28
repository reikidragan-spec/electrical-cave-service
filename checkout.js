/* STRIPE PAYMENT LINKS
   Paste a live Stripe Payment Link into the matching value, for example
   https://buy.stripe.com/xxxxxxxx
   Leave a value as "" until that link exists. An empty value keeps the
   card button on this page and sends it to the Zelle instructions — it
   does not open a dead or invented link.

   paperworkPack — The Paper Half, card price $32
   homeownerBook — Never a Dark Moment, card price $27
*/
var STRIPE_LINKS = {
  paperworkPack: "",
  homeownerBook: ""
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
      var soonLabel = el.getAttribute("data-soon-label") || "Card Checkout (Coming Soon — Use Zelle Above)";
      var liveLabel = el.getAttribute("data-live-label");
      var fallback = el.getAttribute("data-fallback") || "#zelle";

      if (href) {
        el.setAttribute("href", href);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        el.classList.remove("is-soon");
        if (liveLabel) el.textContent = liveLabel;
      } else {
        el.setAttribute("href", fallback);
        el.removeAttribute("target");
        el.removeAttribute("rel");
        el.classList.add("is-soon");
        el.textContent = soonLabel;
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireCardButtons);
  } else {
    wireCardButtons();
  }
})();
