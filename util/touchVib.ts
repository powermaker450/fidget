import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

export default async function touchVib(): Promise<void> {
  switch (Platform.OS) {
    case "android":
      await Haptics.performAndroidHapticsAsync(
        Haptics.AndroidHaptics.Keyboard_Tap,
      );
      break;
    default:
      await Haptics.impactAsync();
      break;
  }
}
