import React, { useEffect, useRef } from "react";
import { Animated, TouchableWithoutFeedback, ViewStyle } from "react-native";
import { IS_FAST_FUND, IS_HELP_FULL, IS_LEVEL_UP } from "../utils/AppUtils";

type TriValue = boolean | null;

interface AppTriSwitchProps {
  value?: TriValue; // parent value
  onValueChange?: (val: boolean) => void; // only true/false
  switchWidth?: number;
  switchHeight?: number;
  barHeight?: number;
  knobColor?: string;
  backgroundActive?: string;
  backgroundInactive?: string;
  containerStyle?: ViewStyle;
  disabled?: boolean;
}

const getSwitchColor = (value: boolean | null): string => {
  if (value === null) return !IS_FAST_FUND ? "#727272" : "#E6E6E6";

  if (value) {
    if (IS_FAST_FUND) return "#F87500";
    if (IS_LEVEL_UP) return "#85f2a0";
    if (IS_HELP_FULL) return "#00b1d7";
    return "#26CC61";
  } else {
    if (IS_FAST_FUND) return "#F00000";
    if (IS_LEVEL_UP) return "#346773";
    if (IS_HELP_FULL) return "#00b1d7";
    return "#848484";
  }
};

const getPos = (val: TriValue) => {
  if (val === false) return -1;
  if (val === true) return 1;
  return 0; // null center
};

const TriStateToggleSwitch: React.FC<AppTriSwitchProps> = ({
  value = null,
  onValueChange = () => {},
  switchWidth = 30,
  switchHeight = 30,
  barHeight = null,
  knobColor = "#fff",
  backgroundActive,
  backgroundInactive,
  containerStyle = {},
  disabled = false,
}) => {
  // track if user has interacted at least once; initial true if parent already sent boolean
  const initialized = useRef<boolean>(value !== null);

  // Animated values initialize from the current value (may be null)
  const position = useRef(new Animated.Value(getPos(value))).current;
  const background = useRef(new Animated.Value(getPos(value))).current;

  // determine startup colors (fallback to computed)
  backgroundActive = backgroundActive || getSwitchColor(value);
  backgroundInactive = backgroundInactive || getSwitchColor(value);

  const animateTo = (val: boolean) => {
    Animated.spring(position, {
      toValue: getPos(val),
      useNativeDriver: false,
      bounciness: 0,
      speed: 20,
    }).start();

    Animated.timing(background, {
      toValue: getPos(val),
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  useEffect(() => {
    // If value is null and the user hasn't interacted yet, keep centered.
    // If value is null but user already interacted, treat it as "false" (or ignore).
    // Prefer animating only to boolean positions after initialization.
    if (value === null && !initialized.current) {
      // initial render: keep center
      position.setValue(0);
      background.setValue(0);
    } else {
      // if parent gives null after initialization, treat that as false (or don't override user)
      const effective: boolean = value === null ? false : value;
      animateTo(effective);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const handlePress = (evt: any) => {
    if (disabled) return;

    const { locationX } = evt.nativeEvent;
    const barWidth = switchWidth * 2;
    const center = barWidth / 2;

    const next: boolean = locationX <= center ? false : true;

    // mark that the user has interacted — from now on, null should not reset to center
    if (!initialized.current) initialized.current = true;

    // animate immediately for snappy feedback
    animateTo(next);

    // notify parent; parent should set its state to true/false (never null after this)
    onValueChange(next);
  };

  const translateX = position.interpolate({
    inputRange: [-1, 1],
    outputRange: [-switchWidth / 2, switchWidth / 2],
  });

  const interpolatedBackground = background.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: [backgroundInactive, backgroundInactive, backgroundActive],
  });

  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <Animated.View
        style={[
          {
            width: switchWidth * 2,
            height: barHeight || switchHeight,
            borderRadius: (barHeight || switchHeight) / 2,
            backgroundColor: interpolatedBackground,
            justifyContent: "center",
            alignItems: "center",
          },
          containerStyle,
        ]}
      >
        <Animated.View
          style={{
            width: switchWidth,
            height: switchHeight,
            borderRadius: switchHeight / 2,
            backgroundColor: knobColor,
            transform: [{ translateX }],
          }}
        />
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default TriStateToggleSwitch;
