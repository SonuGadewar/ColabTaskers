import { useEffect, useState } from "react";
import { Keyboard, Platform } from "react-native";

/**
 * Tracks keyboard visibility and Android IME height so forms remain scrollable
 * above the keyboard even when Android edge-to-edge mode is enabled.
 */
export const useKeyboardInset = () => {
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, (event) => {
      setIsKeyboardVisible(true);
      if (Platform.OS === "android") {
        setKeyboardHeight(event.endCoordinates?.height || 0);
      }
    });

    const hideSub = Keyboard.addListener(hideEvent, () => {
      setIsKeyboardVisible(false);
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return { keyboardHeight, isKeyboardVisible };
};
