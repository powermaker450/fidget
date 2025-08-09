import { useAppbar } from "@/contexts/AppbarProvider";
import { ComponentProps } from "react";
import { Platform, View } from "react-native";
import { IconButton } from "react-native-paper";
import * as Haptics from "expo-haptics";

type ViewStyle = ComponentProps<typeof View>["style"];

interface ButtonGridStyleSheet {
  view: ViewStyle;
  buttonGrid1: ViewStyle;
  buttonGrid2: ViewStyle;
}

const ButtonGrid = () => {
  const stars = useAppbar();

  const buttonProps: ComponentProps<typeof IconButton> = {
    icon: "circle",
    size: 75,
    onPress: stars.increment,
    onPressIn: async () => {
      switch (Platform.OS) {
        case "android":
          await Haptics.performAndroidHapticsAsync(
            Haptics.AndroidHaptics.Keyboard_Release,
          );
          break;
        default:
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid);
      }
    },
    onPressOut: async () => {
      switch (Platform.OS) {
        case "android":
          await Haptics.performAndroidHapticsAsync(
            Haptics.AndroidHaptics.Keyboard_Press,
          );
          break;
        default:
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      }
    },
  };

  const styles: ButtonGridStyleSheet = {
    view: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: 25,
    },
    buttonGrid1: {
      flexDirection: "row",
      gap: 75,
    },
    buttonGrid2: {
      flexDirection: "row",
      alignSelf: "center",
    },
  };

  return (
    <View style={styles.view}>
      {/* Top Row */}
      <View style={styles.buttonGrid1}>
        <IconButton {...buttonProps} />

        <IconButton {...buttonProps} />
      </View>

      {/* Middle Row */}
      <View style={styles.buttonGrid2}>
        <IconButton {...buttonProps} />
      </View>

      {/* Bottom Row */}
      <View style={styles.buttonGrid1}>
        <IconButton {...buttonProps} />

        <IconButton {...buttonProps} />
      </View>
    </View>
  );
};

export default ButtonGrid;
