// dashboard.js: barberdashboard.html. Pending requests, confirmed bookings, email on confirm.
import {
    db,
    bookingsRef,
    query,
    orderBy,
    onSnapshot,
    updateDoc,
    deleteDoc,
    doc,
} from './firebase.js';

// ---- EmailJS (emailjs.com > Account / Email Services / Email Templates) ----
const EMAILJS = {
    publicKey: 'esedaJwZrDbnLaTXw',
    serviceId: 'service_2eal10i',
    templateId: 'template_y1xvz67',
};
// ----------------------------------------------------------------------------

const nextTitle = document.getElementById('nextTitle');
const nextInfo = document.getElementById('nextInfo');
const nextStatus = document.getElementById('nextStatus');
const list = document.getElementById('bookingsList');
const nextCard = document.querySelector('.dashcardnext');
const recentSection = document.querySelector('.lastdashcard');

// ---- "Next appointment" action button ----
const actions = document.createElement('div');
actions.className = 'card-actions';
const actionBtn = document.createElement('button');
actionBtn.type = 'button';
actionBtn.className = 'dashbutton';
actionBtn.textContent = 'Mark as completed';
actions.append(actionBtn);
nextCard.append(actions);

// ---- "Pending requests" section (built here, no HTML needed) ----
const pendingSection = document.createElement('section');
pendingSection.className = 'lastdashcard dashrow';
pendingSection.style.marginBottom = '20px';
const pendingHead = document.createElement('div');
pendingHead.className = 'firstrow dashrow';
const pendingTitle = document.createElement('h3');
pendingTitle.textContent = 'Pending requests';
pendingHead.append(pendingTitle);
const pendingList = document.createElement('ul');
pendingList.className = 'bookingslist';
pendingSection.append(pendingHead, pendingList);
recentSection.before(pendingSection);

// ---- helpers ----
const pad = (n) => String(n).padStart(2, '0');
const t = new Date();
const todayStr = t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate());

function prettyDate(str) {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-ZA', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
    });
}
const when = (b) => prettyDate(b.date) + (b.time ? ' at ' + b.time : '');
const contact = (b) => b.email || b.phone || ''; // older bookings stored the email as "phone"
const sortKey = (b) => b.date + ' ' + (b.time || '');

async function setStatus(id, status) {
    await updateDoc(doc(db, 'bookings', id), { status });
}

async function sendConfirmationEmail(b) {
    if (!window.emailjs) throw new Error('EmailJS script not loaded');
    window.emailjs.init({ publicKey: EMAILJS.publicKey });
    return window.emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, {
        to_name: b.customerName,
        to_email: contact(b),
        haircut: b.haircut,
        date: prettyDate(b.date),
        time: b.time || '',
        price: b.price ? 'R' + b.price : '',
    });
}

async function confirmBooking(b) {
    try {
        await setStatus(b.id, 'Confirmed');
    } catch (err) {
        console.error(err);
        return alert('Could not confirm the booking.');
    }
    try {
        await sendConfirmationEmail(b);
        await updateDoc(doc(db, 'bookings', b.id), { emailSent: true });
    } catch (err) {
        console.error(err);
        alert('Booking confirmed, but the email could not be sent to ' + contact(b) + '.');
    }
}

async function declineBooking(b) {
    if (!confirm('Decline this booking from ' + b.customerName + '?')) return;
    try {
        await setStatus(b.id, 'Declined');
        if (b.time) await deleteDoc(doc(db, 'slots', b.date + '_' + b.time.replace(':', ''))); // free the time
    } catch (err) {
        console.error(err);
        alert('Could not decline the booking.');
    }
}

function makeBtn(text, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'rowbtn';
    btn.textContent = text;
    btn.addEventListener('click', async () => {
        btn.disabled = true;
        await onClick();
        btn.disabled = false;
    });
    return btn;
}

function makeRow(b, badgeText, badgeClass, buttons) {
    const li = document.createElement('li');
    const box = document.createElement('div');
    box.className = 'list';
    const strong = document.createElement('strong');
    strong.textContent = b.haircut;
    const small = document.createElement('small');
    small.textContent = b.customerName + ', ' + when(b);
    box.append(strong, small);
    const right = document.createElement('div');
    right.className = 'rowactions';
    if (badgeText) {
        const badge = document.createElement('span');
        badge.className = badgeClass;
        badge.textContent = badgeText;
        right.append(badge);
    }
    buttons.forEach((x) => right.append(x));
    li.append(box, right);
    return li;
}

// ---- renderers ----
let currentNext = null;
actionBtn.addEventListener('click', async () => {
    if (!currentNext) return;
    actionBtn.disabled = true;
    try {
        await setStatus(currentNext.id, 'Completed');
    } catch (e) {
        console.error(e);
        alert('Could not update the booking.');
    }
    actionBtn.disabled = false;
});

function renderNext(b) {
    currentNext = b || null;
    if (!b) {
        nextTitle.textContent = 'No upcoming appointments';
        nextInfo.textContent = 'Confirmed bookings will show up here.';
        nextStatus.textContent = '';
        actions.style.display = 'none';
        return;
    }
    nextTitle.textContent = b.haircut;
    nextInfo.textContent = b.customerName + ', ' + when(b) + ' (' + contact(b) + ')';
    nextStatus.textContent = b.status;
    actions.style.display = '';
}

function renderPending(items) {
    pendingSection.style.display = items.length ? '' : 'none';
    pendingList.replaceChildren();
    items.forEach((b) =>
        pendingList.append(
            makeRow(b, 'Pending', 'completed muted', [
                makeBtn('Confirm', () => confirmBooking(b)),
                makeBtn('Decline', () => declineBooking(b)),
            ]),
        ),
    );
}

function renderRecent(items) {
    list.replaceChildren();
    if (!items.length) {
        const li = document.createElement('li');
        li.textContent = 'No confirmed bookings yet.';
        list.append(li);
        return;
    }
    items.forEach((b) => {
        const done = b.status === 'Completed';
        const buttons = done
            ? []
            : [
                  makeBtn('Complete', async () => {
                      try {
                          await setStatus(b.id, 'Completed');
                      } catch (e) {
                          console.error(e);
                          alert('Could not update the booking.');
                      }
                  }),
              ];
        list.append(makeRow(b, b.status, done ? 'completed muted' : 'confirmed success', buttons));
    });
}

onSnapshot(
    query(bookingsRef, orderBy('date', 'asc')),
    (snap) => {
        const all = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        const pending = all
            .filter((b) => b.status === 'Pending')
            .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
        const confirmed = all.filter((b) => b.status === 'Confirmed' || b.status === 'Completed');

        renderPending(pending);
        renderNext(
            confirmed
                .filter((b) => b.status === 'Confirmed' && b.date >= todayStr)
                .sort((a, b) => sortKey(a).localeCompare(sortKey(b)))[0],
        );
        renderRecent(confirmed.sort((a, b) => sortKey(b).localeCompare(sortKey(a))).slice(0, 5));
    },
    (err) => {
        console.error(err);
        nextTitle.textContent = 'Could not load bookings';
    },
);
