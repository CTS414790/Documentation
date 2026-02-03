import { PAYMENT_DETAILS } from "../../../store/actions/payment/types";
import { STORED_TOKEN } from "../../../store/actions/token/types";
import * as PaymentServices from "../../../services/PaymentServices";

import { useDispatch, useSelector } from "react-redux";

export const usePaymentInitialization = () => {
  const dispatch = useDispatch();
  const token = useSelector((state: any) => state.tokenReducer.token);

  return async () => {
    const paymentData = await PaymentServices.getPayment(
      token,
      "A",
      "0001-01-01",
      false
    );

    if (!paymentData) {
      dispatch({
        type: PAYMENT_DETAILS,
        payload: { storedPaymentData: undefined },
      });
    } else if (paymentData.data) {
      dispatch({
        type: PAYMENT_DETAILS,
        payload: { storedPaymentData: paymentData.data },
      });
      dispatch({
        type: STORED_TOKEN,
        payload: { token: paymentData.data.tokenToUse },
      });
    }
  };
};
