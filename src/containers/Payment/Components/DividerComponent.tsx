import { Divider } from "native-base";
import { Dimensions } from "react-native";
const { height } = Dimensions.get("window");

type DividerProps = {
  opacity?: number;
  width?: number | `${number}%`;
  marginHorizontal?: number;
  bgColor?: string;
  marginVertical?: number;
};

const DividerComponent = ({
  opacity = 1,
  width = "100%",
  marginHorizontal = 3,
  bgColor = "colorTheme.dividerColor",
  marginVertical = 12,
}: DividerProps) => {
  return (
    <Divider
      alignSelf="center"
      bg={bgColor}
      style={{
        height: height * 0.0015,
        marginVertical: marginVertical,
        width: typeof width === "number" ? width : width ?? "100%",
        marginHorizontal: marginHorizontal,
      }}
      opacity={opacity}
    />
  );
};
export default DividerComponent;
