// timeslots.js: appointment.html. Shows time slots after a date is picked.
// Taken times are greyed out. Add AFTER calendar.js:
//   <script type="module" src="timeslots.js"></script>
import { db, collection, query, where, onSnapshot } from './firebase.js';

// ---- Opening hours (change these) ----
const OPEN = '09:00';
const CLOSE = '17:00';
const STEP_MINUTES = 30;
// --------------------------------------

const card = document.querySelector('.calendar-card');
const legend = card.querySelector('.calendar-legend');
const datesGrid = card.querySelector('.calendar-dates');

// Start fresh so an old saved date/time can't sneak into a booking
try {
    localStorage.removeItem('bookingDate');
    localStorage.removeItem('bookingTime');
} catch (_) {}

const box = document.createElement('div');
box.className = 'timeslots';
box.hidden = true;
const heading = document.createElement('h3');
heading.className = 'timeslots-title';
const slotGrid = document.createElement('div');
slotGrid.className = 'timeslot-grid';
box.append(heading, slotGrid);
legend.before(box);

const toMinutes = (hhmm) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));
const toHHMM = (m) =>
    String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');

const times = [];
for (let m = toMinutes(OPEN); m < toMinutes(CLOSE); m += STEP_MINUTES) times.push(toHHMM(m));

let unsubscribe = null;
let currentDate = null;
let taken = new Set();

function isPast(date, time) {
    const n = new Date();
    const todayStr =
        n.getFullYear() +
        '-' +
        String(n.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(n.getDate()).padStart(2, '0');
    return date === todayStr && toMinutes(time) <= n.getHours() * 60 + n.getMinutes();
}

function render() {
    const chosen = localStorage.getItem('bookingTime');
    if (chosen && taken.has(chosen)) localStorage.removeItem('bookingTime');

    slotGrid.replaceChildren();
    times.forEach((time) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'timeslot';
        btn.textContent = time;
        if (taken.has(time) || isPast(currentDate, time)) {
            btn.disabled = true;
            btn.classList.add('unavailable');
        }
        if (time === localStorage.getItem('bookingTime')) btn.classList.add('selected');
        btn.addEventListener('click', () => {
            try {
                localStorage.setItem('bookingTime', time);
            } catch (_) {}
            render();
        });
        slotGrid.append(btn);
    });
}

function showSlots(date) {
    if (date === currentDate) return;
    currentDate = date;
    try {
        localStorage.removeItem('bookingTime');
    } catch (_) {}
    taken = new Set();
    box.hidden = false;
    heading.textContent = 'Choose a time';
    render();

    if (unsubscribe) unsubscribe();
    unsubscribe = onSnapshot(
        query(collection(db, 'slots'), where('date', '==', date)),
        (snap) => {
            taken = new Set(snap.docs.map((d) => d.data().time));
            render();
        },
        (err) => console.error(err),
    );
}

datesGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.calendar-day');
    if (!btn || btn.disabled || !btn.dataset.date) return;
    showSlots(btn.dataset.date);
});
