// status_id of /loans/details: 1 approved (waiting for payout), 2 pending, 3 closed, 4 rejected, 5 disbursed.
const LABELS = {
  1: ["Approved, waiting for payout", "bg-info"],
  2: ["Pending", "bg-warning"],
  3: ["Closed", "bg-primary"],
  4: ["Rejected", "bg-danger"],
  5: ["Active (disbursed)", "bg-success"],
};

export const loanLabel = (loan) => {
  const [text, color] = LABELS[loan?.status_id] || [loan?.status_name || "Not known", "bg-secondary"];
  return { text, color };
};

/** The statuses staff may set by hand. Approving makes the EMIs and asks for the payout, so the backend takes it only from Pending. */
export const statusChoices = (statusId) => {
  const current = Number(statusId);
  return [
    { value: 1, label: "Approve (ask for payout)", ok: current === 2 },
    { value: 2, label: "Pending", ok: current !== 5 }, // money already paid out is never pending again
    { value: 3, label: "Closed", ok: true },
    { value: 4, label: "Reject", ok: current !== 5 },
  ].filter((c) => c.ok && c.value !== current);
};
