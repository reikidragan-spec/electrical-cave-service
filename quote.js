/* Instant quote and booking request.
   Prices come only from the published rate card, the Whole-House Safety Check,
   and the Luxury Smart-Room Overhaul. A line with no listed number stays
   "Quote on visit". The booking buttons open a prefilled email or text. */
(function () {
  var EMAIL = "DragansElectricalLLC@gmail.com";
  var SMS = "+14406235270";
  var SAFETY_STRIPE = "https://buy.stripe.com/eVq8w0chY6xX2UU4v5ao802";

  var SERVICES = [
    { id: "safety", group: "Packages", name: "Whole-House Safety Check", detail: "One visit, about an hour. $90.", kind: "flat", price: 90, qty: false, stripe: true },
    { id: "overhaul", group: "Packages", name: "Luxury Smart-Room Overhaul", detail: "$1,400 labor for 10–15 devices.", kind: "flat", price: 1400, qty: false, addon: { id: "overhaulBox", label: "Box-modification or neutral work, if a box needs it", price: 125 } },
    { id: "receptacle", group: "Outlets and protection", name: "Standard receptacle", detail: "1st $100 · 2nd–4th $85 each · 5th and up $50 each. Labor only.", kind: "tiered", qty: true, max: 200 },
    { id: "gfci", group: "Outlets and protection", name: "GFCI receptacle", detail: "First $150 · each additional $130.", kind: "gfci", qty: true, max: 50 },
    { id: "trGfci", group: "Outlets and protection", name: "Tamper-resistant GFCI receptacle", detail: "Same GFCI pricing: first $150 · each additional $130.", kind: "gfci", qty: true, max: 50 },
    { id: "usb", group: "Outlets and protection", name: "USB-A / USB-C receptacle", detail: "From $100 each.", kind: "from", price: 100, qty: true, max: 50 },
    { id: "trReceptacle", group: "Outlets and protection", name: "Tamper-resistant receptacle swap", detail: "From $100 each.", kind: "from", price: 100, qty: true, max: 50 },
    { id: "nightReceptacle", group: "Outlets and protection", name: "Night-light receptacle", detail: "From $100 each.", kind: "from", price: 100, qty: true, max: 50 },
    { id: "dimmer", group: "Switches", name: "Dimmer / smart switch", detail: "From $100 each.", kind: "from", price: 100, qty: true, max: 50 },
    { id: "timer", group: "Switches", name: "Timer switch", detail: "From $115 each.", kind: "from", price: 115, qty: true, max: 50 },
    { id: "sensor", group: "Switches", name: "Occupancy / vacancy sensor", detail: "From $115 each.", kind: "from", price: 115, qty: true, max: 50 },
    { id: "threeWay", group: "Switches", name: "3-way switch", detail: "From $140 each.", kind: "from", price: 140, qty: true, max: 50 },
    { id: "fourWay", group: "Switches", name: "4-way switch", detail: "From $175 each.", kind: "from", price: 175, qty: true, max: 50 },
    { id: "fixture", group: "Lighting", name: "Light fixture swap", detail: "From $100 each.", kind: "from", price: 100, qty: true, max: 50 },
    { id: "pendant", group: "Lighting", name: "Pendant light swap", detail: "From $115 each.", kind: "from", price: 115, qty: true, max: 50 },
    { id: "vanity", group: "Lighting", name: "Vanity light swap", detail: "From $115 each.", kind: "from", price: 115, qty: true, max: 50 },
    { id: "can", group: "Lighting", name: "LED retrofit can lights", detail: "From $85 each.", kind: "from", price: 85, qty: true, max: 50 },
    { id: "nightRing", group: "Lighting", name: "Nightlight ring can lights", detail: "From $150 each.", kind: "from", price: 150, qty: true, max: 50 },
    { id: "security", group: "Lighting", name: "Motion / dusk-to-dawn security light", detail: "From $135 each.", kind: "from", price: 135, qty: true, max: 50 },
    { id: "ledStrip", group: "Lighting", name: "Custom LED strip lighting", detail: "From $250.", kind: "from", price: 250, qty: true, max: 20 },
    { id: "underCab", group: "Lighting", name: "Under-cabinet LED lighting", detail: "From $450.", kind: "from", price: 450, qty: true, max: 10 },
    { id: "mirror", group: "Lighting", name: "Lighted vanity mirror", detail: "From $200 each.", kind: "from", price: 200, qty: true, max: 10 },
    { id: "plates", group: "Lighting", name: "Wall plates", detail: "From $50 each.", kind: "from", price: 50, qty: true, max: 50 },
    { id: "bulbs", group: "Lighting", name: "Light bulb swap", detail: "$20 per bulb. Minimum 3 bulbs.", kind: "flat", price: 20, qty: true, min: 3, max: 50 },
    { id: "fan", group: "Fans and chandeliers", name: "Ceiling fan install", detail: "From $225 each. Up to 2.5 hours standard.", kind: "from", price: 225, qty: true, max: 20 },
    { id: "fanRemote", group: "Fans and chandeliers", name: "Wireless remote for ceiling fan", detail: "From $125 each.", kind: "from", price: 125, qty: true, max: 20 },
    { id: "chandelier", group: "Fans and chandeliers", name: "Chandelier install and hanging", detail: "From $200. Larger, heavy, or tall pieces are $90/hr plus materials.", kind: "from", price: 200, qty: true, max: 10, hourlyNote: true },
    { id: "cordCovers", group: "Children's rooms", name: "Cord covers along baseboards", detail: "From $100.", kind: "from", price: 100, qty: true, max: 20 },
    { id: "monitor", group: "Children's rooms", name: "Baby monitor install", detail: "From $100 each.", kind: "from", price: 100, qty: true, max: 10 },
    { id: "nursery", group: "Children's rooms", name: "The Newborn Nursery, Upgraded", detail: "From $199. Night-light, tamper-resistant devices, and cord covers.", kind: "from", price: 199, qty: true, max: 5 },
    { id: "holiday", group: "Holiday and outdoor", name: "Holiday lighting installation", detail: "From $8 per linear foot. Rooflines, trees, and bushes.", kind: "from", price: 8, qty: true, max: 500, unitLabel: "linear feet" },
    { id: "party", group: "Holiday and outdoor", name: "Party and event lighting", detail: "From $300.", kind: "from", price: 300, qty: true, max: 10 },
    { id: "landscape", group: "Holiday and outdoor", name: "Landscape lighting", detail: "From $100 per fixture, plus $250–$400 transformer setup.", kind: "landscape", qty: true, max: 50 },
    { id: "troubleshoot", group: "Project work", name: "Troubleshooting and diagnostics", detail: "$90/hr, $90 minimum.", kind: "hourly", price: 90, qty: true, min: 1, max: 8, unitLabel: "hours" },
    { id: "decor", group: "Quoted on the visit", name: "Large decorations and statues", detail: "Priced by size and weight.", kind: "quote", qty: false },
    { id: "takedown", group: "Quoted on the visit", name: "Holiday lighting takedown", detail: "Quoted with the install.", kind: "quote", qty: false },
    { id: "drywall", group: "Quoted on the visit", name: "Drywall patching", detail: "Only if needed. No painting. Extra cost.", kind: "quote", qty: false },
    { id: "chandelierHeavy", group: "Quoted on the visit", name: "Larger, heavy, or tall chandelier", detail: "Listed at $90/hr plus materials. Hours are set on the visit.", kind: "quote", qty: false }
  ];

  var state = {};
  SERVICES.forEach(function (svc) {
    state[svc.id] = { on: false, qty: svc.min || 1, addon: false };
  });

  function money(n) {
    return "$" + Number(n).toLocaleString("en-US");
  }

  function receptacleTotal(n) {
    if (!n || n < 1) return 0;
    var total = 100;
    var mid = Math.min(n, 4) - 1;
    if (mid > 0) total += mid * 85;
    if (n > 4) total += (n - 4) * 50;
    return total;
  }

  function receptacleBreakdown(n) {
    var parts = ["1 × $100"];
    if (n > 1) parts.push(Math.min(n, 4) - 1 + " × $85");
    if (n > 4) parts.push((n - 4) + " × $50");
    return parts.join(" + ");
  }

  function gfciTotal(n) {
    if (!n || n < 1) return 0;
    return 150 + (n - 1) * 130;
  }

  function lineFor(svc) {
    var picked = state[svc.id];
    if (!picked.on) return null;
    var qty = svc.qty ? picked.qty : 1;
    if (svc.kind === "quote") {
      return { name: svc.name, qty: qty, text: "Quote on visit", low: 0, high: 0, from: false, quote: true };
    }
    if (svc.kind === "tiered") {
      var tiered = receptacleTotal(qty);
      return { name: svc.name, qty: qty, text: money(tiered) + " (" + receptacleBreakdown(qty) + ")", low: tiered, high: tiered, from: false, quote: false };
    }
    if (svc.kind === "gfci") {
      var gfci = gfciTotal(qty);
      var gfciText = qty === 1 ? money(150) : money(gfci) + " ($150 + " + (qty - 1) + " × $130)";
      return { name: svc.name, qty: qty, text: gfciText, low: gfci, high: gfci, from: false, quote: false };
    }
    if (svc.kind === "hourly") {
      var hours = Math.max(1, qty);
      var hourly = hours * 90;
      return { name: svc.name, qty: hours, text: money(hourly) + " (" + hours + (hours === 1 ? " hour" : " hours") + " at $90/hr, $90 minimum)", low: hourly, high: hourly, from: false, quote: false };
    }
    if (svc.kind === "landscape") {
      var fixLow = qty * 100;
      return {
        name: svc.name,
        qty: qty,
        text: "From " + money(fixLow + 250) + "–" + money(fixLow + 400) + " (" + qty + (qty === 1 ? " fixture" : " fixtures") + " from $100 each, plus $250–$400 transformer setup)",
        low: fixLow + 250,
        high: fixLow + 400,
        from: true,
        quote: false
      };
    }
    var amount = qty * svc.price;
    var prefix = svc.kind === "from" ? "From " : "";
    var line = {
      name: svc.name,
      qty: qty,
      text: prefix + money(amount),
      low: amount,
      high: amount,
      from: svc.kind === "from",
      quote: false
    };
    if (svc.addon && picked.addon) {
      line.low += svc.addon.price;
      line.high += svc.addon.price;
      line.text += " + " + money(svc.addon.price) + " box-modification or neutral work";
    }
    return line;
  }

  function selectedLines() {
    return SERVICES.map(lineFor).filter(Boolean);
  }

  function summarize() {
    var lines = selectedLines();
    var low = 0;
    var high = 0;
    var from = false;
    var quote = false;
    var priced = false;
    lines.forEach(function (line) {
      if (line.quote) quote = true;
      else {
        priced = true;
        low += line.low;
        high += line.high;
        if (line.from) from = true;
      }
    });
    var label;
    if (!lines.length) label = "Pick a service to see an estimate.";
    else if (!priced) label = "Quote on visit";
    else if (low !== high) label = (from ? "From " : "") + money(low) + "–" + money(high);
    else if (from) label = "From " + money(low);
    else label = money(low);
    if (priced && quote) label += ", plus items quoted on visit";
    return { lines: lines, label: label, low: low, high: high, from: from, quote: quote, priced: priced };
  }

  function summaryText() {
    var sum = summarize();
    if (!sum.lines.length) return "No services selected yet.";
    var rows = sum.lines.map(function (line) {
      var qty = line.qty > 1 || SERVICES.filter(function (s) { return s.name === line.name; })[0].qty ? " × " + line.qty : "";
      return line.name + qty + " — " + line.text;
    });
    rows.push("Estimate: " + sum.label);
    rows.push("Labor only. If we supply the devices, add device cost plus a minimum 25%.");
    rows.push("The final price is confirmed on site.");
    return rows.join("\n");
  }

  function renderServices() {
    var root = document.getElementById("serviceList");
    var groups = [];
    SERVICES.forEach(function (svc) {
      if (groups.indexOf(svc.group) === -1) groups.push(svc.group);
    });
    groups.forEach(function (group) {
      var section = document.createElement("fieldset");
      section.className = "quote-group";
      var legend = document.createElement("legend");
      legend.textContent = group;
      section.appendChild(legend);
      SERVICES.filter(function (svc) { return svc.group === group; }).forEach(function (svc) {
        section.appendChild(serviceRow(svc));
      });
      root.appendChild(section);
    });
  }

  function serviceRow(svc) {
    var row = document.createElement("div");
    row.className = "quote-item";
    var top = document.createElement("div");
    top.className = "quote-item-top";
    var label = document.createElement("label");
    label.className = "quote-check";
    var box = document.createElement("input");
    box.type = "checkbox";
    box.id = "svc-" + svc.id;
    box.addEventListener("change", function () {
      state[svc.id].on = box.checked;
      if (box.checked && svc.qty && state[svc.id].qty < (svc.min || 1)) state[svc.id].qty = svc.min || 1;
      row.classList.toggle("is-on", box.checked);
      qtyWrap.hidden = !(svc.qty && box.checked);
      if (addonWrap) addonWrap.hidden = !box.checked;
      refresh();
    });
    var text = document.createElement("span");
    text.innerHTML = "<strong>" + svc.name + "</strong><small>" + svc.detail + "</small>";
    label.appendChild(box);
    label.appendChild(text);
    top.appendChild(label);

    var qtyWrap = document.createElement("div");
    qtyWrap.className = "quote-qty";
    qtyWrap.hidden = true;
    var minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Fewer: " + svc.name);
    var out = document.createElement("output");
    out.id = "qty-" + svc.id;
    out.textContent = String(state[svc.id].qty);
    var unit = document.createElement("span");
    unit.className = "quote-unit";
    unit.textContent = svc.unitLabel || "qty";
    var plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "More: " + svc.name);
    function setQty(next) {
      var min = svc.min || 1;
      var max = svc.max || 50;
      state[svc.id].qty = Math.min(max, Math.max(min, next));
      out.textContent = String(state[svc.id].qty);
      refresh();
    }
    minus.addEventListener("click", function () { setQty(state[svc.id].qty - 1); });
    plus.addEventListener("click", function () { setQty(state[svc.id].qty + 1); });
    qtyWrap.appendChild(minus);
    qtyWrap.appendChild(out);
    qtyWrap.appendChild(unit);
    qtyWrap.appendChild(plus);
    top.appendChild(qtyWrap);
    row.appendChild(top);

    var addonWrap = null;
    if (svc.addon) {
      addonWrap = document.createElement("label");
      addonWrap.className = "quote-addon";
      addonWrap.hidden = true;
      var addon = document.createElement("input");
      addon.type = "checkbox";
      addon.id = svc.addon.id;
      addon.addEventListener("change", function () {
        state[svc.id].addon = addon.checked;
        refresh();
      });
      addonWrap.appendChild(addon);
      addonWrap.appendChild(document.createTextNode(" " + svc.addon.label + " — add " + money(svc.addon.price)));
      row.appendChild(addonWrap);
    }
    if (svc.hourlyNote) {
      var note = document.createElement("p");
      note.className = "quote-inline-note";
      note.textContent = "If the chandelier is larger, heavy, or tall, also check that line below. Those hours are quoted on the visit.";
      row.appendChild(note);
    }
    return row;
  }

  function refresh() {
    var sum = summarize();
    document.getElementById("estimateOut").textContent = sum.label;
    document.getElementById("estimateBarOut").textContent = sum.lines.length ? sum.label : "—";
    var list = document.getElementById("estimateLines");
    list.innerHTML = "";
    sum.lines.forEach(function (line) {
      var li = document.createElement("li");
      li.innerHTML = "<span>" + line.name + (line.qty ? " × " + line.qty : "") + "</span><span>" + line.text + "</span>";
      list.appendChild(li);
    });
    document.getElementById("quoteSummary").value = summaryText();
    var safety = document.getElementById("safetyPay");
    safety.hidden = !state.safety.on;
    updateSendLinks();
  }

  function field(id) {
    return document.getElementById(id).value.trim();
  }

  function bookingReady() {
    return field("qName") && field("qPhone") && field("qEmail") && field("qAddress") && field("qDate") && field("qWindow") && selectedLines().length;
  }

  function messageBody() {
    return [
      "Booking request from electricalcaveservice.com",
      "",
      "Name: " + field("qName"),
      "Phone: " + field("qPhone"),
      "Email: " + field("qEmail"),
      "Address / city: " + field("qAddress"),
      "Preferred date: " + field("qDate"),
      "Time window: " + field("qWindow"),
      "",
      "Quote summary:",
      summaryText(),
      "",
      "Notes:",
      field("qNotes") || "(none)"
    ].join("\n");
  }

  function smsBody() {
    var sum = summarize();
    return [
      "Booking request — Electrical Cave Service",
      field("qName") + " · " + field("qPhone"),
      field("qAddress"),
      field("qDate") + " · " + field("qWindow"),
      "Estimate: " + sum.label,
      summaryText()
    ].join("\n");
  }

  function updateSendLinks() {
    var email = document.getElementById("emailBtn");
    var sms = document.getElementById("smsBtn");
    var ready = bookingReady();
    if (!ready) {
      email.setAttribute("href", "#booking");
      sms.setAttribute("href", "#booking");
      email.setAttribute("aria-disabled", "true");
      sms.setAttribute("aria-disabled", "true");
      return;
    }
    var subject = "Booking request — " + field("qName") + " (" + field("qAddress") + ")";
    email.setAttribute("href", "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(messageBody()));
    sms.setAttribute("href", "sms:" + SMS + "?&body=" + encodeURIComponent(smsBody()));
    email.removeAttribute("aria-disabled");
    sms.removeAttribute("aria-disabled");
  }

  function showFormMessage(text, ok) {
    var msg = document.getElementById("formMsg");
    msg.hidden = false;
    msg.className = "form-msg " + (ok ? "ok" : "err");
    msg.textContent = text;
  }

  function guardSend(event) {
    if (!selectedLines().length) {
      event.preventDefault();
      showFormMessage("Pick at least one service so the quote summary can go with the request.", false);
      document.getElementById("serviceList").scrollIntoView({ block: "start" });
      return;
    }
    var missing = [];
    if (!field("qName")) missing.push("your name");
    if (!field("qPhone")) missing.push("a phone number");
    if (!field("qEmail")) missing.push("an email");
    if (!field("qAddress")) missing.push("the address or city");
    if (!field("qDate")) missing.push("a preferred date");
    if (!field("qWindow")) missing.push("a time window");
    if (missing.length) {
      event.preventDefault();
      showFormMessage("Add " + missing.join(", ") + " before sending.", false);
      return;
    }
    var email = field("qEmail");
    if (email.indexOf("@") < 1 || email.indexOf(".") < 0) {
      event.preventDefault();
      showFormMessage("Check the email address, then try again.", false);
      return;
    }
    showFormMessage("Your request is ready. Send it from your email or messages app — one tap, and it goes to the shop.", true);
  }

  function setMinDate() {
    var input = document.getElementById("qDate");
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    input.min = now.getFullYear() + "-" + month + "-" + day;
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderServices();
    setMinDate();
    ["qName", "qPhone", "qEmail", "qAddress", "qDate", "qWindow", "qNotes"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", updateSendLinks);
      document.getElementById(id).addEventListener("change", updateSendLinks);
    });
    document.getElementById("emailBtn").addEventListener("click", guardSend);
    document.getElementById("smsBtn").addEventListener("click", guardSend);
    document.getElementById("safetyPayLink").setAttribute("href", SAFETY_STRIPE);
    refresh();
  });
})();
