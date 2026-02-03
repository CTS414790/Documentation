import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Animated,
  TouchableWithoutFeedback,
  ViewStyle,
  TextStyle,
} from "react-native";

type AppSwitchProps = {
  onValueChange?: (value: boolean) => void;
  disabled?: boolean;
  activeText?: string;
  inActiveText?: string;
  backgroundActive?: string;
  backgroundInactive?: string;
  value?: boolean;
  circleActiveColor?: string;
  circleInActiveColor?: string;
  circleBorderActiveColor?: string;
  circleBorderInactiveColor?: string;
  activeTextStyle?: TextStyle;
  inactiveTextStyle?: TextStyle;
  containerStyle?: ViewStyle;
  barHeight?: number | null;
  circleBorderWidth?: number;
  innerCircleStyle?: ViewStyle;
  renderInsideCircle?: () => React.ReactNode;
  changeValueImmediately?: boolean;
  outerCircleStyle?: ViewStyle;
  switchWidth?: number;
  switchHeight?: number;
  switchLeftPx?: number;
  switchRightPx?: number;
  switchWidthMultiplier?: number;
  switchBorderRadius?: number;
  testID?: string | undefined;
};

const AppSwitch: React.FC<AppSwitchProps> = ({
  value = false,
  onValueChange = () => null,
  renderInsideCircle = () => null,
  disabled = false,
  activeText = "On",
  inActiveText = "Off",
  backgroundActive = "green",
  backgroundInactive = "gray",
  circleActiveColor = "white",
  circleInActiveColor = "white",
  circleBorderActiveColor = "rgb(100, 100, 100)",
  circleBorderInactiveColor = "rgb(80, 80, 80)",
  switchWidth = 30,
  switchHeight = 30,
  switchBorderRadius = 100,
  barHeight = null,
  circleBorderWidth = 1,
  changeValueImmediately = true,
  innerCircleStyle = { alignItems: "center", justifyContent: "center" },
  outerCircleStyle = {},
  containerStyle = {},
  switchLeftPx = 2.3,
  switchRightPx = 2.3,
  switchWidthMultiplier = 2,
  ...restProps
}) => {
  const [internalValue, setInternalValue] = useState(value);

  const transformSwitch = useRef(
    new Animated.Value(
      value ? switchWidth / switchLeftPx : -switchWidth / switchRightPx
    )
  ).current;

  const backgroundColor = useRef(new Animated.Value(value ? 75 : -75)).current;
  const circleColor = useRef(new Animated.Value(value ? 75 : -75)).current;
  const circleBorderColor = useRef(
    new Animated.Value(value ? 75 : -75)
  ).current;

  useEffect(() => {
    if (value !== internalValue || disabled !== false) {
      animateSwitch(value, () => setInternalValue(value));
    }
  }, [value, disabled]);

  const handleSwitch = () => {
    if (disabled) return;

    if (value === internalValue) {
      onValueChange(!internalValue);
      return;
    }

    if (changeValueImmediately) {
      animateSwitch(!value);
      onValueChange(!value);
    } else {
      animateSwitch(!internalValue, () => {
        setInternalValue(!internalValue);
        onValueChange(!internalValue);
      });
    }
  };

  const animateSwitch = (targetValue: boolean, cb = () => {}) => {
    Animated.parallel([
      Animated.spring(transformSwitch, {
        toValue: targetValue
          ? switchWidth / switchLeftPx
          : -switchWidth / switchRightPx,
        useNativeDriver: false,
      }),
      Animated.timing(backgroundColor, {
        toValue: targetValue ? 75 : -75,
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.timing(circleColor, {
        toValue: targetValue ? 75 : -75,
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.timing(circleBorderColor, {
        toValue: targetValue ? 75 : -75,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start(cb);
  };

  const interpolatedColorAnimation = backgroundColor.interpolate({
    inputRange: [-75, 75],
    outputRange: [backgroundInactive, backgroundActive],
  });

  const interpolatedCircleColor = circleColor.interpolate({
    inputRange: [-75, 75],
    outputRange: [circleInActiveColor, circleActiveColor],
  });

  const interpolatedCircleBorderColor = circleBorderColor.interpolate({
    inputRange: [-75, 75],
    outputRange: [circleBorderInactiveColor, circleBorderActiveColor],
  });

  return (
    <TouchableWithoutFeedback onPress={handleSwitch} {...restProps}>
      <Animated.View
        style={[
          styles.container,
          containerStyle,
          {
            backgroundColor: interpolatedColorAnimation,
            width: switchWidth * switchWidthMultiplier,
            height: barHeight || switchHeight,
            borderRadius: switchBorderRadius,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.animatedContainer,
            {
              left: transformSwitch,
              width: switchWidth * switchWidthMultiplier,
            },
            outerCircleStyle,
          ]}
        >
          <Animated.View
            style={[
              styles.circle,
              {
                borderWidth: circleBorderWidth,
                borderColor: interpolatedCircleBorderColor,
                backgroundColor: interpolatedCircleColor,
                width: switchWidth,
                height: switchHeight,
                borderRadius: switchBorderRadius / 2,
              },
              innerCircleStyle,
            ]}
          >
            {renderInsideCircle()}
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 71,
    height: 30,
    borderRadius: 30,
    backgroundColor: "black",
  },
  animatedContainer: {
    flex: 1,
    width: 78,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "red",
  },
  text: {
    color: "white",
    backgroundColor: "transparent",
  },
  paddingRight: {
    paddingRight: 5,
  },
  paddingLeft: {
    paddingLeft: 5,
  },
});

export default AppSwitch;
