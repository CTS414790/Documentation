import React, { FC, memo } from "react";
import { View } from "native-base";
import { PaidOffContent } from "../../containers/Payment/PaymentPaidOff";

const HomeLowerpaidOff: FC = memo(() => {
  return <View style={{ marginHorizontal: 20 }}>{PaidOffContent()}</View>;
});

export default HomeLowerpaidOff;
