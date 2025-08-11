import config from "./config";
const baseUrl = config.API_BASE_URL;

export const URL = {

      USER_LOGIN: `${baseUrl}/login/loginUser`,
      GET_ALL: `${baseUrl}/customer/get_by_customerId`,
      COLLECTION_LIST : `${baseUrl}/payment/collectionList`,
      OVERDUE_LIST : `${baseUrl}/emi/scheduleList`,


    };