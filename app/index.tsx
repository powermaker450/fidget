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

import ButtonGrid from "@/components/ButtonGrid";
import Slider from "@/components/Slider";
import SwitchView from "@/components/SwitchView";
import { ComponentProps, useMemo, useState } from "react";
import { BottomNavigation } from "react-native-paper";

type BottomNavigationRoutes = ComponentProps<
  typeof BottomNavigation
>["navigationState"]["routes"];

export default function Index() {
  const [index, setIndex] = useState(0);
  const routes = useMemo<BottomNavigationRoutes>(
    () => [
      { key: "buttonGrid", focusedIcon: "dice-5" },
      { key: "slider", focusedIcon: "ray-start-end" },
      { key: "switch", focusedIcon: "toggle-switch" },
    ],
    [],
  );

  const renderScene = BottomNavigation.SceneMap({
    buttonGrid: ButtonGrid,
    slider: Slider,
    switch: SwitchView,
  });

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
    />
  );
}
