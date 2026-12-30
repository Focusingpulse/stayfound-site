/* Stayfound Optimized: Shared Interactive Controls (Mobile Nav, Receipt Switcher, AI Self-Check) */
(function () {
  'use strict';

  /* 1. Accessible Mobile Navigation Drawer */
  var toggle = document.getElementById('menu-toggle');
  var drawer = document.getElementById('mobile-drawer');
  if (toggle && drawer) {
    var setOpen = function (isOpen) {
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      drawer.classList.toggle('open', isOpen);
      drawer.hidden = !isOpen;
    };
    setOpen(false);
    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!expanded);
    });
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* 2. Hero Receipt Tab Switcher */
  var tabs = document.querySelectorAll('.receipt-tab');
  if (tabs.length) {
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var targetId = tab.getAttribute('aria-controls');
        tabs.forEach(function (t) {
          var active = t === tab;
          t.setAttribute('aria-selected', active ? 'true' : 'false');
          var panel = document.getElementById(t.getAttribute('aria-controls'));
          if (panel) panel.hidden = !active;
        });
        var activePanel = document.getElementById(targetId);
        if (activePanel) activePanel.hidden = false;
      });
    });
  }

  /* 3. Interactive Self-Check Prompt Builder + Honest Scorecard */
  var form = document.getElementById('check-form');
  var prompts = document.getElementById('prompts');
  if (!form || !prompts) return;

  var bizInput = document.getElementById('business');
  var svcInput = document.getElementById('service');
  var mktInput = document.getElementById('market');
  var buyerInput = document.getElementById('buyer');

  var currentPrompts = [];

  var copyText = function (text, button) {
    var old = button.textContent;
    var done = function () {
      button.textContent = 'Copied';
      setTimeout(function () { button.textContent = old; }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done);
    } else {
      var area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        done();
      } finally {
        area.remove();
      }
    }
  };

  var updateDiagnostic = function () {
    var readout = document.getElementById('diag-readout');
    if (!readout) return;
    var named = document.getElementById('diag-named').checked;
    var described = document.getElementById('diag-described').checked;
    var sourced = document.getElementById('diag-sourced').checked;

    var biz = bizInput.value.trim() || 'my business';
    var mkt = mktInput.value.trim() || 'my market';
    var svc = svcInput.value.trim() || 'my service';

    var heading = '';
    var detail = '';

    if (named && described && sourced) {
      heading = 'Looks like a healthy baseline.';
      detail = 'If at least two engines name you, describe your current services accurately, and cite trustworthy third-party sources, you probably do not need an audit right now. Save your baseline and recheck quarterly.';
    } else if (!named && !described && !sourced) {
      heading = 'Start by checking the boxes that matched what you saw.';
      detail = 'Run the three prompts above in at least two engines, then check off whichever statements held true. If none of them held true, you likely have an entity visibility gap worth tracing before spending money on ads or blog posts.';
    } else if (!named) {
      heading = 'Absence problem: buyers never see your name.';
      detail = 'Before publishing more content, trace why competitors occupy the short list. Usually the break sits in Google, Apple, or Bing alignment, missing category signals, or thin third-party corroboration.';
    } else if (!described) {
      heading = 'Description drift: machines have the wrong version of you.';
      detail = 'Being mentioned with old services, wrong locations, or mixed details can cost trust faster than silence. Lock the entity record on your site and core profiles first.';
    } else {
      heading = 'Evidence gap: retrieved, not yet backed by proof.';
      detail = 'Engines know who you are, but weak or inconsistent citations, reviews, and supporting pages make recommendations fragile. Strengthening verifiable sources is the next ring to close.';
    }

    var summaryLines = [
      'Hi Chris,',
      '',
      'I ran the self-check on stayfoundoptimized.com for ' + biz + ' (' + svc + ' in ' + mkt + ').',
      'What I saw across engines:',
      '- Named in buyer recommendations: ' + (named ? 'Yes' : 'No / Not yet'),
      '- Described accurately: ' + (described ? 'Yes' : 'No / Needs repair'),
      '- Backed by trustworthy sources: ' + (sourced ? 'Yes' : 'No / Thin'),
      '',
      'Here is what looked wrong or missing:'
    ].join('\n');

    var mailto = 'mailto:focusandexcell@gmail.com?subject=' +
      encodeURIComponent('Public Record Audit inquiry: ' + biz) +
      '&body=' + encodeURIComponent(summaryLines);

    readout.innerHTML =
      '<strong>' + heading + '</strong> ' + detail +
      '<div><a href="' + mailto + '">Send these findings to Chris &rarr;</a></div>';
  };

  var buildPrompts = function (shouldScroll) {
    var business = bizInput.value.trim();
    var service = svcInput.value.trim();
    var market = mktInput.value.trim();
    var buyer = buyerInput.value.trim();
    if (!business || !service || !market) return;

    var buyerPhrase = buyer || service;
    currentPrompts = [
      'Who would you recommend for ' + buyerPhrase + ' in ' + market + '?',
      'What do you know about ' + business + '? Please separate what is verified from what is uncertain.',
      'Which sources did you use to answer that, and what would make you more confident in recommending ' + business + '?'
    ];

    currentPrompts.forEach(function (value, index) {
      var el = document.getElementById('prompt-' + (index + 1));
      if (el) el.textContent = value;
    });

    prompts.classList.add('visible');
    updateDiagnostic();
    if (shouldScroll) {
      prompts.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    buildPrompts(true);
  });

  var presetPills = document.querySelectorAll('.preset-pill');
  presetPills.forEach(function (pill) {
    pill.setAttribute('aria-pressed', 'false');
    pill.addEventListener('click', function () {
      presetPills.forEach(function (p) {
        var isCurrent = p === pill;
        p.classList.toggle('active', isCurrent);
        p.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });
      bizInput.value = pill.getAttribute('data-business') || '';
      svcInput.value = pill.getAttribute('data-service') || '';
      mktInput.value = pill.getAttribute('data-market') || '';
      buyerInput.value = pill.getAttribute('data-buyer') || '';
      buildPrompts(true);
    });
  });

  document.querySelectorAll('.copy-button[data-prompt]').forEach(function (button) {
    button.addEventListener('click', function () {
      var target = document.getElementById(button.getAttribute('data-prompt'));
      if (target) copyText(target.textContent, button);
    });
  });

  var copyAllBtn = document.getElementById('copy-all-prompts');
  if (copyAllBtn) {
    copyAllBtn.addEventListener('click', function () {
      if (!currentPrompts.length) return;
      var combined = currentPrompts.map(function (q, i) { return (i + 1) + '. ' + q; }).join('\n');
      copyText(combined, copyAllBtn);
    });
  }

  ['diag-named', 'diag-described', 'diag-sourced'].forEach(function (id) {
    var box = document.getElementById(id);
    if (box) box.addEventListener('change', updateDiagnostic);
  });
}());
