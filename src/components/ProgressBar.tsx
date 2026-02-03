import React, { useEffect, useState } from "react";
import { Animated, View, StyleSheet } from "react-native";
import { ProgressBackColor } from "../theme/BackgroundColor";

const ProgressBar: React.FC = () => {
  const [percent, setPercent] = useState<number>(0);

  useEffect(() => {
    const anim = new Animated.Value(0);
    anim.addListener(({ value }) => {
      setPercent(parseInt(value.toString(), 10));
    });

    Animated.timing(anim, {
      toValue: 100,
      duration: 3000,
      useNativeDriver: true,
    }).start();

    return () => {
      anim.removeAllListeners();
    };
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Animated.View
          style={[
            styles.inner,
            { width: `${percent}%` }, // Dynamic width based on percent
          ]}
        />
        <Animated.Text style={styles.label}></Animated.Text>
      </View>
    </View>
  );
};

export default ProgressBar;

const styles = StyleSheet.create({
  container: {
    width: "90%",
    height: 40,
    padding: 3,
    borderColor: "#AAA",
    margin: 10,
    justifyContent: "center",
  },
  inner: {
    height: 22,
    backgroundColor: ProgressBackColor,
    justifyContent: "center",
  },
  label: {
    fontSize: 18,
    color: "black",
    position: "absolute",
    zIndex: 1,
    alignSelf: "center",
  },
  box: {
    width: "90%",
    height: 22,
    borderWidth: 0.5,
    alignSelf: "center",
    borderColor: ProgressBackColor,
  },
});
