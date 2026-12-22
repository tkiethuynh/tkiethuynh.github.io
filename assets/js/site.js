(function () {
  // 1. Dark / Light mode toggle
  var toggleBtn = document.getElementById('theme-toggle');
  function setTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    if (persist) {
      try { localStorage.setItem('theme', theme); } catch (e) {}
    }
    if (toggleBtn) {
      var icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.className = theme === 'dark' ? 'fa fa-sun-o' : 'fa fa-moon-o';
      }
      toggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      toggleBtn.setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
    // Sync Giscus iframe if present
    var giscusFrame = document.querySelector('iframe.giscus-frame');
    if (giscusFrame && giscusFrame.contentWindow) {
      giscusFrame.contentWindow.postMessage(
        { giscus: { setConfig: { theme: theme === 'dark' ? 'dark' : 'light' } } },
        'https://giscus.app'
      );
    }
  }

  var initial = document.documentElement.getAttribute('data-theme') || 'light';
  setTheme(initial, false);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      setTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  // 2. Copy-to-clipboard buttons on code blocks
  var codeBlocks = document.querySelectorAll('pre.highlight, .highlighter-rouge pre');
  var seen = new Set();
  codeBlocks.forEach(function (pre) {
    var wrapper = pre.closest('.highlighter-rouge') || pre.parentElement;
    if (!wrapper || seen.has(wrapper)) return;
    seen.add(wrapper);

    // Ensure positioning wrapper
    var target = wrapper.classList && wrapper.classList.contains('highlighter-rouge') ? wrapper : pre;
    target.classList.add('code-block-wrap');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-code-btn';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy code to clipboard');

    btn.addEventListener('click', function () {
      var codeEl = pre.querySelector('code') || pre;
      var text = codeEl.innerText;
      var done = function () {
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(function () {
          btn.textContent = 'Copy';
          btn.classList.remove('copied');
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          fallbackCopy(text);
          done();
        });
      } else {
        fallbackCopy(text);
        done();
      }
    });

    target.appendChild(btn);
  });

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  // 3. Auto-generated Table of Contents (posts with >= 3 h2/h3 headings)
  var tocDetails = document.getElementById('post-toc');
  var tocNav = document.getElementById('post-toc-nav');
  var article = document.querySelector('article.post-article');
  if (tocDetails && tocNav && article) {
    var headings = article.querySelectorAll('h2, h3');
    if (headings.length >= 3) {
      var ul = document.createElement('ul');
      headings.forEach(function (h, idx) {
        if (!h.id) {
          var slug = h.textContent
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-') || ('section-' + idx);
          h.id = slug;
        }
        var li = document.createElement('li');
        li.className = h.tagName.toLowerCase() === 'h3' ? 'toc-h3' : 'toc-h2';
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        ul.appendChild(li);
      });
      tocNav.appendChild(ul);
      tocDetails.hidden = false;
      if (window.innerWidth >= 640) {
        tocDetails.open = true;
      }
    }
  }

  // 4. Tag filtering on Writing / archive page
  var filterBar = document.getElementById('tag-filter-bar');
  if (filterBar) {
    var buttons = filterBar.querySelectorAll('.tag-filter-btn');
    var items = document.querySelectorAll('.posts-container li[data-tags]');
    var yearHeaders = document.querySelectorAll('.posts-container .archive-year');

    function applyTag(tag) {
      var normalized = (tag || 'all').toLowerCase();
      buttons.forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-tag') === normalized);
      });
      items.forEach(function (li) {
        var tags = (li.getAttribute('data-tags') || '').split(',').filter(Boolean);
        var match = normalized === 'all' || tags.indexOf(normalized) !== -1;
        li.style.display = match ? '' : 'none';
      });
      yearHeaders.forEach(function (h) {
        var yr = h.getAttribute('data-year');
        var anyVisible = Array.prototype.some.call(items, function (li) {
          return li.getAttribute('data-year') === yr && li.style.display !== 'none';
        });
        h.style.display = anyVisible ? '' : 'none';
      });
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var tag = b.getAttribute('data-tag');
        applyTag(tag);
        if (window.history && window.history.replaceState) {
          var url = new URL(window.location.href);
          if (tag === 'all') {
            url.searchParams.delete('tag');
          } else {
            url.searchParams.set('tag', tag);
          }
          window.history.replaceState(null, '', url.toString());
        }
      });
    });

    var params = new URLSearchParams(window.location.search);
    var initialTag = params.get('tag');
    if (initialTag) {
      applyTag(initialTag);
    }
  }
})();
