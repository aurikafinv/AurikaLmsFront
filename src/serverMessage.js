/** What the server said about a failed call, or the given text when it said nothing. */
export const serverMessage = (error, otherwise) =>
  error?.response?.data?.message || error?.response?.data?.error || otherwise;

/** Review fix ADMIN-7: some LMS calls answer 200 and put the refusal in the body. Returns it, or "". */
export function refusalIn(data) {
  if (data?.error) return String(data.error);
  const failed = data?.status === "failure" || data?.success === false;
  // StatusChangeService answers these two without an "error" field.
  const unsaved = /^(error updating|enter status to be changed)/i.test(data?.message || "");
  return failed || unsaved ? String(data.message || "The change was refused.") : "";
}
