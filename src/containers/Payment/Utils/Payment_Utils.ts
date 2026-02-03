import {
  Payment,
  PaymentFulfillmentState,
  ProcessedPayment,
} from "./Payment_Types";
import Moment from "moment";
import { thousandFormatter } from "../../../utils/validator";

const processPaymentItem = (
  item: Payment,
  index: number,
  array: Payment[],
  filteredPayments: Payment[],
  paymentIndex: number,
  state: PaymentFulfillmentState
): ProcessedPayment | null => {
  const targetPayment = filteredPayments[paymentIndex];
  if (!targetPayment || state.isFulfilled) return null;

  const itemAmount = parseFloat(item.amount.toString());
  const targetAmount = parseFloat(
    targetPayment.paymentAmount?.toString() || "0"
  );

  // Handle immediate fulfillment case
  if (state.nextFlag) {
    state.isFulfilled = true;
    return {
      applNo: item.applNo,
      paymentAmount: itemAmount.toFixed(2),
      paymentDate: Moment(targetPayment.paymentDate).format("YYYY-MM-DD"),
    };
  }

  // Calculate cumulative amounts with adjacent items
  let cumulativeAmount = itemAmount;
  if (index > 0) {
    cumulativeAmount += parseFloat(array[index - 1].amount.toString());
  }

  let maxAmount = cumulativeAmount;
  if (index < array.length - 1) {
    maxAmount += parseFloat(array[index + 1].amount.toString());
  }

  // Check fulfillment conditions
  if (targetAmount >= itemAmount) {
    if (targetAmount === itemAmount) {
      state.isFulfilled = true;
    } else if (targetAmount === cumulativeAmount) {
      state.isFulfilled = true;
    } else if (targetAmount === maxAmount) {
      state.nextFlag = true;
    }

    return {
      applNo: item.applNo,
      paymentAmount: itemAmount.toFixed(2),
      paymentDate: Moment(targetPayment.paymentDate).format("YYYY-MM-DD"),
    };
  }

  return null;
};

export const processPayments = (
  items: Payment[],
  filteredPayments: Payment[]
): ProcessedPayment[] => {
  const result: ProcessedPayment[] = [];
  const paymentStates: PaymentFulfillmentState[] = filteredPayments.map(() => ({
    isFulfilled: false,
    nextFlag: false,
  }));

  items.forEach((item, index, array) => {
    for (let i = 0; i < filteredPayments.length; i++) {
      const processed = processPaymentItem(
        item,
        index,
        array,
        filteredPayments,
        i,
        paymentStates[i]
      );
      if (processed) {
        result.push(processed);
        break;
      }
    }
  });

  return result;
};

export const thousandFormatterMethod = (value: number | string) => {
  return thousandFormatter(value.toString());
};
