// Pro page: points the Buy button at the checkout link from config.js.
// Before a checkout link exists, it counts anonymous "I want this" taps instead (no personal data).
(function () {
  var c = window.TIPSPLIT_CONFIG || {};
  var buy = document.getElementById('buy'), msg = document.getElementById('buyMsg');
  var count = function (path, title) {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: path, title: title, event: true });
  };
  document.getElementById('price').textContent = c.price || '';
  if (/^https:\/\//.test(c.checkoutUrl || '')) {
    buy.href = c.checkoutUrl;
    buy.textContent = 'Buy Tip Split Pro';
    buy.rel = 'noopener';
    msg.textContent = 'Secure checkout by our payment partner, who handles payment and sales tax. You get the download link by email right away.';
    buy.onclick = function () { count('pro-checkout-click', 'Pro: clicked Buy'); };
  } else {
    buy.textContent = "I want this, tell me when it's ready";
    msg.textContent = 'Pro is almost ready. Tap the button so we know to finish it, then check this page again soon.';
    buy.onclick = function (e) {
      e.preventDefault();
      if (buy.getAttribute('aria-disabled') === 'true') return;
      buy.setAttribute('aria-disabled', 'true');
      count('pro-interest', 'Pro: wants it');
      buy.textContent = 'Thanks, noted';
    };
  }
})();
