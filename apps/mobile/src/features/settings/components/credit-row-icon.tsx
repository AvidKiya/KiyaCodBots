import { useThemeColor } from "heroui-native/hooks";
import { View } from "react-native";
import type { KiyaCodBotsIcon } from "@/shared/ui/icons";

export function CreditRowIcon({ icon: Icon }: { icon: KiyaCodBotsIcon }) {
  const [foreground] = useThemeColor(["foreground"]);
  return (
    <View className="mr-1">
      <Icon color={foreground} size={22} />
    </View>
  );
}
