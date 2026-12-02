(function () {
  'use strict';

  var KIND_LABEL = {
    auction: function (date) {
      return 'Auction held ' + date + ', contact Espee for the result';
    },
    deadline: function (date) {
      return 'Deadline was ' + date + ', contact Espee for the result';
    },
    tender: function (date) {
      return 'Tender closed ' + date + ', contact Espee for the result';
    }
  };

  function parseExpires(value) {
    if (!value) return NaN;
    return Date.parse(value);
  }

  function formatHeldDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat('en-NZ', {
      timeZone: 'Pacific/Auckland',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(d);
  }

  function isExpired(el, now) {
    var t = parseExpires(el.getAttribute('data-expires'));
    return !isNaN(t) && now >= t;
  }

  function markOpenHomePast(el) {
    el.hidden = true;
    el.setAttribute('data-date-status', 'passed');
  }

  function markEventPast(el) {
    if (el.getAttribute('data-date-status') === 'passed') return;

    var kind = el.getAttribute('data-date-kind') || 'auction';
    var expires = el.getAttribute('data-expires');
    var date = formatHeldDate(expires);
    var messageFn = KIND_LABEL[kind] || KIND_LABEL.auction;
    var message = messageFn(date);

    var upcoming = el.querySelectorAll('[data-date-upcoming]');
    var i;
    for (i = 0; i < upcoming.length; i++) {
      upcoming[i].hidden = true;
    }

    var passed = el.querySelector('[data-date-passed]');
    if (!passed) {
      if (!upcoming.length) {
        el.textContent = message;
        el.classList.remove('price');
        el.classList.add('note', 'listing-date-passed', 'is-past');
        el.setAttribute('data-date-status', 'passed');
        return;
      }
      passed = document.createElement('p');
      passed.className = 'note listing-date-passed';
      passed.setAttribute('data-date-passed', '');
      upcoming[upcoming.length - 1].insertAdjacentElement('afterend', passed);
    }
    passed.textContent = message;
    passed.hidden = false;
    el.classList.add('is-past');
    el.setAttribute('data-date-status', 'passed');
  }

  function hideEmptyOpenHomeGroups(root) {
    var groups = root.querySelectorAll('[data-open-homes]');
    var g, items, anyVisible, j, item;
    for (g = 0; g < groups.length; g++) {
      items = groups[g].querySelectorAll('[data-listing-date][data-date-kind="open-home"]');
      anyVisible = false;
      for (j = 0; j < items.length; j++) {
        item = items[j];
        if (!item.hidden && item.getAttribute('data-date-status') !== 'passed') {
          anyVisible = true;
          break;
        }
      }
      if (!anyVisible) {
        groups[g].hidden = true;
      } else {
        groups[g].hidden = false;
      }
    }
  }

  function updateListingDates(root) {
    root = root || document;
    var now = Date.now();
    var nodes = root.querySelectorAll('[data-listing-date][data-expires]');
    var i, el, kind;
    for (i = 0; i < nodes.length; i++) {
      el = nodes[i];
      if (!isExpired(el, now)) continue;
      kind = el.getAttribute('data-date-kind');
      if (kind === 'open-home') {
        markOpenHomePast(el);
      } else {
        markEventPast(el);
      }
    }
    hideEmptyOpenHomeGroups(root);
  }

  window.updateListingDates = updateListingDates;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      updateListingDates();
    });
  } else {
    updateListingDates();
  }
})();
