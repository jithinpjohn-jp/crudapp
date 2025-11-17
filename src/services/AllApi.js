import axiosConfig from "./AxiosConfig";


const BASE = "http://localhost:3000";

export const getTransactions = async () => {
  return await axiosConfig("get", `${BASE}/transactions`, "");
};


export const addTransaction = async (reqBody) => {
  return await axiosConfig("post", `${BASE}/transactions`, reqBody);
};


export const deleteTransaction = async (id) => {
  return await axiosConfig("delete", `${BASE}/transactions/${id}`, {});
};
