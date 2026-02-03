import React, { useContext } from "react";
import { View, Image, Pressable } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import { Center } from "native-base";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import styles from "../../styles/homeMainStyles";
import { ImageContext } from "../../../containers/context/context";

interface CircularProgressCardProps {
  size?: number;
  width?: number;
  progressValue: number;
  showButtons?: boolean;
  tintColor: string;
  backgroundColor: string;
  containerStyle?: object;
  onButtonClick?: () => void;
  children?: React.ReactNode;
  innerChildrenBg?: string;
}

const CircularProgressCard: React.FC<CircularProgressCardProps> = ({
  size = hp("35%"),
  width = hp("1.5%"),
  progressValue,
  tintColor,
  backgroundColor,
  containerStyle,
  onButtonClick,
  children,
  showButtons = true,
  innerChildrenBg,
}) => {
  const imageContext = useContext(ImageContext);

  const resolvedStyle = containerStyle ?? {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50,
  };

  return (
    <View style={resolvedStyle}>
      {showButtons && (
        <Pressable disabled={true} style={styles.payOffLeftArrow}>
          <Image source={imageContext.assets.Left} style={styles.Leftimage} />
        </Pressable>
      )}

      <Center>
        <AnimatedCircularProgress
          size={size}
          width={width}
          fill={progressValue}
          tintColor={tintColor}
          backgroundColor={backgroundColor}
          rotation={0}
          style={{ borderRadius: hp("20%") }}
        >
          {() => (
            <View
              style={[
                [
                  styles.innerCircle,
                  {
                    backgroundColor: innerChildrenBg
                      ? innerChildrenBg
                      : backgroundColor,
                  },
                ],
              ]}
            >
              {children}
            </View>
          )}
        </AnimatedCircularProgress>
      </Center>
      {showButtons && (
        <Pressable onPress={onButtonClick} style={styles.payOffRightArrow}>
          <Image source={imageContext.assets.Right} style={styles.Rightimage} />
        </Pressable>
      )}
    </View>
  );
};

export default CircularProgressCard;
