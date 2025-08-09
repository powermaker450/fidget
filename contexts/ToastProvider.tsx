import {
  ComponentProps,
  createContext,
  ReactNode,
  useContext,
  useState,
} from "react";
import * as Haptics from "expo-haptics";
import { hide } from "expo-router/build/utils/splash";
import { Portal, Snackbar } from "react-native-paper";

interface ToastProviderProps {
  children?: ReactNode;
}

interface ToastProviderData {
  show: (text: string) => Promise<void>;
  error: (text: string) => Promise<void>;
}

interface ToastProviderStyleSheet {
  bar: ComponentProps<typeof Snackbar>["style"];
}

const ToastContext = createContext<ToastProviderData | undefined>(undefined);

export const ToastProvider = ({ children }: ToastProviderProps) => {
  async function sleep(seconds: number): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
  }

  const [text, setText] = useState("");
  const [noticeVisible, setNoticeVisible] = useState(false);
  const hideNotice = () => {
    setNoticeVisible(false);
    setText("");
  };

  const show: ToastProviderData["show"] = async (text) => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setText(text);
    setNoticeVisible(true);

    await sleep(2000);
    hideNotice();
  };

  const error: ToastProviderData["error"] = async (text) => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    setText(text);
    setNoticeVisible(true);

    await sleep(4000);
    hideNotice();
  };

  const styles: ToastProviderStyleSheet = {
    bar: {
      width: "95%",
      alignSelf: "center",
      marginBottom: 15,
    },
  };

  return (
    <ToastContext.Provider value={{ show, error }}>
      {children}

      <Portal>
        <Snackbar
          style={styles.bar}
          visible={noticeVisible}
          onDismiss={hideNotice}
        >
          {text}
        </Snackbar>
      </Portal>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);

  if (context === undefined) {
    throw new Error("useToast must be called within a ToastProvider");
  }

  return context;
};
