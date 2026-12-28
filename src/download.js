import { saveAs } from "file-saver";
import axiosInstance from "./request";
import { serverMessage } from "./serverMessage";

/** Saves the file a GET answers with. Throws an Error with the server's own words when there is none. */
export async function download(url, params, fallbackName) {
  try {
    const res = await axiosInstance.get(url, { params, responseType: "blob" });
    saveAs(res.data, fallbackName);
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
