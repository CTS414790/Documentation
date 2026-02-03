import { Text, View } from "native-base";
import React, { FC, useContext, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Image,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useDispatch } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import Welcome from "../../components/Welcome";
import { ImageContext } from "../../containers/context/context";
import { STORED_PAGE_STATE } from "../../store/actions/home/types";
import styles from "../styles/howitworksStyle";
import HeadertitleComponent from "../../containers/Payment/Components/HeaderTitleComponent";
import PaginationFlatlist, {
  PaginationFlatlistRef,
} from "./CustomComponents/PaginationFlatlist";
import CaroualData from "../data/HowItWorksData";
import { MenuNavigationProp } from "./Utils/types";

const HowItWorks: FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<MenuNavigationProp>();

  const { assets: imageData } = useContext(ImageContext);
  const dispatch = useDispatch();
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<PaginationFlatlistRef>(null);

  const goBack = () => {
    navigation.goBack();
    dispatch({ type: STORED_PAGE_STATE, payload: { storedPageState: "Menu" } });
  };

  const handlePrev = () => {
    carouselRef.current?.scrollPrev();
    setActiveIndex(carouselRef.current?.getActiveIndex() ?? 0);
  };

  const handleNext = () => {
    carouselRef.current?.scrollNext();
    setActiveIndex(carouselRef.current?.getActiveIndex() ?? 0);
  };
  return (
    <ImageBackground
      alt="AppBG"
      source={imageData.AppBG}
      style={styles.backImage}
    >
      <Welcome />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1, top: 20 }}
      >
        <View style={{ marginLeft: 20, marginRight: 12, flex: 1 }}>
          <HeadertitleComponent title={"Howitworks"} goBack={goBack} />
        </View>

        <View style={styles.arrowImageView}>
          <TouchableOpacity
            hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}
            onPress={handlePrev}
            accessibilityLabel={t("previousSlide")}
            disabled={activeIndex === 0}
            style={{ width: 20 }}
          >
            <Image
              alt="howItWorksLeftArrow"
              source={imageData.howItWorksLeftArrow}
              style={
                activeIndex === 0
                  ? styles.arrowimageLeftInactive
                  : styles.arrowimageLeft
              }
            />
          </TouchableOpacity>

          <PaginationFlatlist ref={carouselRef} data={CaroualData} />

          <TouchableOpacity
            hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}
            onPress={handleNext}
            accessibilityLabel={t("nextSlide")}
            disabled={activeIndex === 3}
            style={{ width: 20 }}
          >
            <Image
              alt="howItWorksRightArrow"
              source={imageData.howItWorksRightArrow}
              style={
                activeIndex === 3
                  ? styles.arrowimageRightInactive
                  : styles.arrowimageRight
              }
            />
          </TouchableOpacity>
        </View>

        <View style={styles.alignView}>
          <Text
            style={styles.fundingText}
            fontFamily="fontBrand.howItWorksCallfreeFunding"
            fontWeight="400"
            fontStyle="normal"
            color="colorTheme.howItWorksHeader"
          >
            {t("CallfreeFunding")}
          </Text>
          <Text
            style={styles.fundingText1}
            fontStyle="normal"
            fontWeight="400"
            fontFamily="fontBrand.howItWorksFunding"
            color="colorTheme.howItWorksHeader"
          >
            {t("Funding")}
          </Text>
        </View>
        <View marginBottom={40} />
      </ScrollView>
    </ImageBackground>
  );
};

export default HowItWorks;
