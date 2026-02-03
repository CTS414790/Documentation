import axios from "axios";
import { env } from '../config/index';

export const homeFetchData = async (token) => {
  return new Promise((resolve, reject) => {
    axios({
      method: "post",
      url: env.baseURL + env.homeData,
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => {
        resolve(response);        
      })
      .catch((error) => {
        reject(error);
      });
  });
};
