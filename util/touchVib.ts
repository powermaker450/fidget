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
