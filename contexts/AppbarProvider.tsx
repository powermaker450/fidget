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

import DBResult from "@/util/DBResult";
import { useSQLiteContext } from "expo-sqlite";
import {
  ComponentProps,
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { View } from "react-native";
import { Appbar, Icon, Text, useTheme } from "react-native-paper";

interface AppbarProviderProps {
  children?: ReactNode;
}

interface AppbarProviderData {
  count: number;
  increment: () => Promise<void>;
}

interface AppbarProviderStyleSheet {
  starView: ComponentProps<typeof View>["style"];
}

const AppbarContext = createContext<AppbarProviderData | undefined>(undefined);

export const AppbarProvider = ({ children }: AppbarProviderProps) => {
  const db = useSQLiteContext();
  const theme = useTheme();
  const [count, setCount] = useState(0);
  const increment = async () => {
    const statement = await db.prepareAsync(
      `UPDATE data SET value = ${count + 1} WHERE key = 'stars'`,
    );

    try {
      await statement.executeAsync();
      setCount((current) => current + 1);
    } finally {
      await statement.finalizeAsync();
    }
  };

  useEffect(() => {
    async function getStars() {
      const res = await db.getFirstAsync<DBResult>(
        "SELECT value FROM data WHERE key = 'stars'",
      );
      const stars = Number(res?.value);

      setCount(stars !== stars ? 0 : stars);
    }

    getStars();
  }, []);

  const styles: AppbarProviderStyleSheet = {
    starView: {
      margin: "auto",
      backgroundColor: theme.colors.surfaceVariant,
      flexDirection: "row",
      gap: 10,
      borderRadius: 20,
      padding: 10,
    },
  };

  return (
    <AppbarContext.Provider value={{ count, increment }}>
      <Appbar.Header>
        <View style={styles.starView}>
          <Icon source="star" size={22} />
          <Text>{count}</Text>
        </View>
      </Appbar.Header>

      {children}
    </AppbarContext.Provider>
  );
};

export const useAppbar = () => {
  const context = useContext(AppbarContext);

  if (context === undefined) {
    throw new Error("useAppbar must be called within an AppbarContext");
  }

  return context;
};
