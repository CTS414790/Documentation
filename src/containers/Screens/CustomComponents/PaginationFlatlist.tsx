import React, {
  useState,
  useRef,
  forwardRef,
  useImperativeHandle,
} from "react";
import {
  FlatList,
  Image,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
} from "react-native";
import styles from "../../styles/howitworksStyle";
import { Text, View } from "native-base";
import {
  IS_FAST_FUND,
  IS_HELP_FULL,
  IS_LEVEL_UP,
  IS_MAX_LEND,
} from "../../../utils/AppUtils";

const { width } = Dimensions.get("window");

type CarouselItem = {
  num: string;
  header: string;
  para?: string;
  img: any;
  title: string;
  subHeader: string;
  subPara: string;
};

export interface PaginationFlatlistRef {
  scrollNext: () => void;
  scrollPrev: () => void;
  getActiveIndex: () => number;
}
type PaginationFlatlistProps = {
  data: any[];
};

const PaginationFlatlist = forwardRef<
  PaginationFlatlistRef,
  PaginationFlatlistProps
>(({ data }, ref) => {
  const flatListRef = useRef<FlatList>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / width);
    setActiveIndex(index);
  };

  useImperativeHandle(ref, () => ({
    scrollNext: () => {
      if (activeIndex < data.length - 1) {
        flatListRef.current?.scrollToIndex({
          index: activeIndex + 1,
          animated: true,
        });
      }
    },
    scrollPrev: () => {
      if (activeIndex > 0) {
        flatListRef.current?.scrollToIndex({
          index: activeIndex - 1,
          animated: true,
        });
      }
    },
    getActiveIndex: () => activeIndex,
  }));

  const getCarouselWidth = (item: CarouselItem) => {
    if (item.num === "4") {
      return IS_FAST_FUND
        ? Dimensions.get("window").width * 0.8
        : Dimensions.get("window").width * 0.01;
    }
    return Dimensions.get("window").width * 0.99;
  };

  const getImageMargin = (item: CarouselItem) => {
    if (IS_FAST_FUND) return item.num === "1" ? "8%" : "0%";
    if (IS_MAX_LEND || IS_HELP_FULL) return item.num === "1" ? "10%" : "3%";
    else return item.num === "1" ? "10%" : "4%";
  };

  const getDotColor = () => {
    if (IS_MAX_LEND) return "#f89c00";
    if (IS_LEVEL_UP) return "#85f2a0";
    if (IS_HELP_FULL) return "#00b1d7";
    else return "#F87500";
  };

  const getInactiveDotColor = () => {
    if (IS_FAST_FUND) return "#CCCCCC";
    if (IS_HELP_FULL) return "#808080";
    else return "#ffffff";
  };

  const renderItem = ({
    item,
    index,
  }: {
    item: CarouselItem;
    index: number;
  }) => (
    <View style={styles.carouselItemContainer}>
      <View
        style={{
          width: IS_MAX_LEND
            ? Dimensions.get("window").width - 33
            : Dimensions.get("window").width - 25,
        }}
      >
        <Text
          fontFamily={
            item.num === "4"
              ? "fontBrand.howItWorksHeaderText4"
              : "fontBrand.howItWorksHeaderText2"
          }
          fontStyle="normal"
          color="colorTheme.howItWorksHeader"
          fontWeight="600"
          style={styles.HeaderText2}
        >
          {item.header}
        </Text>
      </View>

      {item.para && (
        <Text
          style={[
            {
              width: IS_MAX_LEND
                ? Dimensions.get("window").width - 33
                : Dimensions.get("window").width - 25,
            },
            styles.secureText,
          ]}
          fontStyle="normal"
          fontWeight="600"
          fontFamily="fontBrand.howItWorksSecureText"
          color="colorTheme.howItWorksHeader"
        >
          {item.para}
        </Text>
      )}

      <View style={[styles.carouselView, { width: getCarouselWidth(item) }]}>
        <Image
          alt="img"
          source={item.img}
          style={[
            styles.image,
            {
              right: Platform.OS === "android" && item.num === "3" ? 5 : null,
              marginLeft: getImageMargin(item),
            },
          ]}
        />

        {item.num !== "4" && (
          <View style={styles.insideView}>
            <View style={styles.row}>
              <View
                style={styles.box}
                backgroundColor="colorTheme.howItWorkBox"
              >
                <Text style={styles.num} color="colorTheme.numColor">
                  {item.num}
                </Text>
              </View>
              <View>
                <Text style={styles.title} color="colorTheme.howItWorkSubTitle">
                  {item.title}
                </Text>
              </View>
            </View>

            <View style={styles.subHeaderBox}>
              <Text
                style={styles.subHeaderStyle}
                fontStyle="normal"
                fontWeight="600"
                fontFamily="fontBrand.howItWorksSubHeaderText"
                color="colorTheme.howItWorksSubHeader"
              >
                {item.subHeader}
              </Text>
            </View>
            <Text
              style={styles.subParaStyle}
              fontStyle="normal"
              fontWeight="400"
              fontFamily="fontBrand.howItWorksSubPara"
              color="colorTheme.howItWorksSubPara"
            >
              {item.subPara}
            </Text>
          </View>
        )}
      </View>
    </View>
  );

  if (!data) {
    return <></>;
  }
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        ref={flatListRef}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        snapToInterval={width}
        decelerationRate="fast"
        snapToAlignment="start"
      />

      <View style={styles.pagination}>
        {data.map((_, index: number) => (
          <View
            key={index}
            style={[
              styles.dotStyle,
              {
                width: 8,
                height: 8,
                borderRadius: 5,
                backgroundColor:
                  index === activeIndex ? getDotColor() : getInactiveDotColor(),
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
});

export default PaginationFlatlist;
