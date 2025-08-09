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

import { Stack } from "expo-router";
import { useColorScheme, View } from "react-native";
import { MD3LightTheme, MD3DarkTheme, PaperProvider } from "react-native-paper";
import { useMaterial3Theme } from "@pchmn/expo-material3-theme";
import { ComponentProps, useMemo } from "react";
import { SQLiteProvider } from "expo-sqlite";
import setupDb from "@/util/setupDb";
import { ToastProvider } from "@/contexts/ToastProvider";
import { AppbarProvider, useAppbar } from "@/contexts/AppbarProvider";

interface RootStyleSheet {
  view: ComponentProps<typeof View>["style"];
  stack: ComponentProps<typeof Stack>["screenOptions"];
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const { theme } = useMaterial3Theme();

  const paperTheme = useMemo<ComponentProps<typeof PaperProvider>["theme"]>(
    () =>
      colorScheme === "dark"
        ? { ...MD3DarkTheme, colors: theme.dark }
        : { ...MD3LightTheme, colors: theme.light },
    [colorScheme, theme],
  );

  const styles: RootStyleSheet = {
    view: {
      flex: 1,
      backgroundColor: paperTheme?.colors?.background,
    },
    stack: {
      animation: "fade",
      headerShown: false,
      contentStyle: {
        backgroundColor: paperTheme?.colors?.background,
      },
    },
  };

  return (
    <PaperProvider theme={paperTheme}>
      <SQLiteProvider databaseName="data.db" onInit={setupDb}>
        <ToastProvider>
          <AppbarProvider>
            <View style={styles.view}>
              <Stack screenOptions={styles.stack} />
            </View>
          </AppbarProvider>
        </ToastProvider>
      </SQLiteProvider>
    </PaperProvider>
  );
}
