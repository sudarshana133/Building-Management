import { theme } from "@/styles/theme";
import Toast, { BaseToast, ErrorToast } from "react-native-toast-message";

interface ToastOptions {
  title?: string;
  message?: string;
  duration?: number;
  position?: "top" | "bottom";
  topOffset?: number;
  bottomOffset?: number;
}

export const toastConfig = {
  success: (props: any) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: `${theme.colors.primary}` }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 15,
        fontWeight: "600",
      }}
      text2Style={{
        fontSize: 13,
      }}
    />
  ),
  error: (props: any) => (
    <ErrorToast
      {...props}
      style={{ borderLeftColor: "#FF3B30" }} // Change to custom red
      text1Style={{
        fontSize: 15,
      }}
      text2Style={{
        fontSize: 13,
      }}
    />
  ),
  info: (props: any) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: "#FF9500" }} // Orange for info/warning
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 15,
        fontWeight: "600",
      }}
    />
  ),
};
class ToastHelper {
  /**
   * Show a success toast message
   */
  static success(options: ToastOptions | string) {
    const config = typeof options === "string" ? { message: options } : options;

    Toast.show({
      type: "success",
      text1: config.title || "Success",
      text2: config.message,
      visibilityTime: config.duration || 3000,
      position: config.position || "top",
      topOffset: config.topOffset || 50,
      bottomOffset: config.bottomOffset || 40,
    });
  }

  /**
   * Show an error toast message
   */
  static error(options: ToastOptions | string) {
    const config = typeof options === "string" ? { message: options } : options;

    Toast.show({
      type: "error",
      text1: config.title || "Error",
      text2: config.message,
      visibilityTime: config.duration || 4000,
      position: config.position || "top",
      topOffset: config.topOffset || 50,
      bottomOffset: config.bottomOffset || 40,
    });
  }

  /**
   * Show a warning toast message
   */
  static warning(options: ToastOptions | string) {
    const config = typeof options === "string" ? { message: options } : options;

    Toast.show({
      type: "info", // react-native-toast-message uses 'info' for warning-style toasts
      text1: config.title || "Warning",
      text2: config.message,
      visibilityTime: config.duration || 3500,
      position: config.position || "top",
      topOffset: config.topOffset || 50,
      bottomOffset: config.bottomOffset || 40,
    });
  }

  /**
   * Show an info toast message
   */
  static info(options: ToastOptions | string) {
    const config = typeof options === "string" ? { message: options } : options;

    Toast.show({
      type: "info",
      text1: config.title || "Info",
      text2: config.message,
      visibilityTime: config.duration || 3000,
      position: config.position || "top",
      topOffset: config.topOffset || 50,
      bottomOffset: config.bottomOffset || 40,
    });
  }

  /**
   * Hide all toast messages
   */
  static hide() {
    Toast.hide();
  }

  /**
   * Show a custom toast with full control
   */
  static custom(config: {
    type: "success" | "error" | "info";
    text1: string;
    text2?: string;
    visibilityTime?: number;
    position?: "top" | "bottom";
    topOffset?: number;
    bottomOffset?: number;
    onShow?: () => void;
    onHide?: () => void;
    onPress?: () => void;
  }) {
    Toast.show({
      ...config,
      visibilityTime: config.visibilityTime || 3000,
      position: config.position || "top",
      topOffset: config.topOffset || 50,
      bottomOffset: config.bottomOffset || 40,
    });
  }
}

export default ToastHelper;
