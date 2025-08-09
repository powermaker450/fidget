import ButtonGrid from "@/components/ButtonGrid";
import Slider from "@/components/Slider";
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
      // { key: "switch", focusedIcon: "toggle-switch" }
    ],
    [],
  );

  const renderScene = BottomNavigation.SceneMap({
    buttonGrid: ButtonGrid,
    slider: Slider,
  });

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
    />
  );
}
