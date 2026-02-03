export interface LoginScreenState {
  userEmail: string;
  disabledUserEmail: boolean;
  disabledRememberMe: boolean;
  userPassword: string;
  userSSN: string;
  enableSSN: boolean;
  errortext: string;
  enablePassword: boolean;
  checkRememberMe: boolean;
  checkBiometricSignIn: boolean;
  btnName: string;
  modalVisible: boolean;
  showDynamicAlert: boolean;
  biometryType: string;
}
