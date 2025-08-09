import { useAppbar } from "@/contexts/AppbarProvider";
import touchVib from "@/util/touchVib";
import { ComponentProps, useMemo, useState } from "react";
import { View } from "react-native";
import { Icon, useTheme } from "react-native-paper";
import { Switch } from "react-native-paper";

interface SwitchStyleSheet {
  view: ComponentProps<typeof View>["style"];
  iconView: ComponentProps<typeof View>["style"];
}

const SwitchView = () => {
  const theme = useTheme();
  const stars = useAppbar();
  const [alertSwitch, setAlertSwitch] = useState(false);
  const toggleAlertSwitch = () => {
    touchVib();
    stars.increment();
    setAlertSwitch((current) => !current);
  };

  const [bellSwitch, setBellSwitch] = useState(false);
  const toggleBellSwitch = () => {
    touchVib();
    stars.increment();
    setBellSwitch((current) => !current);
  };

  const alertArray = useMemo(() => Array.apply(null, Array(6)), []);

  const styles: SwitchStyleSheet = {
    view: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: 40,
    },
    iconView: {
      flexDirection: "row",
    },
  };

  return (
    <View style={styles.view}>
      <>
        <View style={styles.iconView}>
          {alertArray.map((_, index) => {
            let color: string | undefined;

            if (index % 2 === 0) {
              color = alertSwitch ? theme.colors.primary : undefined;
            } else {
              color = alertSwitch ? theme.colors.secondary : undefined;
            }

            return (
              <Icon key={index} source="alert-circle" color={color} size={44} />
            );
          })}
        </View>

        <Switch value={alertSwitch} onValueChange={toggleAlertSwitch} />
      </>

      <>
        <View style={styles.iconView}>
          <Icon source={bellSwitch ? "bell-ring" : "bell-outline"} size={44} />
        </View>

        <Switch value={bellSwitch} onValueChange={toggleBellSwitch} />
      </>
    </View>
  );
};

export default SwitchView;
