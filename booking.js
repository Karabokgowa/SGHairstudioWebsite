// booking.js: appointment.html. Sends a booking REQUEST (status Pending).
// Add after timeslots.js:  <script type="module" src="booking.js"></script>
import { db, collection, doc, writeBatch, serverTimestamp } from './firebase.js';

const confirmBtn = document.querySelector('.confirm-btn');
const inputs = document.querySelectorAll('.adddetails input'); // 1st = name, 2nd = email
const notes = document.querySelector('.adddetails textarea');

confirmBtn.addEventListener('click', async (e) => {
    e.preventDefault();

    let haircut = {};
    try {
        haircut = JSON.parse(localStorage.getItem('selectedHaircut')) || {};
    } catch (_) {}
    const date = localStorage.getItem('bookingDate');
    const time = localStorage.getItem('bookingTime');
    const name = inputs[0]?.value.trim();
    const email = inputs[1]?.value.trim();

    if (!haircut.name) return alert('Please choose a haircut first.');
    if (!date) return alert('Please pick a date on the calendar.');
    if (!time) return alert('Please pick a time.');
    if (!name) return alert('Please enter your name.');
    if (!email || !email.includes('@')) return alert('Please enter a valid email address.');

    confirmBtn.disabled = true;
    const label = confirmBtn.textContent;
    confirmBtn.textContent = 'Sending...';

    try {
        const bookingRef = doc(collection(db, 'bookings'));
        const slotRef = doc(db, 'slots', date + '_' + time.replace(':', ''));

        // One batch: reserve the time slot AND save the booking.
        // If someone already took the slot, the whole thing fails.
        const batch = writeBatch(db);
        batch.set(slotRef, { date, time, bookingId: bookingRef.id });
        batch.set(bookingRef, {
            haircut: haircut.name,
            price: haircut.price ?? null,
            date,
            time,
            customerName: name,
            email,
            notes: notes?.value.trim() || '',
            status: 'Pending',
            createdAt: serverTimestamp(),
        });
        await batch.commit();

        confirmBtn.textContent = 'Request sent';
        const msg = document.createElement('p');
        msg.textContent =
            'Thanks ' + name + "! We'll email you at " + email + ' once your booking is confirmed.';
        confirmBtn.after(msg);
        localStorage.removeItem('bookingDate');
        localStorage.removeItem('bookingTime');
    } catch (err) {
        console.error(err);
        alert(
            'Could not send your request. That time may have just been taken, so please pick another.',
        );
        confirmBtn.disabled = false;
        confirmBtn.textContent = label;
    }
});
