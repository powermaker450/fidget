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

import { ComponentProps, useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import SliderComponent from "@react-native-community/slider";
import touchVib from "@/util/touchVib";
import { Icon, Text, useTheme } from "react-native-paper";
import { useAppbar } from "@/contexts/AppbarProvider";

type SliderValueChange = ComponentProps<
  typeof SliderComponent
>["onValueChange"];

interface SliderStyleSheet {
  view: ComponentProps<typeof View>["style"];
  iconView: ComponentProps<typeof ScrollView>["contentContainerStyle"];
  slider: ComponentProps<typeof SliderComponent>["style"];
  text: ComponentProps<typeof Text>["style"];
}

const Slider = () => {
  const theme = useTheme();
  const stars = useAppbar();

  const [heartValue, setHeartValue] = useState(1);
  const heartArray = useMemo(
    () => Array.apply(null, Array(heartValue)),
    [heartValue],
  );
  const onHeartValueChange: SliderValueChange = (v) => {
    setHeartValue(v);
    touchVib();
    stars.increment();
  };

  const [circleValue, setCircleValue] = useState(1);
  const circleArray = useMemo(
    () => Array.apply(null, Array(circleValue)),
    [circleValue],
  );
  const onCircleValueChange: SliderValueChange = (v) => {
    setCircleValue(v);
    touchVib();
    stars.increment();
  };

  const [squareValue, setSquareValue] = useState(1);
  const squareArray = useMemo(
    () => Array.apply(null, Array(squareValue)),
    [squareValue],
  );
  const onSquareValueChange: SliderValueChange = (v) => {
    setSquareValue(v);
    touchVib();
    stars.increment();
  };

  const [diamondValue, setDiamondValue] = useState(1);
  const diamondArray = useMemo(
    () => Array.apply(null, Array(diamondValue)),
    [diamondValue],
  );
  const onDiamondValueChange: SliderValueChange = (v) => {
    setDiamondValue(v);
    touchVib();
    stars.increment();
  };

  const styles: SliderStyleSheet = {
    view: {
      marginTop: 15,
      alignItems: "center",
      justifyContent: "center",
    },
    iconView: {
      flexDirection: "row",
      padding: 40,
    },
    slider: {
      width: "95%",
      height: 50,
    },
    text: {
      fontWeight: "bold",
    },
  };

  const sliderProps: ComponentProps<typeof SliderComponent> = {
    style: styles.slider,
    minimumValue: 1,
    thumbTintColor: theme.colors.primary,
    maximumTrackTintColor: theme.colors.onBackground,
    minimumTrackTintColor: theme.colors.primary,
    maximumValue: 20,
    step: 1,
  };

  return (
    <ScrollView contentContainerStyle={styles.view}>
      <>
        <ScrollView horizontal contentContainerStyle={styles.iconView}>
          {heartArray.map((_, index) => (
            <Icon
              key={index}
              source={index % 2 === 0 ? "heart" : "heart-outline"}
              size={44}
            />
          ))}
        </ScrollView>

        <SliderComponent
          {...sliderProps}
          value={heartValue}
          onValueChange={onHeartValueChange}
        />
      </>

      <>
        <ScrollView horizontal contentContainerStyle={styles.iconView}>
          {circleArray.map((_, index) => (
            <Icon
              key={index}
              source={index % 2 === 0 ? "circle" : "circle-outline"}
              size={44}
            />
          ))}
        </ScrollView>

        <SliderComponent
          {...sliderProps}
          value={circleValue}
          onValueChange={onCircleValueChange}
        />
      </>

      <>
        <ScrollView horizontal contentContainerStyle={styles.iconView}>
          {squareArray.map((_, index) => (
            <Icon
              key={index}
              source={index % 2 === 0 ? "square" : "square-outline"}
              size={44}
            />
          ))}
        </ScrollView>

        <SliderComponent
          {...sliderProps}
          value={squareValue}
          onValueChange={onSquareValueChange}
        />
      </>

      <>
        <ScrollView horizontal contentContainerStyle={styles.iconView}>
          {diamondArray.map((_, index) => (
            <Icon
              key={index}
              source={index % 2 === 0 ? "diamond" : "diamond-outline"}
              size={44}
            />
          ))}
        </ScrollView>

        <SliderComponent
          {...sliderProps}
          value={diamondValue}
          onValueChange={onDiamondValueChange}
          style={{ ...(sliderProps.style as object), marginBottom: 100 }}
        />
      </>
    </ScrollView>
  );
};

export default Slider;
