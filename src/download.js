import { saveAs } from "file-saver";
import axiosInstance from "./request";
import { serverMessage } from "./serverMessage";

/** The file a GET answers with. Throws an Error with the server's own words when there is none. */
async function read(url, params) {
  try {
    return (await axiosInstance.get(url, { params, responseType: "blob" })).data;
  } catch (error) {
    let said;
    try {
      said = JSON.parse(await error.response.data.text()).message; // an error arrives as a blob too
    } catch (e) {
      said = serverMessage(error);
    }
    throw new Error(said || "The file could not be downloaded. Please try again.");
  }
}

/** Saves the file a GET answers with. */
export async function download(url, params, fallbackName) {
  saveAs(await read(url, params), fallbackName);
}

/** Shows the file in a new tab, which is opened at once: after the wait the browser would block it. */
export async function openFile(url) {
  const tab = window.open("", "_blank");
  if (!tab) throw new Error("The browser blocked the new tab. Please allow pop-ups for this site, or use Download.");
  try {
    const address = window.URL.createObjectURL(await read(url));
    tab.location.href = address;
    setTimeout(() => window.URL.revokeObjectURL(address), 60000);
  } catch (error) {
    tab.close();
    throw error;
  }
}
