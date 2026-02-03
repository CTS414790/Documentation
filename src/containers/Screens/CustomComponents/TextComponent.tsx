import { isLargeIphone } from "../../../containers/styles/iPhoneScreens";
import { Text } from "native-base";
import React, { FC } from "react";
import { useTranslation } from "react-i18next";
import { TextStyle, StyleProp } from "react-native";
const isiPhoneLarge = isLargeIphone();

interface TextComponentProps {
  content: string;
  additionalContent?: string | number;
  color?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string | number;
  fontStyle?: string;
  marginBottom?: number;
  textDecoration?: string;
  textDecorationColor?: string;
  marginTop?: number;
  paddingLeft?: number;
  paddingRight?: number;
  textAlign?: "left" | "center" | "right" | "justify";
  alignSelf?: string;
  style?: StyleProp<TextStyle>;
  textTransform?: TextStyle["textTransform"];
  textDecorationLine?: TextStyle["textDecorationLine"];
  marginHorizontal?: number;
  marginVertical?: number;
}

const TextComponent: FC<TextComponentProps> = ({
  content,
  color,
  fontSize = isiPhoneLarge ? 20 : 18,
  fontFamily,
  fontWeight = "400",
  fontStyle = "normal",
  textAlign = "center",
  marginBottom,
  textDecorationColor,
  marginTop,
  paddingLeft,
  paddingRight,
  style,
  textTransform,
  alignSelf,
  additionalContent,
  textDecorationLine,
  marginHorizontal,
  marginVertical,
}) => {
  const { t } = useTranslation();

  const resolvedColor = color ?? "colorTheme.otherStatusTextColor";
  const resolvedFontFamily = fontFamily ?? "fontBrand.homeCommonItalic";

  return (
    <Text
      color={resolvedColor}
      fontSize={fontSize}
      textAlign={textAlign}
      fontFamily={resolvedFontFamily}
      fontWeight={fontWeight}
      fontStyle={fontStyle}
      mb={marginBottom}
      mt={marginTop}
      mx={marginHorizontal}
      my={marginVertical}
      pl={paddingLeft}
      pr={paddingRight}
      alignSelf={alignSelf}
      textTransform={textTransform}
      textDecorationLine={textDecorationLine}
      textDecorationColor={textDecorationColor}
      style={style}
    >
      {t(content)}
      {additionalContent !== undefined ? ` ${additionalContent}` : ""}
    </Text>
  );
};

export default TextComponent;

// Variant components
export const HeadingText: React.FC<TextComponentProps> = (props) => (
  <TextComponent fontSize={18} fontWeight="700" {...props} />
);

export const BodyText: React.FC<TextComponentProps> = (props) => (
  <TextComponent fontSize={14} fontWeight="400" {...props} />
);

export const CaptionText: React.FC<TextComponentProps> = (props) => (
  <TextComponent fontSize={12} fontWeight="300" {...props} />
);
