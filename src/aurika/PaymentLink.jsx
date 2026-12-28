import React, { useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../request";
import { URL } from "../api";
import { serverMessage } from "../serverMessage";

/** Creates one payment link and lets staff copy it. The backend only creates the link: staff send it themselves. */
const PaymentLink = ({ customerId, loanId, amount }) => {
  const [made, setMade] = useState(null);
  const [busy, setBusy] = useState(false);
  const wanted = `${customerId}|${loanId}|${amount}`;
  const link = made?.wanted === wanted ? made.link : ""; // a link for other details is not shown

  const create = async () => {
    if (busy) return;
    if (!String(customerId || "").trim() || !String(loanId || "").trim()) { toast.error("Enter the customer ID and the loan ID."); return; }
    if (!(Number(amount) > 0)) { toast.error("Enter an amount greater than zero."); return; }
    setBusy(true);
    try {
      const { data } = await axiosInstance.get(URL.PAYMENT_LINK, { params: { customerId, loanId, amount } });
      const url = data?.short_url || data?.payment_link || data?.link || "";
      // On a refusal the backend answers 200 and puts the reason in `link`.
      if (data?.success === false || !/^https?:\/\//i.test(url)) toast.error(url || data?.message || "The payment link could not be created.");
      else {
        setMade({ wanted, link: url });
        toast.success("Payment link created. Copy it and send it to the customer.");
      }
    } catch (error) {
      toast.error(serverMessage(error, "The payment link could not be created."));
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      toast.info("Link copied");
    } catch (e) {
      toast.error("The browser did not allow copying. Select the link and copy it."); // no clipboard on plain http
    }
  };

  return (
    <div>
      <button type="button" className="btn btn-primary" onClick={create} disabled={busy}>{busy ? "Creating…" : "Create payment link"}</button>
      {link && (
        <div className="mt-3 p-3 border rounded bg-light d-flex justify-content-between align-items-center gap-3">
          <span className="text-break small">{link}</span>
          <button type="button" className="btn btn-sm btn-outline-primary" onClick={copy}>Copy</button>
        </div>
      )}
    </div>
  );
};

export default PaymentLink;
