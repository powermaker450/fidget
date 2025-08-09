/*
 * widget - Just some fidgety widgets
 * Copyright (C) 2025  povario
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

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
