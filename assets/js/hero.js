(function () {
  'use strict';

  /* ---------------- Theme toggle (dark first, persisted) ---------------- */

  var root = document.documentElement;
  var themeToggle = document.getElementById('themeToggle');

  function syncThemeToggle() {
    if (!themeToggle) return;
    var isLight = root.dataset.theme === 'light';
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try {
        localStorage.setItem('blast-off-theme', next);
      } catch (e) {}
      syncThemeToggle();
    });
  }
  syncThemeToggle();

  /* ---------------- Code samples per language + model ---------------- */

  var MODELS = {
    auto: { id: 'auto/best', latency: '38ms' },
    'claude-sonnet': { id: 'anthropic/claude-sonnet', latency: '44ms' },
    'gpt-5': { id: 'openai/gpt-5', latency: '36ms' },
    gemini: { id: 'google/gemini-2.5-pro', latency: '41ms' }
  };

  var PROMPT = 'Explain quantum routing in one sentence';

  function samples(modelId) {
    var m = '<span class="tok-model">&quot;' + modelId + '&quot;</span>';
    var s = '<span class="tok-string">&quot;' + PROMPT + '&quot;</span>';

    return {
      curl: {
        plain: [
          '# One request. The best model for the job.',
          'curl https://api.blastoffgateway.com/v1/chat/completions \\',
          '  -H "Authorization: Bearer $BO_API_KEY" \\',
          '  -H "Content-Type: application/json" \\',
          "  -d '{",
          '    "model": "' + modelId + '",',
          '    "messages": [{"role": "user", "content": "' + PROMPT + '"}],',
          '    "routing": {',
          '      "strategy": "balanced",',
          '      "fallbacks": ["anthropic/claude-sonnet", "openai/gpt-5"]',
          '    }',
          "  }'"
        ].join('\n'),
        html: [
          '<span class="tok-comment"># One request. The best model for the job.</span>',
          '<span class="tok-func">curl</span> https://api.blastoffgateway.com/v1/chat/completions \\',
          '  -H <span class="tok-string">"Authorization: Bearer $BO_API_KEY"</span> \\',
          '  -H <span class="tok-string">"Content-Type: application/json"</span> \\',
          "  -d <span class=\"tok-string\">'{</span>",
          '    <span class="tok-string">"model"</span>: ' + m + ',',
          '    <span class="tok-string">"messages"</span>: [{<span class="tok-string">"role"</span>: <span class="tok-string">"user"</span>, <span class="tok-string">"content"</span>: ' + s + '}],',
          '    <span class="tok-string">"routing"</span>: {',
          '      <span class="tok-string">"strategy"</span>: <span class="tok-string">"balanced"</span>,',
          '      <span class="tok-string">"fallbacks"</span>: [<span class="tok-string">"anthropic/claude-sonnet"</span>, <span class="tok-string">"openai/gpt-5"</span>]',
          '    }',
          "  <span class=\"tok-string\">}'</span>"
        ].join('\n')
      },
      javascript: {
        plain: [
          'import OpenAI from "openai";',
          '',
          'const client = new OpenAI({',
          '  baseURL: "https://api.blastoffgateway.com/v1",',
          '  apiKey: process.env.BO_API_KEY,',
          '});',
          '',
          'const completion = await client.chat.completions.create({',
          '  model: "' + modelId + '",',
          '  messages: [{ role: "user", content: "' + PROMPT + '" }],',
          '  // Blast Off routes to the fastest healthy provider —',
          '  // and fails over automatically if one goes down.',
          '});',
          '',
          'console.log(completion.choices[0].message.content);'
        ].join('\n'),
        html: [
          '<span class="tok-key">import</span> OpenAI <span class="tok-key">from</span> <span class="tok-string">"openai"</span>;',
          '',
          '<span class="tok-key">const</span> client = <span class="tok-key">new</span> <span class="tok-func">OpenAI</span>({',
          '  baseURL: <span class="tok-string">"https://api.blastoffgateway.com/v1"</span>,',
          '  apiKey: process.env.BO_API_KEY,',
          '});',
          '',
          '<span class="tok-key">const</span> completion = <span class="tok-key">await</span> client.chat.completions.<span class="tok-func">create</span>({',
          '  model: ' + m + ',',
          '  messages: [{ role: <span class="tok-string">"user"</span>, content: ' + s + ' }],',
          '  <span class="tok-comment">// Blast Off routes to the fastest healthy provider —</span>',
          '  <span class="tok-comment">// and fails over automatically if one goes down.</span>',
          '});',
          '',
          'console.<span class="tok-func">log</span>(completion.choices[<span class="tok-num">0</span>].message.content);'
        ].join('\n')
      },
      python: {
        plain: [
          'from openai import OpenAI',
          '',
          'client = OpenAI(',
          '    base_url="https://api.blastoffgateway.com/v1",',
          '    api_key=os.environ["BO_API_KEY"],',
          ')',
          '',
          'completion = client.chat.completions.create(',
          '    model="' + modelId + '",',
          '    messages=[',
          '        {"role": "user", "content": "' + PROMPT + '"},',
          '    ],',
          '    # Automatic fallbacks keep every request flying.',
          ')',
          '',
          'print(completion.choices[0].message.content)'
        ].join('\n'),
        html: [
          '<span class="tok-key">from</span> openai <span class="tok-key">import</span> OpenAI',
          '',
          'client = <span class="tok-func">OpenAI</span>(',
          '    base_url=<span class="tok-string">"https://api.blastoffgateway.com/v1"</span>,',
          '    api_key=os.environ[<span class="tok-string">"BO_API_KEY"</span>],',
          ')',
          '',
          'completion = client.chat.completions.<span class="tok-func">create</span>(',
          '    model=' + m + ',',
          '    messages=[',
          '        {<span class="tok-string">"role"</span>: <span class="tok-string">"user"</span>, <span class="tok-string">"content"</span>: ' + s + '},',
          '    ],',
          '    <span class="tok-comment"># Automatic fallbacks keep every request flying.</span>',
          ')',
          '',
          '<span class="tok-func">print</span>(completion.choices[<span class="tok-num">0</span>].message.content)'
        ].join('\n')
      }
    };
  }

  var codeBlock = document.getElementById('codeBlock');
  var latencyValue = document.getElementById('latencyValue');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-code-tab]'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-model]'));
  var state = { lang: 'curl', model: 'auto' };

  function renderCode() {
    if (!codeBlock) return;
    var model = MODELS[state.model] || MODELS.auto;
    var current = samples(model.id)[state.lang];
    codeBlock.innerHTML = current.html;
    if (latencyValue) latencyValue.textContent = model.latency;
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      state.lang = tab.dataset.codeTab;
      tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t === tab)); });
      renderCode();
    });

    tab.addEventListener('keydown', function (event) {
      var nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (nextIndex === null) return;
      event.preventDefault();
      tabs[nextIndex].focus();
      tabs[nextIndex].click();
    });
  });

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.model = chip.dataset.model;
      chips.forEach(function (c) {
        var active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      renderCode();
    });
  });

  renderCode();

  /* ---------------- Copy request ---------------- */

  var copyButton = document.getElementById('copyButton');
  var copyLabel = document.getElementById('copyLabel');
  var copyTimer = null;

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy') ? resolve() : reject(new Error('Copy failed'));
      } catch (err) {
        reject(err);
      }
      document.body.removeChild(textarea);
    });
  }

  if (copyButton) {
    copyButton.addEventListener('click', function () {
      var model = MODELS[state.model] || MODELS.auto;
      var current = samples(model.id)[state.lang];
      copyText(current.plain).then(function () {
        copyButton.classList.add('is-copied');
        if (copyLabel) copyLabel.textContent = 'Copied';
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
          copyButton.classList.remove('is-copied');
          if (copyLabel) copyLabel.textContent = 'Copy request';
        }, 1800);
      }).catch(function () {
        if (copyLabel) copyLabel.textContent = 'Select code to copy';
      });
    });
  }

  /* ---------------- Animated stats ---------------- */

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var counters = document.querySelectorAll('[data-count]');

  function animateCounter(el) {
    var target = parseFloat(el.dataset.count);
    var decimals = parseInt(el.dataset.decimals || '0', 10);
    if (reduceMotion || !target) {
      el.textContent = target.toFixed(decimals);
      return;
    }
    var duration = 1300;
    var start = null;
    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { observer.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }
})();
