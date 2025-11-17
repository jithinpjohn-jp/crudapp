import axios from "axios";

const axiosConfig = async (method, url, reqBody) => {
  let configObj = {
    method: method,
    url: url,
    data: reqBody,
  };

  return await axios(configObj)
    .then((res) => res)
    .catch((err) => err);
};

export default axiosConfig;
