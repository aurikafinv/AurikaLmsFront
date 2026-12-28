// One cash receipt keeps one reference until the server has answered for it.
//
// The LMS refuses a payment whose transaction id or UTR it already has. The screen used to make new
// random references on every click, so a retry after a lost connection was booked as a second payment.
// The reference is now stored per customer and loan (it survives a page reload) and is sent again on a
// retry. It is dropped only when the server confirms the payment or says the reference already exists.
const KEY = "pendingCashPayments";

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch (e) {
    return {};
  }
};

const idOf = (customerId, loanId) => `${Number(customerId)}|${Number(loanId)}`;

const randomDigits = (n) =>
  Array.from(window.crypto.getRandomValues(new Uint8Array(n)), (b) => b % 10).join("");

const newReference = () => {
  const stamp = new Date().toISOString().replace(/[-:.TZ]/g, "").slice(0, 14);
  const number = stamp + randomDigits(4); // no longer than the UTRs the server already stores
  return { tranId: number, utr: `MANUAL${number}` };
};

/** The reference of the unfinished attempt for this loan, or a new one. `amount` is what was first sent. */
export function cashReference(customerId, loanId, amount) {
  const all = read();
  const id = idOf(customerId, loanId);
  if (!all[id]) {
    all[id] = { ...newReference(), amount };
    localStorage.setItem(KEY, JSON.stringify(all));
  }
  return all[id];
}

/** The server has answered for this payment: the next receipt on the loan gets its own reference. */
export function clearCashReference(customerId, loanId) {
  const all = read();
  delete all[idOf(customerId, loanId)];
  localStorage.setItem(KEY, JSON.stringify(all));
}
