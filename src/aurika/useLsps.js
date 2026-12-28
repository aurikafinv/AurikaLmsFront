import { useEffect, useState } from "react";
import { URL } from "../api";
import axiosInstance from "../request";

/** The LSPs for a filter; an empty list when they could not be read, so the screen still works. */
const useLsps = () => {
  const [lsps, setLsps] = useState([]);
  useEffect(() => {
    let open = true;
    axiosInstance.get(URL.LSP_LIST).then((res) => { if (open) setLsps(res.data); }).catch(() => {});
    return () => { open = false; };
  }, []);
  return lsps;
};

export default useLsps;
