// calendar.js: works with your existing markup, no ids or HTML changes needed.
// Add before </body> in appointment.html:  <script src="calendar.js"></script>

(function () {
    const grid = document.querySelector('.calendar-dates');
    const title = document.querySelector('.calendar-header h2');
    const [prevBtn, nextBtn] = document.querySelectorAll('.month-arrow');
    if (!grid || !title || !prevBtn || !nextBtn) return;

    // Settings
    const MAX_MONTHS_AHEAD = 3; // how many months forward
    const CLOSED_WEEKDAYS = []; // 0 = Sun ... 6 = Sat, e.g. [0]
    const CLOSED_DATES = ['2026-12-25', '2026-12-26']; // yyyy-mm-dd

    const pad = (n) => String(n).padStart(2, '0');
    const toStr = (y, m, d) => y + '-' + pad(m + 1) + '-' + pad(d);

    const now = new Date();
    const todayStr = toStr(now.getFullYear(), now.getMonth(), now.getDate());
    const startIndex = now.getFullYear() * 12 + now.getMonth();
    let viewIndex = startIndex;
    let selected = null;

    function render() {
        const year = Math.floor(viewIndex / 12);
        const month = viewIndex % 12;

        title.textContent = new Date(year, month, 1).toLocaleDateString('en-ZA', {
            month: 'long',
            year: 'numeric',
        });

        const offset = (new Date(year, month, 1).getDay() + 6) % 7; // Monday-first
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        let html = '';
        for (let i = 0; i < offset; i++) html += '<span class="empty"></span>';

        for (let d = 1; d <= daysInMonth; d++) {
            const dateStr = toStr(year, month, d);
            const weekday = new Date(year, month, d).getDay();
            const unavailable =
                dateStr < todayStr ||
                CLOSED_WEEKDAYS.includes(weekday) ||
                CLOSED_DATES.includes(dateStr);

            let cls = 'calendar-day';
            if (unavailable) cls += ' unavailable';
            if (dateStr === selected) cls += ' selected';

            html +=
                '<button type="button" class="' +
                cls +
                '" data-date="' +
                dateStr +
                '"' +
                (unavailable ? ' disabled' : '') +
                '>' +
                d +
                '</button>';
        }
        grid.innerHTML = html;

        prevBtn.disabled = viewIndex <= startIndex;
        nextBtn.disabled = viewIndex >= startIndex + MAX_MONTHS_AHEAD;
        prevBtn.style.opacity = prevBtn.disabled ? '0.3' : '';
        nextBtn.style.opacity = nextBtn.disabled ? '0.3' : '';
    }

    prevBtn.addEventListener('click', () => {
        viewIndex--;
        render();
    });
    nextBtn.addEventListener('click', () => {
        viewIndex++;
        render();
    });

    grid.addEventListener('click', (e) => {
        const btn = e.target.closest('.calendar-day');
        if (!btn || btn.disabled) return;
        selected = btn.dataset.date;
        try {
            localStorage.setItem('bookingDate', selected);
        } catch (_) {}
        render();
    });

    render();
})();
