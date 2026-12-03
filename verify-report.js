document.addEventListener('DOMContentLoaded', () => {
  const checkItems = document.querySelectorAll('.check-item');
  const statusBanner = document.getElementById('decision-status');
  const addRouteBtn = document.getElementById('btn-add-route');
  const dismissReportBtn = document.getElementById('btn-dismiss-report');
  const notesInput = document.getElementById('report-notes');
  const reportsBadge = document.getElementById('reports-badge');
  const toastEl = document.getElementById('toast');

  let toastTimeout;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3200);
  }

  function updateDecisionStatus() {
    const checkedCount = document.querySelectorAll('.check-item.checked').length;
    const totalCount = checkItems.length;

    statusBanner.classList.remove('warning', 'dismissed');

    if (checkedCount >= 3) {
      statusBanner.textContent = 'Ready to decide';
    } else if (checkedCount > 0) {
      statusBanner.textContent = `${checkedCount} of ${totalCount} checks verified`;
      statusBanner.classList.add('warning');
    } else {
      statusBanner.textContent = 'Pending verification checks';
      statusBanner.classList.add('warning');
    }
  }

  function toggleCheckItem(item) {
    const isChecked = item.classList.toggle('checked');
    item.setAttribute('aria-checked', String(isChecked));
    updateDecisionStatus();
  }

  checkItems.forEach((item) => {
    item.addEventListener('click', () => toggleCheckItem(item));

    item.addEventListener('keydown', (event) => {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        toggleCheckItem(item);
      }
    });
  });

  addRouteBtn.addEventListener('click', () => {
    const note = notesInput.value.trim();
    statusBanner.classList.remove('warning', 'dismissed');
    statusBanner.textContent = 'Approved — Route correction initiated';

    const currentCount = parseInt(reportsBadge.textContent, 10);
    if (!Number.isNaN(currentCount) && currentCount > 0) {
      reportsBadge.textContent = currentCount - 1;
    }

    showToast(
      note
        ? 'Report #PR-1042 verified with note. Opening route editor...'
        : 'Report #PR-1042 verified. Opening route editor...'
    );
  });

  dismissReportBtn.addEventListener('click', () => {
    statusBanner.classList.remove('warning');
    statusBanner.classList.add('dismissed');
    statusBanner.textContent = 'Report dismissed';

    const currentCount = parseInt(reportsBadge.textContent, 10);
    if (!Number.isNaN(currentCount) && currentCount > 0) {
      reportsBadge.textContent = currentCount - 1;
    }

    showToast('Report #PR-1042 has been dismissed.');
  });
});