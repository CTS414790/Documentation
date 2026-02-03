import "native-base";

declare module "native-base" {
  interface ICustomTheme {
    colors: {
      colorTheme: {
        [key: string]: string;
      };
    };
    fonts: {
      fontBrand: {
        [key: string]: string;
      };
    };
  }
}
