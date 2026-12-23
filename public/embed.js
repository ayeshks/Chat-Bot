(function () {
  if (window.__CUSTOMER_CHATBOT_LOADED__) return;
  window.__CUSTOMER_CHATBOT_LOADED__ = true;

  var scriptEl =
    document.currentScript ||
    document.querySelector('script[src*="embed.js"]');

  var origin = window.location.origin;
  try {
    if (scriptEl && scriptEl.src) {
      origin = new URL(scriptEl.src, window.location.href).origin;
    }
  } catch (e) {
    // Fallback to current origin
  }

  var title = (scriptEl && scriptEl.getAttribute('data-title')) || 'AI Support Assistant';
  var subtitle =
    (scriptEl && scriptEl.getAttribute('data-subtitle')) ||
    'Online • Typically replies instantly';
  var welcome =
    (scriptEl && scriptEl.getAttribute('data-welcome')) ||
    'Hi there! 👋 Welcome to our support chat. How can I help you today?';
  var apiUrl = (scriptEl && scriptEl.getAttribute('data-api-url')) || '';
  var position =
    (scriptEl && scriptEl.getAttribute('data-position')) === 'left'
      ? 'left'
      : 'right';

  var params = new URLSearchParams();
  params.set('title', title);
  params.set('subtitle', subtitle);
  params.set('welcome', welcome);
  if (apiUrl) params.set('apiUrl', apiUrl);

  var iframeSrc = origin + '/embed?' + params.toString();

  function mountWidget() {
    var root = document.createElement('div');
    root.id = 'customer-chatbot-widget-root';
    root.style.position = 'fixed';
    root.style.bottom = '20px';
    root.style[position] = '20px';
    root.style.zIndex = '2147483647';
    root.style.fontFamily =
      "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

    // Floating iframe container
    var panel = document.createElement('div');
    panel.style.position = 'absolute';
    panel.style.bottom = '72px';
    panel.style[position] = '0';
    panel.style.width = '380px';
    panel.style.maxWidth = 'calc(100vw - 32px)';
    panel.style.height = '580px';
    panel.style.maxHeight = 'calc(100vh - 110px)';
    panel.style.borderRadius = '18px';
    panel.style.overflow = 'hidden';
    panel.style.border = '1px solid rgba(16, 185, 129, 0.35)';
    panel.style.boxShadow =
      '0 24px 60px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(16, 185, 129, 0.12)';
    panel.style.background = '#09090b';
    panel.style.opacity = '0';
    panel.style.transform = 'translateY(14px) scale(0.96)';
    panel.style.pointerEvents = 'none';
    panel.style.visibility = 'hidden';
    panel.style.transition =
      'opacity 200ms ease, transform 220ms cubic-bezier(0.16, 1, 0.3, 1), visibility 200ms';

    var iframe = document.createElement('iframe');
    iframe.src = iframeSrc;
    iframe.title = title;
    iframe.allow = 'clipboard-write';
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = 'none';
    iframe.style.display = 'block';
    iframe.style.background = '#09090b';

    panel.appendChild(iframe);

    // Floating Black & Green launcher button
    var button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Open support chat');
    button.style.position = 'relative';
    button.style.width = '58px';
    button.style.height = '58px';
    button.style.borderRadius = '9999px';
    button.style.border = '2px solid #10b981';
    button.style.background = '#09090b';
    button.style.color = '#10b981';
    button.style.display = 'flex';
    button.style.alignItems = 'center';
    button.style.justifyContent = 'center';
    button.style.cursor = 'pointer';
    button.style.boxShadow =
      '0 10px 28px rgba(0, 0, 0, 0.45), 0 0 18px rgba(16, 185, 129, 0.25)';
    button.style.transition = 'transform 180ms ease, background 180ms ease, color 180ms ease';

    var chatIconSvg =
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';

    var closeIconSvg =
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

    var badge = document.createElement('span');
    badge.style.position = 'absolute';
    badge.style.top = '2px';
    badge.style.right = '2px';
    badge.style.width = '12px';
    badge.style.height = '12px';
    badge.style.borderRadius = '9999px';
    badge.style.background = '#22c55e';
    badge.style.border = '2px solid #09090b';

    var iconWrap = document.createElement('span');
    iconWrap.style.display = 'flex';
    iconWrap.style.alignItems = 'center';
    iconWrap.style.justifyContent = 'center';
    iconWrap.innerHTML = chatIconSvg;

    button.appendChild(iconWrap);
    button.appendChild(badge);

    var isOpen = false;

    function setOpen(next) {
      isOpen = next;
      if (isOpen) {
        panel.style.visibility = 'visible';
        panel.style.opacity = '1';
        panel.style.transform = 'translateY(0) scale(1)';
        panel.style.pointerEvents = 'auto';
        iconWrap.innerHTML = closeIconSvg;
        badge.style.display = 'none';
        button.style.background = '#10b981';
        button.style.color = '#09090b';
        button.setAttribute('aria-label', 'Close support chat');
      } else {
        panel.style.opacity = '0';
        panel.style.transform = 'translateY(14px) scale(0.96)';
        panel.style.pointerEvents = 'none';
        panel.style.visibility = 'hidden';
        iconWrap.innerHTML = chatIconSvg;
        badge.style.display = 'block';
        button.style.background = '#09090b';
        button.style.color = '#10b981';
        button.setAttribute('aria-label', 'Open support chat');
      }
    }

    button.addEventListener('mouseenter', function () {
      button.style.transform = 'scale(1.06)';
    });
    button.addEventListener('mouseleave', function () {
      button.style.transform = 'scale(1)';
    });
    button.addEventListener('click', function () {
      setOpen(!isOpen);
    });

    window.addEventListener('message', function (event) {
      if (event.origin !== origin) return;
      if (event.data && event.data.type === 'CUSTOMER_CHATBOT_CLOSE') {
        setOpen(false);
      }
    });

    // Expose programmatic controls for host websites
    window.CustomerChatbot = {
      open: function () {
        setOpen(true);
      },
      close: function () {
        setOpen(false);
      },
      toggle: function () {
        setOpen(!isOpen);
      },
    };

    root.appendChild(panel);
    root.appendChild(button);
    document.body.appendChild(root);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountWidget);
  } else {
    mountWidget();
  }
})();
